export type MenteeStatus =
  | "phone_screen"
  | "zoom_interview"
  | "accepted_finding_mentor"
  | "matched_with_mentor"
  | "active";

export type GoalType = "job" | "self_employed" | "career_change";

export type Cohort = {
  id: string;
  name: string;
  start_date: string | null;
  status: string | null;
  created_at: string;
};

export type Mentor = {
  id: string;
  name: string;
  bio: string | null;
  background: string | null;
  mentor_experience?: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
  created_at: string;
};

export type Mentee = {
  id: string;
  cohort_id: string | null;
  mentor_id: string | null;
  name: string;
  age: number | null;
  city: string | null;
  background: string | null;
  education: string | null;
  work_experience: string | null;
  goal_type: GoalType | null;
  desired_job?: string | null;
  profile_goal?: string | null;
  raw_summary: string | null;
  photo_url: string | null;
  status: MenteeStatus | null;
  created_at: string;
};

export type MonthlyUpdate = {
  id: string;
  mentee_id: string;
  month: number;
  year: number;
  goal: string | null;
  job_seeking: string | null;
  work_done: string | null;
  successes: string | null;
  challenges: string | null;
  manager_notes: string | null;
  created_at: string;
};

export type MenteeRow = Mentee & { mentor_name: string | null };
