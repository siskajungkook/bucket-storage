import { supabase } from '../lib/supabase';
const ensure=()=>{if(!supabase)throw new Error('Supabase belum dikonfigurasi. Periksa file .env.');};
const check=(error)=>{if(error)throw error;};
const join=(...parts)=>parts.filter(Boolean).join('/');
export async function listFolder(bucket,folder=''){
 ensure();
 const {data,error}=await supabase.storage.from(bucket).list(folder,{limit:100,offset:0,sortBy:{column:'name',order:'asc'}});
 check(error);
 return (data||[]).filter(x=>x.name!=='.keep').map(x=>({...x,isFolder:x.id==null,path:join(folder,x.name)}));
}
export async function createFolder(bucket,parent,name){
 ensure(); const clean=name.trim().replace(/[\\/]/g,'-');
 if(!clean||['.','..','.keep'].includes(clean))throw new Error('Nama folder tidak valid.');
 const {error}=await supabase.storage.from(bucket).upload(join(parent,clean,'.keep'),new Blob(['folder placeholder'],{type:'text/plain'}),{contentType:'text/plain',upsert:false});
 check(error);
}
export async function uploadFiles(bucket,folder,files){
 ensure(); const done=[];
 for(const file of Array.from(files)){
  const name=file.name.replace(/[\\/]/g,'-');
  const {error}=await supabase.storage.from(bucket).upload(join(folder,name),file,{cacheControl:'3600',upsert:false,contentType:file.type||'application/octet-stream'});
  if(error)throw new Error(`${name}: ${error.message}`); done.push(name);
 }
 return done;
}
// Download sebagai Blob agar browser mengunduh, bukan membuka preview PDF/gambar.
export async function downloadFile(bucket,path){
 ensure(); const {data,error}=await supabase.storage.from(bucket).download(path); check(error);
 const url=URL.createObjectURL(data),a=document.createElement('a');
 a.href=url; a.download=path.split('/').pop()||'download'; a.style.display='none';
 document.body.appendChild(a); a.click(); a.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),60000);
}
export async function deleteFile(bucket,path){ensure();const {error}=await supabase.storage.from(bucket).remove([path]);check(error);}
export async function deleteFolder(bucket,folderPath){
 ensure(); const queue=[folderPath],files=[];
 while(queue.length){
  const folder=queue.pop();
  const {data,error}=await supabase.storage.from(bucket).list(folder,{limit:100,offset:0}); check(error);
  for(const item of data||[]){
   const full=join(folder,item.name);
   if(item.id==null)queue.push(full); else files.push(full);
  }
 }
 for(let i=0;i<files.length;i+=100){const {error}=await supabase.storage.from(bucket).remove(files.slice(i,i+100));check(error);}
}
export async function searchBucket(bucket,keyword){
 ensure();const q=keyword.trim().toLowerCase();if(!q)return [];
 const queue=[''],seen=new Set(),matches=[];
 while(queue.length){const folder=queue.shift();if(seen.has(folder))continue;seen.add(folder);
  const entries=await listFolder(bucket,folder);
  for(const item of entries){if(item.isFolder)queue.push(item.path);else if(item.name.toLowerCase().includes(q)||item.path.toLowerCase().includes(q))matches.push(item);}
 }
 return matches;
}
export function formatBytes(n){if(n==null)return '—';if(n<1024)return `${n} B`;if(n<1048576)return `${(n/1024).toFixed(1)} KB`;if(n<1073741824)return `${(n/1048576).toFixed(1)} MB`;return `${(n/1073741824).toFixed(2)} GB`;}
