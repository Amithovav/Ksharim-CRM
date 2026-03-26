CREATE TABLE cohorts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  start_date date,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE mentors (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  bio text,
  background text,
  mentor_experience text,
  photo_url text,
  linkedin_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE mentees (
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

CREATE TABLE monthly_updates (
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

INSERT INTO cohorts (name, status) VALUES ('מחזור 3', 'active'), ('מחזור 4', 'active');
