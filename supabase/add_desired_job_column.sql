-- הרצה ב-Supabase SQL Editor אם הטבלה mentees כבר קיימת בלי העמודה:
ALTER TABLE mentees ADD COLUMN IF NOT EXISTS desired_job text;
