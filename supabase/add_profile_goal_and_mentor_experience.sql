-- Run once in Supabase SQL Editor
ALTER TABLE mentees ADD COLUMN IF NOT EXISTS profile_goal text;
ALTER TABLE mentors ADD COLUMN IF NOT EXISTS mentor_experience text;
