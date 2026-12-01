-- Storage list/remove need SELECT on the owner's own objects (the bucket stays public for viewing via URL)
create policy "Users see their own photo files" on storage.objects
  for select to authenticated
  using (bucket_id = 'item-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
