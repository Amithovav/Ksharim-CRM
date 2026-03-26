"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GOAL_LABELS, STATUS_LABELS, STATUS_ORDER } from "@/lib/constants";
import { parsePhoneIntake } from "@/lib/parse-summary";
import { createClient } from "@/lib/supabase";
import type { Cohort, GoalType, MenteeStatus } from "@/types";

type Props = {
  cohorts: Cohort[];
};

export function NewMenteeForm({ cohorts }: Props) {
  const router = useRouter();
  const [callNotes, setCallNotes] = useState("");
  const [extractHint, setExtractHint] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [cohortId, setCohortId] = useState(cohorts[0]?.id ?? "");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [desiredJob, setDesiredJob] = useState("");
  const [background, setBackground] = useState("");
  const [education, setEducation] = useState("");
  const [workExperience, setWorkExperience] = useState("");
  const [goalType, setGoalType] = useState<GoalType | "">("");
  const [status, setStatus] = useState<MenteeStatus>("phone_screen");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onExtractFromCall() {
    const p = parsePhoneIntake(callNotes);
    if (p.name) setName((prev) => prev || p.name!);
    if (p.age) setAge((prev) => prev || p.age!);
    if (p.city) setCity((prev) => prev || p.city!);
    if (p.desired_job) setDesiredJob((prev) => prev || p.desired_job!);
    if (p.background) setBackground((prev) => prev || p.background!);
    if (p.education) setEducation((prev) => prev || p.education!);
    if (p.work_experience) setWorkExperience((prev) => prev || p.work_experience!);
    if (p.goal_type) setGoalType((prev) => prev || p.goal_type!);
    setExtractHint(
      Object.keys(p).length
        ? "השדות עודכנו מהסיכום (ניתן לערוך לפני השמירה)."
        : "לא זוהו תוויות מוכרות — נסו כותרות כמו: שם:, גיל:, משרה מחפש:, רקע:"
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("נא להזין שם");
      return;
    }
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("mentees")
      .insert({
        name: name.trim(),
        cohort_id: cohortId || null,
        mentor_id: null,
        age: age ? Number(age) : null,
        city: city || null,
        desired_job: desiredJob.trim() || null,
        background: background || null,
        education: education || null,
        work_experience: workExperience || null,
        goal_type: goalType || null,
        status,
        raw_summary: callNotes.trim() || null,
      })
      .select("id")
      .single();
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    router.push(`/mentees/${data.id}`);
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-200/90 bg-surface p-6 shadow-soft"
    >
      <h1 className="text-2xl font-bold text-primary md:text-3xl">
        הוספת מנטי
      </h1>
      <p className="text-sm text-muted-foreground">
        מנטי חדש נכנס בדרך כלל בלי מנטור — נשייך מנטור מדף הפרופיל כשהזמן מתאים.
      </p>

      <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
        <label className="block text-sm font-medium text-primary">
          סיכום שיחה / תמלול תוך כדי שיחה
        </label>
        <p className="mt-1 text-xs text-muted-foreground">
          הקלידו בזמן או אחרי השיחה. אפשר לסמן שורות עם תוויות כמו:{" "}
          <span className="font-mono text-[11px]">
            שם:, גיל:, עיר:, משרה מחפש:, רקע:, השכלה:, ניסיון:
          </span>{" "}
          ואז ללחוץ על החילוץ.
        </p>
        <textarea
          value={callNotes}
          onChange={(e) => {
            setCallNotes(e.target.value);
            setExtractHint(null);
          }}
          rows={6}
          placeholder="דוגמה:&#10;שם: יוסי כהן&#10;גיל: 34&#10;עיר: חיפה&#10;משרה מחפש: אבטחת מידע&#10;רקע: שחרור לפני שנה..."
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-primary shadow-sm"
        />
        <button
          type="button"
          onClick={onExtractFromCall}
          className="mt-2 rounded-lg border border-accent/50 bg-accent/15 px-4 py-2 text-sm font-semibold text-primary hover:bg-accent/25"
        >
          חלץ ומלא שדות מהסיכום
        </button>
        {extractHint && (
          <p className="mt-2 text-xs text-muted-foreground">{extractHint}</p>
        )}
      </div>

      <label className="block text-sm">
        <span className="text-muted-foreground">שם מלא *</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm focus:border-primary/25 focus:outline-none focus:ring-2 focus:ring-primary/10"
          required
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">מחזור</span>
        <select
          value={cohortId}
          onChange={(e) => setCohortId(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        >
          <option value="">—</option>
          {cohorts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm">
          <span className="text-muted-foreground">גיל</span>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted-foreground">עיר</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="text-muted-foreground">איזה משרה מחפש/ת?</span>
        <textarea
          value={desiredJob}
          onChange={(e) => setDesiredJob(e.target.value)}
          rows={3}
          placeholder="למשל: משרה במכירות, הנהלת חשבונות, עבודה מהבית…"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">סטטוס התחלתי</span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as MenteeStatus)}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        >
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">רקע</span>
        <textarea
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="block text-sm">
        <span className="text-muted-foreground">השכלה</span>
        <textarea
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="block text-sm">
        <span className="text-muted-foreground">ניסיון תעסוקתי</span>
        <textarea
          value={workExperience}
          onChange={(e) => setWorkExperience(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">סוג יעד</span>
        <select
          value={goalType}
          onChange={(e) => setGoalType((e.target.value as GoalType) || "")}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        >
          <option value="">—</option>
          {(Object.keys(GOAL_LABELS) as GoalType[]).map((g) => (
            <option key={g} value={g}>
              {GOAL_LABELS[g]}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? "יוצר…" : "שמור מנטי"}
      </button>
    </form>
  );
}
