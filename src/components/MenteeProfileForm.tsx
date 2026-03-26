"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GOAL_LABELS } from "@/lib/constants";
import { createClient } from "@/lib/supabase";
import type { GoalType, Mentee } from "@/types";

type Props = {
  mentee: Mentee;
};

function ReadBlock({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  const v = value?.trim();
  if (!v) return null;
  return (
    <div>
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-wrap text-sm text-primary">{v}</dd>
    </div>
  );
}

export function MenteeProfileForm({ mentee }: Props) {
  const router = useRouter();
  const [contactOpen, setContactOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [name, setName] = useState(mentee.name);
  const [age, setAge] = useState(mentee.age != null ? String(mentee.age) : "");
  const [city, setCity] = useState(mentee.city ?? "");

  const [desiredJob, setDesiredJob] = useState(mentee.desired_job ?? "");
  const [background, setBackground] = useState(mentee.background ?? "");
  const [education, setEducation] = useState(mentee.education ?? "");
  const [workExperience, setWorkExperience] = useState(
    mentee.work_experience ?? ""
  );
  const [profileGoal, setProfileGoal] = useState(mentee.profile_goal ?? "");
  const [goalType, setGoalType] = useState<GoalType | "">(
    mentee.goal_type ?? ""
  );

  const [savingContact, setSavingContact] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setName(mentee.name);
    setAge(mentee.age != null ? String(mentee.age) : "");
    setCity(mentee.city ?? "");
    setDesiredJob(mentee.desired_job ?? "");
    setBackground(mentee.background ?? "");
    setEducation(mentee.education ?? "");
    setWorkExperience(mentee.work_experience ?? "");
    setProfileGoal(mentee.profile_goal ?? "");
    setGoalType(mentee.goal_type ?? "");
  }, [mentee]);

  function resetContactFromMentee() {
    setName(mentee.name);
    setAge(mentee.age != null ? String(mentee.age) : "");
    setCity(mentee.city ?? "");
  }

  function resetProfileFromMentee() {
    setDesiredJob(mentee.desired_job ?? "");
    setBackground(mentee.background ?? "");
    setEducation(mentee.education ?? "");
    setWorkExperience(mentee.work_experience ?? "");
    setProfileGoal(mentee.profile_goal ?? "");
    setGoalType(mentee.goal_type ?? "");
  }

  async function onSaveContact(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSavingContact(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentees")
      .update({
        name: name.trim(),
        age: age.trim() ? Number(age) : null,
        city: city.trim() || null,
      })
      .eq("id", mentee.id);
    setSavingContact(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setMsg("פרטי קשר נשמרו.");
    setContactOpen(false);
    router.refresh();
  }

  async function onSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSavingProfile(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentees")
      .update({
        desired_job: desiredJob.trim() || null,
        background: background || null,
        education: education || null,
        work_experience: workExperience || null,
        profile_goal: profileGoal.trim() || null,
        goal_type: goalType || null,
      })
      .eq("id", mentee.id);
    setSavingProfile(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setMsg("פרטי הפרופיל נשמרו.");
    setProfileOpen(false);
    router.refresh();
  }

  const goalLabel =
    mentee.goal_type && mentee.goal_type in GOAL_LABELS
      ? GOAL_LABELS[mentee.goal_type]
      : null;

  const inputClass =
    "mt-1 w-full rounded-2xl border border-stone-200/90 bg-white px-3 py-2 text-primary shadow-sm";

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      <section className="rounded-2xl border border-stone-200/90 bg-surface p-4 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
          <h3 className="text-base font-semibold text-primary">פרטי קשר</h3>
          {!contactOpen && (
            <button
              type="button"
              onClick={() => {
                setMsg(null);
                setContactOpen(true);
              }}
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-warm-muted"
            >
              עריכה
            </button>
          )}
        </div>
        {contactOpen ? (
          <form onSubmit={onSaveContact} className="mt-3 space-y-3">
            <label className="block text-sm">
              <span className="text-muted-foreground">שם מלא</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                required
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm">
                <span className="text-muted-foreground">גיל</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="text-sm">
                <span className="text-muted-foreground">עיר</span>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={savingContact}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
              >
                {savingContact ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetContactFromMentee();
                  setContactOpen(false);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary transition hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        ) : (
          <dl className="mt-3 space-y-2">
            <ReadBlock label="שם" value={mentee.name} />
            <ReadBlock
              label="גיל"
              value={mentee.age != null ? String(mentee.age) : null}
            />
            <ReadBlock label="עיר" value={mentee.city} />
          </dl>
        )}
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-surface p-4 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
          <h3 className="text-base font-semibold text-primary">פרטי פרופיל</h3>
          {!profileOpen && (
            <button
              type="button"
              onClick={() => {
                setMsg(null);
                setProfileOpen(true);
              }}
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-warm-muted"
            >
              עריכה
            </button>
          )}
        </div>
        {profileOpen ? (
          <form onSubmit={onSaveProfile} className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              הנתונים נשמרים מהשיחה הראשונה; כאן אפשר לעדכן ולדייק.
            </p>
            <label className="block text-sm">
              <span className="text-muted-foreground">איזה משרה מחפש/ת?</span>
              <textarea
                value={desiredJob}
                onChange={(e) => setDesiredJob(e.target.value)}
                rows={2}
                className={inputClass}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">רקע</span>
              <textarea
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                rows={3}
                className={inputClass}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">השכלה</span>
              <textarea
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                rows={3}
                className={inputClass}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">ניסיון תעסוקתי</span>
              <textarea
                value={workExperience}
                onChange={(e) => setWorkExperience(e.target.value)}
                rows={3}
                className={inputClass}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">יעד</span>
              <textarea
                value={profileGoal}
                onChange={(e) => setProfileGoal(e.target.value)}
                rows={2}
                className={inputClass}
              />
              <span className="mt-1 block text-xs text-muted-foreground">
                ימולא לאחר הדיווח החודשי הראשון
              </span>
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">סוג יעד</span>
              <select
                value={goalType}
                onChange={(e) => setGoalType((e.target.value as GoalType) || "")}
                className={inputClass}
              >
                <option value="">—</option>
                {(Object.keys(GOAL_LABELS) as GoalType[]).map((g) => (
                  <option key={g} value={g}>
                    {GOAL_LABELS[g]}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-50"
              >
                {savingProfile ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProfileFromMentee();
                  setProfileOpen(false);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary transition hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        ) : (
          <dl className="mt-3 space-y-2">
            <ReadBlock label="איזה משרה מחפש/ת?" value={mentee.desired_job} />
            <ReadBlock label="רקע" value={mentee.background} />
            <ReadBlock label="השכלה" value={mentee.education} />
            <ReadBlock label="ניסיון תעסוקתי" value={mentee.work_experience} />
            <ReadBlock label="יעד" value={mentee.profile_goal} />
            <p className="text-xs text-muted-foreground">
              ימולא לאחר הדיווח החודשי הראשון
            </p>
            {goalLabel && (
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  סוג יעד
                </dt>
                <dd className="mt-0.5 text-sm text-primary">{goalLabel}</dd>
              </div>
            )}
          </dl>
        )}
      </section>

      {msg && (
        <p
          className={`text-sm ${msg.includes("שגיא") || msg.toLowerCase().includes("error") ? "text-red-600" : "text-muted-foreground"}`}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
