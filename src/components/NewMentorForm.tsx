"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

export function NewMentorForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [background, setBackground] = useState("");
  const [mentorExperience, setMentorExperience] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      .from("mentors")
      .insert({
        name: name.trim(),
        bio: bio || null,
        background: background || null,
        mentor_experience: mentorExperience || null,
        linkedin_url: linkedinUrl || null,
      })
      .select("id")
      .single();
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    router.push(`/mentors/${data.id}`);
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-200/90 bg-surface p-6 shadow-soft"
    >
      <h1 className="text-2xl font-bold text-primary md:text-3xl">
        הוספת מנטור
      </h1>

      <label className="block text-sm">
        <span className="text-muted-foreground">שם מלא *</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
          required
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">רקע מקצועי</span>
        <textarea
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">אודות (ביו)</span>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">ניסיון כמנטור</span>
        <textarea
          value={mentorExperience}
          onChange={(e) => setMentorExperience(e.target.value)}
          rows={4}
          placeholder="תאר את ניסיונך כמנטור, תחומי התמחות, גישה לליווי..."
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="text-muted-foreground">קישור לינקדאין</span>
        <input
          type="url"
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          placeholder="https://"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-primary shadow-sm"
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? "שומר…" : "שמור מנטור"}
      </button>
    </form>
  );
}
