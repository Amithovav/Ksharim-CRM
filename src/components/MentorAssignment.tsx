"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import type { Mentor } from "@/types";

type Props = {
  menteeId: string;
  currentMentorId: string | null;
  mentors: Mentor[];
  onSaved?: () => void;
};

export function MentorAssignment({
  menteeId,
  currentMentorId,
  mentors,
  onSaved,
}: Props) {
  const router = useRouter();
  const [mentorId, setMentorId] = useState(currentMentorId ?? "");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setMentorId(currentMentorId ?? "");
  }, [currentMentorId]);

  async function onSave() {
    setMsg(null);
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentees")
      .update({ mentor_id: mentorId || null })
      .eq("id", menteeId);
    setSaving(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    onSaved?.();
    router.refresh();
  }

  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-muted/40 p-4">
      <h3 className="text-sm font-semibold text-primary">שיוך מנטור</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        בחרו מנטור ולחצו לעדכון. אפשר להשאיר ריק אם עדיין אין שיוך.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
        <label className="min-w-0 flex-1 text-sm">
          <select
            value={mentorId}
            onChange={(e) => setMentorId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-primary shadow-sm"
          >
            <option value="">ללא מנטור</option>
            {mentors.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90 disabled:opacity-50"
        >
          {saving ? "שומר…" : "עדכן שיוך"}
        </button>
      </div>
      {msg && <p className="mt-2 text-xs text-red-600">{msg}</p>}
    </div>
  );
}
