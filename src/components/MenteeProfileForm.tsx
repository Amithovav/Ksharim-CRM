"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GOAL_LABELS } from "@/lib/constants";
import { createClient } from "@/lib/supabase";
import type { GoalType, Mentee } from "@/types";

type Props = {
  mentee: Mentee;
};

export function MenteeProfileForm({ mentee }: Props) {
  const router = useRouter();
  const [background, setBackground] = useState(mentee.background ?? "");
  const [education, setEducation] = useState(mentee.education ?? "");
  const [workExperience, setWorkExperience] = useState(
    mentee.work_experience ?? ""
  );
  const [desiredJob, setDesiredJob] = useState(mentee.desired_job ?? "");
  const [goalType, setGoalType] = useState<GoalType | "">(
    mentee.goal_type ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentees")
      .update({
        background: background || null,
        education: education || null,
        work_experience: workExperience || null,
        desired_job: desiredJob.trim() || null,
        goal_type: goalType || null,
      })
      .eq("id", mentee.id);
    setSaving(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setMsg("נשמר בהצלחה.");
    router.refresh();
  }

  return (
    <form onSubmit={onSave} className="space-y-6">
      <section className="grid gap-4 rounded-xl border border-slate-200/90 bg-surface p-4 shadow-soft">
        <h3 className="font-semibold text-primary">פרטי פרופיל</h3>
        <p className="text-xs text-muted-foreground">
          הנתונים נשמרים מהשיחה הראשונה בפתיחת דף המנטי; כאן אפשר לעדכן ולדייק.
        </p>

        <label className="text-sm">
          <span className="text-muted-foreground">איזה משרה מחפש/ת?</span>
          <textarea
            value={desiredJob}
            onChange={(e) => setDesiredJob(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-primary shadow-sm"
          />
        </label>

        <label className="text-sm">
          <span className="text-muted-foreground">רקע</span>
          <textarea
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-primary shadow-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted-foreground">השכלה</span>
          <textarea
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-primary shadow-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted-foreground">ניסיון תעסוקתי</span>
          <textarea
            value={workExperience}
            onChange={(e) => setWorkExperience(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-primary shadow-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted-foreground">סוג יעד</span>
          <select
            value={goalType}
            onChange={(e) => setGoalType((e.target.value as GoalType) || "")}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-primary shadow-sm"
          >
            <option value="">—</option>
            {(Object.keys(GOAL_LABELS) as GoalType[]).map((g) => (
              <option key={g} value={g}>
                {GOAL_LABELS[g]}
              </option>
            ))}
          </select>
        </label>
      </section>

      {msg && (
        <p
          className={`text-sm ${msg.includes("שגיא") || msg.includes("error") ? "text-red-600" : "text-muted-foreground"}`}
        >
          {msg}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-50 sm:w-auto sm:px-8"
      >
        {saving ? "שומר…" : "שמור שינויים"}
      </button>
    </form>
  );
}
