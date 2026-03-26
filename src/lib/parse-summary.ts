import type { GoalType } from "@/types";

export type ParsedSummary = {
  background?: string;
  education?: string;
  work_experience?: string;
  goal_type?: GoalType;
};

/** תוויות סיום לקטע (שורה חדשה + תווית) */
const INTAKE_STOP =
  "רקע|השכלה|ניסיון|יעד|סוג\\s*יעד|שם|גיל|עיר|משרה|מחפש|חיפוש|education|background|work";

/** Stops at next labeled line — includes חוזקות/רקע so they don’t bleed into אתגרים */
const MONTHLY_STOP =
  "יעד|מטרה|משרה|חיפוש|עבודה|הצלחות|חוזקות|נקודות\\s*חוזק|אתגרים|קושי|הערות|מנהל|סיכום|רקע";

function matchUntilLabel(text: string, label: string, stop: string): string | undefined {
  const re = new RegExp(
    `${label}\\s*[:：]?\\s*([\\s\\S]*?)(?=\\n\\s*(?:${stop})\\s*[:：]|$)`,
    "i"
  );
  const m = text.match(re);
  return m?.[1]?.trim() || undefined;
}

function mergeTextField(
  existing: string | undefined,
  addition: string
): string {
  const a = addition.trim();
  if (!a) return existing?.trim() ?? "";
  if (!existing?.trim()) return a;
  if (existing.includes(a)) return existing.trim();
  return `${existing.trim()}\n${a}`;
}

/**
 * Personality / strengths / proactivity — not obstacles (אתגרים).
 * If this matches labeled "אתגרים" content, we move it to הצלחות.
 */
function isStrengthOrTraitNotChallenge(s: string): boolean {
  const lower = s.trim().toLowerCase();
  if (!lower) return false;
  const trait =
    /יוזמ|יוזמת|פרואקט|פרואקטיב|אנרגטי|אנרגטית|מוטיבציה|חריץ|חרוצ|אחריות|איכפת|חברותי|חברותית|חיובי|חיובית|חדשנ|יצירתי|יצירתית|עצמאי|עצמאית|מהיר|מהירה|למידה|מקצועי|מקצועית|סקרנ|ממושמע|ממושמעת|משקיע|נחוש|נחושה|מחויב|מחויבת|אמין|אמינה|גמיש|גמישה|יוזמה|יוזמות|פרואקטיביות/i;
  const challenge =
    /קושי|קשה|בעיה|חסם|חרדה|לחץ|מתח|נכשל|כשלון|דחייה|מצוקה|תסכול|מתסכל|לא\s*מצליח|קושי\s*ב|חוסר|מוגבל|בעיית|מכשול|קושיי/i;
  return trait.test(lower) && !challenge.test(lower);
}

function detectGoalType(text: string): GoalType | undefined {
  const t = text.toLowerCase();
  if (/עצמא|freelance|עסק\s*עצמי/.test(t)) return "self_employed";
  if (/שינוי\s*קריירה|מקצוע\s*חדש|הסבה/.test(t)) return "career_change";
  if (/משרה|שכיר|חיפוש\s*עבודה|employee/.test(t)) return "job";
  return undefined;
}

/** Heuristic extraction from free-form text (no AI). */
export function parseRawSummary(raw: string): ParsedSummary {
  const text = raw.trim();
  if (!text) return {};

  const out: ParsedSummary = {};

  const bg =
    matchUntilLabel(text, "רקע", INTAKE_STOP) ??
    matchUntilLabel(text, "background", INTAKE_STOP);
  if (bg) out.background = bg;

  const edu =
    matchUntilLabel(text, "השכלה", INTAKE_STOP) ??
    matchUntilLabel(text, "education", INTAKE_STOP);
  if (edu) out.education = edu;

  const wx =
    matchUntilLabel(text, "ניסיון בעבודה", INTAKE_STOP) ??
    matchUntilLabel(text, "ניסיון", INTAKE_STOP) ??
    matchUntilLabel(text, "work", INTAKE_STOP);
  if (wx) out.work_experience = wx;

  const goalChunk =
    matchUntilLabel(text, "סוג יעד", INTAKE_STOP) ??
    matchUntilLabel(text, "יעד", INTAKE_STOP) ??
    text;
  const gt = detectGoalType(goalChunk);
  if (gt) out.goal_type = gt;

  if (!out.background && !out.education && !out.work_experience) {
    const parts = text.split(/\n+/).map((s) => s.trim()).filter(Boolean);
    if (parts[0]) out.background = parts[0];
    if (parts[1]) out.education = parts[1];
    if (parts[2]) out.work_experience = parts[2];
  }

  return out;
}

export type ParsedPhoneIntake = ParsedSummary & {
  name?: string;
  age?: string;
  city?: string;
  desired_job?: string;
};

/**
 * חילוץ מתמלול שיחה / הערות תוך כדי שיחה — ניתן לשלב תוויות כמו:
 * שם:, גיל:, עיר:, משרה מחפש:, רקע:, השכלה:, ...
 */
export function parsePhoneIntake(raw: string): ParsedPhoneIntake {
  const text = raw.trim();
  if (!text) return {};

  const base = parseRawSummary(text);
  const out: ParsedPhoneIntake = { ...base };

  const name =
    matchUntilLabel(text, "שם מלא", INTAKE_STOP) ??
    matchUntilLabel(text, "שם", INTAKE_STOP) ??
    text.match(/(?:נקרא|קוראים|שמו)\s+([^\n,.]{2,40})/i)?.[1]?.trim();
  if (name) out.name = name;

  const ageM =
    text.match(/(?:גיל|בן|בת)\s*[:：]?\s*(\d{1,3})/i) ??
    text.match(/\b(?:גיל)\s+(\d{1,3})\b/i);
  if (ageM?.[1]) out.age = ageM[1];

  const city =
    matchUntilLabel(text, "עיר", INTAKE_STOP) ??
    matchUntilLabel(text, "גר ב", INTAKE_STOP) ??
    matchUntilLabel(text, "מתגורר", INTAKE_STOP) ??
    text.match(/(?:גר(?:ה)?|מתגורר(?:ת)?)\s+(?:ב|ב־)?\s*([^\n,.]{2,40})/i)?.[1]?.trim();
  if (city) out.city = city;

  const job =
    matchUntilLabel(text, "משרה מחפש", INTAKE_STOP) ??
    matchUntilLabel(text, "מחפש משרה", INTAKE_STOP) ??
    matchUntilLabel(text, "חיפוש עבודה", INTAKE_STOP) ??
    matchUntilLabel(text, "איזה משרה", INTAKE_STOP) ??
    matchUntilLabel(text, "מחפש", INTAKE_STOP);
  if (job) out.desired_job = job;

  if (!out.goal_type) {
    const gt = detectGoalType(text);
    if (gt) out.goal_type = gt;
  }

  return out;
}

export type ParsedMonthlyFields = {
  goal?: string;
  job_seeking?: string;
  work_done?: string;
  successes?: string;
  challenges?: string;
  manager_notes?: string;
};

function reclassifyMonthlyChallenges(out: ParsedMonthlyFields): void {
  const ch = out.challenges?.trim();
  if (ch && isStrengthOrTraitNotChallenge(ch)) {
    out.successes = mergeTextField(out.successes, ch);
    delete out.challenges;
  }
}

/**
 * חילוץ לעדכון חודשי מתמלול — תוויות מומלצות: יעד:, משרה:, עבודה החודש:, הצלחות:, אתגרים:, הערות מנהל:
 */
export function parseMonthlyTranscript(raw: string): ParsedMonthlyFields {
  const text = raw.trim();
  if (!text) return {};

  const out: ParsedMonthlyFields = {};

  const g =
    matchUntilLabel(text, "יעד", MONTHLY_STOP) ??
    matchUntilLabel(text, "מטרה", MONTHLY_STOP);
  if (g) out.goal = g;

  const j =
    matchUntilLabel(text, "משרה מבוקשת", MONTHLY_STOP) ??
    matchUntilLabel(text, "משרה", MONTHLY_STOP) ??
    matchUntilLabel(text, "חיפוש", MONTHLY_STOP);
  if (j) out.job_seeking = j;

  const w =
    matchUntilLabel(text, "עבודה שבוצעה", MONTHLY_STOP) ??
    matchUntilLabel(text, "עבודה החודש", MONTHLY_STOP) ??
    matchUntilLabel(text, "עבודה", MONTHLY_STOP) ??
    matchUntilLabel(text, "בוצע", MONTHLY_STOP);
  if (w) out.work_done = w;

  const strengths =
    matchUntilLabel(text, "חוזקות", MONTHLY_STOP) ??
    matchUntilLabel(text, "נקודות חוזק", MONTHLY_STOP);
  if (strengths) out.successes = mergeTextField(out.successes, strengths);

  const monthlyBg = matchUntilLabel(text, "רקע", MONTHLY_STOP);
  if (monthlyBg) out.successes = mergeTextField(out.successes, monthlyBg);

  const s = matchUntilLabel(text, "הצלחות", MONTHLY_STOP);
  if (s) out.successes = mergeTextField(out.successes, s);

  const c = matchUntilLabel(text, "אתגרים", MONTHLY_STOP);
  if (c) out.challenges = c;

  const m =
    matchUntilLabel(text, "הערות מנהל התכנית", MONTHLY_STOP) ??
    matchUntilLabel(text, "הערות מנהל", MONTHLY_STOP) ??
    matchUntilLabel(text, "מנהל התכנית", MONTHLY_STOP) ??
    matchUntilLabel(text, "מנהל", MONTHLY_STOP) ??
    matchUntilLabel(text, "הערות", MONTHLY_STOP);
  if (m) out.manager_notes = m;

  reclassifyMonthlyChallenges(out);

  if (
    !out.goal &&
    !out.job_seeking &&
    !out.work_done &&
    !out.successes &&
    !out.challenges &&
    !out.manager_notes
  ) {
    const parts = text.split(/\n{2,}|\n/).map((s) => s.trim()).filter(Boolean);
    if (parts[0]) out.goal = parts[0];
    if (parts[1]) out.job_seeking = parts[1];
    if (parts[2]) out.work_done = parts[2];
    if (parts[3]) out.successes = parts[3];
    if (parts[4]) {
      if (isStrengthOrTraitNotChallenge(parts[4])) {
        out.successes = mergeTextField(out.successes, parts[4]);
      } else {
        out.challenges = parts[4];
      }
    }
    if (parts[5]) out.manager_notes = parts[5];
    reclassifyMonthlyChallenges(out);
  }

  return out;
}
