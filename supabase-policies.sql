-- Jalankan di Supabase Dashboard > SQL Editor.
-- Bucket ID harus sama persis dengan src/data/buckets.js.
-- Bucket tetap PRIVATE; izin diberikan melalui policies.
insert into storage.buckets (id,name,public) values
('Bucket Akademik','Bucket Akademik',false),
('Bucket Dosen','Bucket Dosen',false),
('Bucket Materi','Bucket Materi',false),
('Bucket Administrasi','Bucket Administrasi',false),
('Bucket Arsip','Bucket Arsip',false)
on conflict (id) do nothing;

drop policy if exists "public read cloud bucket objects" on storage.objects;
drop policy if exists "public upload cloud bucket objects" on storage.objects;
drop policy if exists "public delete cloud bucket objects" on storage.objects;

create policy "public read cloud bucket objects" on storage.objects
for select to anon, authenticated
using (bucket_id in ('Bucket Akademik','Bucket Dosen','Bucket Materi','Bucket Administrasi','Bucket Arsip'));

create policy "public upload cloud bucket objects" on storage.objects
for insert to anon, authenticated
with check (bucket_id in ('Bucket Akademik','Bucket Dosen','Bucket Materi','Bucket Administrasi','Bucket Arsip'));

create policy "public delete cloud bucket objects" on storage.objects
for delete to anon, authenticated
using (bucket_id in ('Bucket Akademik','Bucket Dosen','Bucket Materi','Bucket Administrasi','Bucket Arsip'));

-- PERINGATAN: anon dapat membaca, mengunggah, dan menghapus file.
-- Gunakan hanya untuk demo/tugas, bukan dokumen akademik sensitif.
