-- Run after creating tables. Creates a public bucket for mentee/mentor photos.
INSERT INTO storage.buckets (id, name, public)
VALUES ('photos', 'photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "photos_select" ON storage.objects FOR SELECT USING (bucket_id = 'photos');
CREATE POLICY "photos_insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'photos');
CREATE POLICY "photos_update" ON storage.objects FOR UPDATE USING (bucket_id = 'photos');
CREATE POLICY "photos_delete" ON storage.objects FOR DELETE USING (bucket_id = 'photos');
