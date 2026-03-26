"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase";
import type { Mentor } from "@/types";

type Props = {
  mentor: Mentor;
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
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap text-primary">{v}</dd>
    </div>
  );
}

export function MentorProfileForm({ mentor }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState<
    "details" | "background" | "bio" | "experience" | null
  >(null);

  const [name, setName] = useState(mentor.name);
  const [linkedinUrl, setLinkedinUrl] = useState(mentor.linkedin_url ?? "");
  const [background, setBackground] = useState(mentor.background ?? "");
  const [bio, setBio] = useState(mentor.bio ?? "");
  const [mentorExperience, setMentorExperience] = useState(
    mentor.mentor_experience ?? ""
  );

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setName(mentor.name);
    setLinkedinUrl(mentor.linkedin_url ?? "");
    setBackground(mentor.background ?? "");
    setBio(mentor.bio ?? "");
    setMentorExperience(mentor.mentor_experience ?? "");
  }, [mentor]);

  const inputClass =
    "mt-1 w-full rounded-2xl border border-stone-200/90 bg-white px-3 py-2 text-primary shadow-sm";

  async function save(
    e: React.FormEvent,
    fields: Record<string, string | null>
  ) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentors")
      .update(fields)
      .eq("id", mentor.id);
    setSaving(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setMsg("נשמר בהצלחה.");
    setOpen(null);
    router.refresh();
  }

  function Section({
    id,
    title,
    readChildren,
    editForm,
  }: {
    id: NonNullable<typeof open>;
    title: string;
    readChildren: React.ReactNode;
    editForm: ReactNode;
  }) {
    const isOpen = open === id;
    return (
      <section className="rounded-3xl border border-stone-200/90 bg-surface p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <h2 className="text-base font-semibold text-primary">{title}</h2>
          {!isOpen && (
            <button
              type="button"
              onClick={() => {
                setMsg(null);
                setOpen(id);
              }}
              className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-warm-muted"
            >
              עריכה
            </button>
          )}
        </div>
        <div className="mt-4">{isOpen ? editForm : readChildren}</div>
      </section>
    );
  }

  return (
    <div className="mt-6 space-y-6">
      <Section
        id="details"
        title="פרטים אישיים"
        readChildren={
          <dl className="space-y-3">
            <ReadBlock label="שם" value={mentor.name} />
            {mentor.linkedin_url?.trim() ? (
              <div>
                <dt className="text-sm font-medium text-muted-foreground">
                  לינקדאין
                </dt>
                <dd className="mt-1">
                  <a
                    href={mentor.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline-offset-2 hover:underline"
                  >
                    {mentor.linkedin_url}
                  </a>
                </dd>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">לא צוין קישור לינקדאין.</p>
            )}
          </dl>
        }
        editForm={
          <form
            onSubmit={(e) =>
              save(e, {
                name: name.trim(),
                linkedin_url: linkedinUrl.trim() || null,
              })
            }
            className="space-y-4"
          >
            <label className="block text-sm">
              <span className="text-muted-foreground">שם מלא</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                required
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">קישור לינקדאין</span>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://"
                className={inputClass}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm disabled:opacity-50"
              >
                {saving ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setName(mentor.name);
                  setLinkedinUrl(mentor.linkedin_url ?? "");
                  setOpen(null);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        }
      />

      <Section
        id="background"
        title="רקע מקצועי"
        readChildren={
          mentor.background?.trim() ? (
            <p className="whitespace-pre-wrap text-primary">
              {mentor.background}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">לא הוזן רקע.</p>
          )
        }
        editForm={
          <form
            onSubmit={(e) => save(e, { background: background || null })}
            className="space-y-4"
          >
            <textarea
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              rows={5}
              className={inputClass}
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm disabled:opacity-50"
              >
                {saving ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setBackground(mentor.background ?? "");
                  setOpen(null);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        }
      />

      <Section
        id="bio"
        title="אודות"
        readChildren={
          mentor.bio?.trim() ? (
            <p className="whitespace-pre-wrap text-primary">{mentor.bio}</p>
          ) : (
            <p className="text-sm text-muted-foreground">לא הוזן תיאור.</p>
          )
        }
        editForm={
          <form
            onSubmit={(e) => save(e, { bio: bio || null })}
            className="space-y-4"
          >
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={5}
              className={inputClass}
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm disabled:opacity-50"
              >
                {saving ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setBio(mentor.bio ?? "");
                  setOpen(null);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        }
      />

      <Section
        id="experience"
        title="ניסיון כמנטור"
        readChildren={
          mentor.mentor_experience?.trim() ? (
            <p className="whitespace-pre-wrap text-primary">
              {mentor.mentor_experience}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">לא הוזן ניסיון.</p>
          )
        }
        editForm={
          <form
            onSubmit={(e) =>
              save(e, { mentor_experience: mentorExperience || null })
            }
            className="space-y-4"
          >
            <textarea
              value={mentorExperience}
              onChange={(e) => setMentorExperience(e.target.value)}
              rows={5}
              placeholder="תאר את ניסיונך כמנטור, תחומי התמחות, גישה לליווי..."
              className={inputClass}
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm disabled:opacity-50"
              >
                {saving ? "שומר…" : "שמור"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMentorExperience(mentor.mentor_experience ?? "");
                  setOpen(null);
                  setMsg(null);
                }}
                className="rounded-2xl border border-stone-200 px-6 py-2.5 text-sm font-medium text-primary hover:bg-warm-muted"
              >
                ביטול
              </button>
            </div>
          </form>
        }
      />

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
