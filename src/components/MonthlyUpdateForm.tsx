"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HEBREW_MONTH_NAMES } from "@/lib/constants";
import { parseMonthlyTranscript } from "@/lib/parse-summary";
import { createClient } from "@/lib/supabase";
import type { MonthlyUpdate } from "@/types";

type Props = {
  menteeId: string;
  editingUpdate?: MonthlyUpdate | null;
  onCancelEdit?: () => void;
};

export function MonthlyUpdateForm({
  menteeId,
  editingUpdate = null,
  onCancelEdit,
}: Props) {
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

  const isEditing = Boolean(editingUpdate);

  useEffect(() => {
    if (editingUpdate) {
      setMonth(editingUpdate.month);
      setYear(editingUpdate.year);
      setGoal(editingUpdate.goal ?? "");
      setJobSeeking(editingUpdate.job_seeking ?? "");
      setWorkDone(editingUpdate.work_done ?? "");
      setSuccesses(editingUpdate.successes ?? "");
      setChallenges(editingUpdate.challenges ?? "");
      setManagerNotes(editingUpdate.manager_notes ?? "");
      setCallNotes("");
      setExtractHint(null);
      setError(null);
    }
  }, [editingUpdate]);

  function resetToNewDefaults() {
    const d = new Date();
    setMonth(d.getMonth() + 1);
    setYear(d.getFullYear());
    setCallNotes("");
    setExtractHint(null);
    setGoal("");
    setJobSeeking("");
    setWorkDone("");
    setSuccesses("");
    setChallenges("");
    setManagerNotes("");
    setError(null);
  }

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
        : "לא זוהו תוויות — נסו: יעד:, משרה:, עבודה החודש:, חוזקות:, רקע:, הצלחות:, אתגרים:, הערות מנהל התכנית:"
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();

    const payload = {
      goal: goal || null,
      job_seeking: jobSeeking || null,
      work_done: workDone || null,
      successes: successes || null,
      challenges: challenges || null,
      manager_notes: managerNotes || null,
    };

    const err = editingUpdate
      ? (
          await supabase
            .from("monthly_updates")
            .update({
              month,
              year,
              ...payload,
            })
            .eq("id", editingUpdate.id)
        ).error
      : (
          await supabase.from("monthly_updates").insert({
            mentee_id: menteeId,
            month,
            year,
            ...payload,
          })
        ).error;

    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }

    onCancelEdit?.();
    resetToNewDefaults();
    router.refresh();
  }

  function onCancel() {
    onCancelEdit?.();
    resetToNewDefaults();
  }

  const fieldClass =
    "mt-1 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#1e3a5f] shadow-sm focus:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/10";
  const labelSpanClass = "block mb-1 text-[13px] text-[#6b7280]";

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-soft"
    >
      {isEditing && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-[#1e3a5f]">
          <span>
            עורכים עדכון:{" "}
            {HEBREW_MONTH_NAMES[editingUpdate!.month] ?? editingUpdate!.month}{" "}
            {editingUpdate!.year}
          </span>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm font-medium transition hover:bg-[#f5f3ef]"
          >
            ביטול עריכה
          </button>
        </div>
      )}

      {/* Call notes / transcript box */}
      <div className="rounded-xl border border-[#c9a84c]/30 bg-[#fdf8ee] p-4">
        <p className="text-sm font-semibold text-[#1e3a5f]">
          תמלול שיחה / הערות מהשיחה החודשית
        </p>
        <p className="mt-1 text-xs text-[#6b7280]">
          תוויות מומלצות:{" "}
          <span className="font-mono text-[11px]">
            יעד:, משרה:, עבודה החודש:, חוזקות:, רקע:, הצלחות:, אתגרים: (קשיים
            בלבד), הערות מנהל התכנית:
          </span>
        </p>
        <textarea
          value={callNotes}
          onChange={(e) => {
            setCallNotes(e.target.value);
            setExtractHint(null);
          }}
          rows={5}
          placeholder="דוגמה:&#10;יעד: לסיים קורס&#10;משרה: שלחתי 5 קו״ח&#10;חוזקות: יוזם ופרואקטיבי&#10;אתגרים: חרדה לפני ראיונות"
          className="mt-2 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#1e3a5f] shadow-sm"
        />
        <button
          type="button"
          onClick={onExtractFromCall}
          className="mt-3 rounded-lg bg-[#c9a84c] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b8963e]"
        >
          חלץ לשדות העדכון החודשי
        </button>
        {extractHint && (
          <p className="mt-2 text-xs text-[#6b7280]">{extractHint}</p>
        )}
      </div>

      {/* Month / Year selectors */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <label className="text-sm">
          <span className={labelSpanClass}>חודש</span>
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className={fieldClass}
            required
          />
        </label>
        <label className="text-sm">
          <span className={labelSpanClass}>שנה</span>
          <input
            type="number"
            min={2020}
            max={2100}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className={fieldClass}
            required
          />
        </label>
      </div>

      <label className="text-sm">
        <span className={labelSpanClass}>יעד</span>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>
      <label className="text-sm">
        <span className={labelSpanClass}>משרה מבוקשת / חיפוש</span>
        <textarea
          value={jobSeeking}
          onChange={(e) => setJobSeeking(e.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>
      <label className="text-sm">
        <span className={labelSpanClass}>עבודה שבוצעה החודש</span>
        <textarea
          value={workDone}
          onChange={(e) => setWorkDone(e.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>
      <label className="text-sm">
        <span className={labelSpanClass}>הצלחות</span>
        <textarea
          value={successes}
          onChange={(e) => setSuccesses(e.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>
      <label className="text-sm">
        <span className={labelSpanClass}>אתגרים (קשיים בלבד)</span>
        <textarea
          value={challenges}
          onChange={(e) => setChallenges(e.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>
      <label className="text-sm">
        <span className="mb-1 block text-[13px] font-semibold text-[#1e3a5f]">
          הערות מנהל התכנית
        </span>
        <textarea
          value={managerNotes}
          onChange={(e) => setManagerNotes(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-lg border-2 border-primary/20 bg-white px-3 py-2 text-sm text-[#1e3a5f] shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
      >
        {loading
          ? "שומר…"
          : isEditing
            ? "עדכן עדכון חודשי"
            : "שמור עדכון חודשי"}
      </button>
    </form>
  );
}
