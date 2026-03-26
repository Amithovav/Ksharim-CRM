"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { parseMonthlyTranscript } from "@/lib/parse-summary";
import { createClient } from "@/lib/supabase";

type Props = {
  menteeId: string;
};

export function MonthlyUpdateForm({ menteeId }: Props) {
  const router = useRouter();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [callNotes, setCallNotes] = useState("");
  const [extractHint, setExtractHint] = useState<string | null>(null);
  const [goal, setGoal] = useState("");
  const [jobSeeking, setJobSeeking] = useState("");
  const [workDone, setWorkDone] = useState("");
  const [successes, setSuccesses] = useState("");
  const [challenges, setChallenges] = useState("");
  const [managerNotes, setManagerNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onExtractFromCall() {
    const p = parseMonthlyTranscript(callNotes);
    if (p.goal) setGoal((prev) => prev || p.goal!);
    if (p.job_seeking) setJobSeeking((prev) => prev || p.job_seeking!);
    if (p.work_done) setWorkDone((prev) => prev || p.work_done!);
    if (p.successes) setSuccesses((prev) => prev || p.successes!);
    if (p.challenges) setChallenges((prev) => prev || p.challenges!);
    if (p.manager_notes) setManagerNotes((prev) => prev || p.manager_notes!);
    setExtractHint(
      Object.keys(p).length
        ? "השדות עודכנו מהתמלול (ניתן לערוך לפני השמירה)."
        : "לא זוהו תוויות — נסו: יעד:, משרה:, עבודה החודש:, הצלחות:, אתגרים:, הערות מנהל:"
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error: err } = await supabase.from("monthly_updates").insert({
      mentee_id: menteeId,
      month,
      year,
      goal: goal || null,
      job_seeking: jobSeeking || null,
      work_done: workDone || null,
      successes: successes || null,
      challenges: challenges || null,
      manager_notes: managerNotes || null,
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    setCallNotes("");
    setExtractHint(null);
    setGoal("");
    setJobSeeking("");
    setWorkDone("");
    setSuccesses("");
    setChallenges("");
    setManagerNotes("");
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-xl border border-slate-200/90 bg-muted/30 p-4"
    >
      <div className="rounded-lg border border-accent/25 bg-accent/5 p-3">
        <label className="block text-sm font-medium text-primary">
          תמלול שיחה / הערות מהשיחה החודשית
        </label>
        <p className="mt-1 text-xs text-muted-foreground">
          תוויות מומלצות:{" "}
          <span className="font-mono text-[11px]">
            יעד:, משרה:, עבודה החודש:, הצלחות:, אתגרים:, הערות מנהל:
          </span>
        </p>
        <textarea
          value={callNotes}
          onChange={(e) => {
            setCallNotes(e.target.value);
            setExtractHint(null);
          }}
          rows={5}
          placeholder="דוגמה:&#10;יעד: לסיים קורס&#10;משרה: שלחתי 5 קו״ח&#10;הצלחות: ראיון ראשון&#10;אתגרים: חרדה לפני ראיונות"
          className="mt-2 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-sm text-primary shadow-sm"
        />
        <button
          type="button"
          onClick={onExtractFromCall}
          className="mt-2 rounded-lg border border-accent/50 bg-accent/15 px-3 py-1.5 text-sm font-semibold text-primary hover:bg-accent/25"
        >
          חלץ לשדות העדכון החודשי
        </button>
        {extractHint && (
          <p className="mt-2 text-xs text-muted-foreground">{extractHint}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <label className="text-sm">
          <span className="text-muted-foreground">חודש</span>
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
            required
          />
        </label>
        <label className="text-sm">
          <span className="text-muted-foreground">שנה</span>
          <input
            type="number"
            min={2020}
            max={2100}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
            required
          />
        </label>
      </div>
      <label className="text-sm">
        <span className="text-muted-foreground">יעד</span>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="text-sm">
        <span className="text-muted-foreground">משרה מבוקשת / חיפוש</span>
        <textarea
          value={jobSeeking}
          onChange={(e) => setJobSeeking(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="text-sm">
        <span className="text-muted-foreground">עבודה שבוצעה החודש</span>
        <textarea
          value={workDone}
          onChange={(e) => setWorkDone(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="text-sm">
        <span className="text-muted-foreground">הצלחות</span>
        <textarea
          value={successes}
          onChange={(e) => setSuccesses(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="text-sm">
        <span className="text-muted-foreground">אתגרים</span>
        <textarea
          value={challenges}
          onChange={(e) => setChallenges(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      <label className="text-sm">
        <span className="text-muted-foreground">הערות מנהל</span>
        <textarea
          value={managerNotes}
          onChange={(e) => setManagerNotes(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-surface px-2 py-2 text-primary shadow-sm"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary py-2.5 font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? "שומר…" : "שמור עדכון חודשי"}
      </button>
    </form>
  );
}
