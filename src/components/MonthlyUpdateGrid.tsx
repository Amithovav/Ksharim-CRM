"use client";

import { useMemo, useState } from "react";
import { HEBREW_MONTH_NAMES } from "@/lib/constants";
import type { MonthlyUpdate } from "@/types";

type Props = {
  updates: MonthlyUpdate[];
  onEdit?: (u: MonthlyUpdate) => void;
};

export function MonthlyUpdateGrid({ updates, onEdit }: Props) {
  const [view, setView] = useState<"cards" | "table">("cards");

  const sorted = useMemo(
    () => [...updates].sort((a, b) => b.year - a.year || b.month - a.month),
    [updates]
  );

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">אין עדכונים חודשיים עדיין.</p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setView("cards")}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            view === "cards"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-primary hover:bg-stone-200/80"
          }`}
        >
          כרטיסים
        </button>
        <button
          type="button"
          onClick={() => setView("table")}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            view === "table"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-primary hover:bg-stone-200/80"
          }`}
        >
          טבלה
        </button>
      </div>

      {view === "cards" ? (
        <div className="flex flex-wrap justify-start gap-4">
          {sorted.map((u) => (
            <article
              key={u.id}
              className="flex min-w-[260px] max-w-md flex-1 flex-col rounded-3xl border border-stone-200/90 bg-surface p-5 shadow-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-100 pb-3">
                <h4 className="font-semibold text-primary">
                  {HEBREW_MONTH_NAMES[u.month] ?? u.month} {u.year}
                </h4>
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(u)}
                    className="shrink-0 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary shadow-sm transition hover:bg-warm-muted"
                  >
                    עריכה
                  </button>
                )}
              </div>

              <ManagerNotesBlock notes={u.manager_notes} className="mt-4" />

              <dl className="mt-4 space-y-3 text-sm">
                <Field label="יעד" value={u.goal} />
                <Field label="משרה מבוקשת" value={u.job_seeking} />
                <Field label="עבודה החודש" value={u.work_done} />
                <Field label="הצלחות" value={u.successes} />
                <Field label="אתגרים" value={u.challenges} />
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-stone-200/90 shadow-card">
          <table className="w-full min-w-[960px] text-right text-sm">
            <thead className="bg-warm-muted/80 text-primary">
              <tr>
                <th className="w-[100px] p-3 font-semibold">חודש</th>
                <th className="min-w-[140px] p-3 font-semibold">
                  הערות מנהל התכנית
                </th>
                <th className="min-w-[100px] p-3 font-semibold">יעד</th>
                <th className="min-w-[100px] p-3 font-semibold">משרה</th>
                <th className="min-w-[100px] p-3 font-semibold">עבודה</th>
                <th className="min-w-[100px] p-3 font-semibold">הצלחות</th>
                <th className="min-w-[100px] p-3 font-semibold">אתגרים</th>
                <th className="w-[88px] p-3 font-semibold">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((u) => (
                <tr key={u.id} className="border-t border-stone-100 align-top">
                  <td className="whitespace-nowrap p-3 font-medium text-primary">
                    {HEBREW_MONTH_NAMES[u.month]} {u.year}
                  </td>
                  <td className="p-3">
                    <div className="min-h-[3rem] rounded-2xl border-2 border-primary/15 bg-primary/[0.04] px-3 py-2 text-primary/90 whitespace-pre-wrap">
                      {u.manager_notes?.trim()
                        ? u.manager_notes
                        : "— (אין הערות)"}
                    </div>
                  </td>
                  <td className="p-3 text-primary/80 whitespace-pre-wrap">
                    {u.goal ?? "—"}
                  </td>
                  <td className="p-3 text-primary/80 whitespace-pre-wrap">
                    {u.job_seeking ?? "—"}
                  </td>
                  <td className="p-3 text-primary/80 whitespace-pre-wrap">
                    {u.work_done ?? "—"}
                  </td>
                  <td className="p-3 text-primary/80 whitespace-pre-wrap">
                    {u.successes ?? "—"}
                  </td>
                  <td className="p-3 text-primary/80 whitespace-pre-wrap">
                    {u.challenges ?? "—"}
                  </td>
                  <td className="p-3">
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(u)}
                        className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary shadow-sm hover:bg-warm-muted"
                      >
                        עריכה
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ManagerNotesBlock({
  notes,
  className = "",
}: {
  notes: string | null;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-xs font-bold uppercase tracking-wide text-primary/70">
        הערות מנהל התכנית
      </p>
      <div className="mt-2 min-h-[2.5rem] rounded-2xl border-2 border-primary/20 bg-primary/[0.05] px-3 py-2.5 text-sm text-primary whitespace-pre-wrap shadow-inner">
        {notes?.trim() ? notes : "— (אין הערות)"}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="whitespace-pre-wrap text-primary">{value}</dd>
    </div>
  );
}
