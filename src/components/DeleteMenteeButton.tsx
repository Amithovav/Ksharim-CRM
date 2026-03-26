"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

type Props = {
  menteeId: string;
  menteeName: string;
  className?: string;
};

export function DeleteMenteeButton({
  menteeId,
  menteeName,
  className = "",
}: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    const ok = window.confirm(
      `למחוק את "${menteeName}" מהמערכת?\n\nיימחקו גם כל העדכונים החודשיים של המנטי. הפעולה בלתי הפיכה.`
    );
    if (!ok) return;

    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.from("mentees").delete().eq("id", menteeId);
    setBusy(false);

    if (error) {
      window.alert(`לא ניתן למחוק: ${error.message}`);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={busy}
      className={`w-full rounded-2xl border border-red-200/90 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900 shadow-sm transition hover:bg-red-100 disabled:opacity-50 sm:w-auto ${className}`}
    >
      {busy ? "מוחק…" : "מחיקת מנטי"}
    </button>
  );
}
