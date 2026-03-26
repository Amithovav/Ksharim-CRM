import type { GoalType, MenteeStatus } from "@/types";

export const STATUS_ORDER: MenteeStatus[] = [
  "phone_screen",
  "zoom_interview",
  "accepted_finding_mentor",
  "matched_with_mentor",
  "active",
];

export const STATUS_LABELS: Record<MenteeStatus, string> = {
  phone_screen: "שיחת טלפון ראשונית",
  zoom_interview: "שיחת זום",
  accepted_finding_mentor: "התקבל - מחפשים מנטור",
  matched_with_mentor: "הוצמד מנטור",
  active: "פעיל בתכנית",
};

export const GOAL_LABELS: Record<GoalType, string> = {
  job: "חיפוש משרה",
  self_employed: "עצמאות",
  career_change: "שינוי קריירה",
};
