-- הרצה חד-פעמית: Supabase Dashboard → SQL Editor → New query → הדביקו והריצו (Run).
-- אחרי מכן (אופציונלי לתמונות): הריצו גם את storage.sql

CREATE TABLE IF NOT EXISTS cohorts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  start_date date,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS mentors (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  bio text,
  background text,
  mentor_experience text,
  photo_url text,
  linkedin_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS mentees (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  cohort_id uuid REFERENCES cohorts(id),
  mentor_id uuid REFERENCES mentors(id),
  name text NOT NULL,
  age integer,
  city text,
  background text,
  education text,
  work_experience text,
  goal_type text CHECK (goal_type IN ('job', 'self_employed', 'career_change')),
  desired_job text,
  profile_goal text,
  raw_summary text,
  photo_url text,
  status text DEFAULT 'phone_screen' CHECK (status IN (
    'phone_screen',
    'zoom_interview',
    'accepted_finding_mentor',
    'matched_with_mentor',
    'active'
  )),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS monthly_updates (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  mentee_id uuid REFERENCES mentees(id) ON DELETE CASCADE,
  month integer NOT NULL,
  year integer NOT NULL,
  goal text,
  job_seeking text,
  work_done text,
  successes text,
  challenges text,
  manager_notes text,
  created_at timestamptz DEFAULT now()
);

INSERT INTO cohorts (name, status)
SELECT v.name, v.status
FROM (VALUES ('מחזור 3', 'active'), ('מחזור 4', 'active')) AS v(name, status)
WHERE NOT EXISTS (SELECT 1 FROM cohorts LIMIT 1);

ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentees ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_updates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "cohorts_all" ON cohorts;
DROP POLICY IF EXISTS "mentors_all" ON mentors;
DROP POLICY IF EXISTS "mentees_all" ON mentees;
DROP POLICY IF EXISTS "monthly_updates_all" ON monthly_updates;

CREATE POLICY "cohorts_all" ON cohorts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "mentors_all" ON mentors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "mentees_all" ON mentees FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "monthly_updates_all" ON monthly_updates FOR ALL USING (true) WITH CHECK (true);

ALTER TABLE mentees ADD COLUMN IF NOT EXISTS desired_job text;
