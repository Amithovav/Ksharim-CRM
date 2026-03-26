"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { STATUS_LABELS, STATUS_ORDER } from "@/lib/constants";
import { createClient } from "@/lib/supabase";
import type { MenteeStatus } from "@/types";

type Props = {
  menteeId: string;
  current: MenteeStatus | null | undefined;
};

export function MenteeStatusControl({ menteeId, current }: Props) {
  const router = useRouter();
  const [value, setValue] = useState<MenteeStatus>(
    (current as MenteeStatus) ?? "phone_screen"
  );
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (current) setValue(current as MenteeStatus);
  }, [current]);

  async function onSelect(next: MenteeStatus) {
    setValue(next);
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("mentees")
      .update({ status: next })
      .eq("id", menteeId);
    setBusy(false);
    if (!error) router.refresh();
  }

  return (
    <label className="mb-4 block text-sm">
      <span className="mb-1.5 block font-medium text-primary">
        עדכון שלב בתכנית
      </span>
      <select
        value={value}
        disabled={busy}
        onChange={(e) => onSelect(e.target.value as MenteeStatus)}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-primary shadow-sm focus:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/15"
      >
        {STATUS_ORDER.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      {busy && (
        <span className="mt-1 block text-xs text-muted-foreground">שומר…</span>
      )}
    </label>
  );
}
