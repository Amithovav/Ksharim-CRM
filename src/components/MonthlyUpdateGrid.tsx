"use client";

import { useMemo, useState } from "react";
import type { MonthlyUpdate } from "@/types";

const MONTH_NAMES = [
  "",
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר",
];

type Props = {
  updates: MonthlyUpdate[];
};

export function MonthlyUpdateGrid({ updates }: Props) {
  const [view, setView] = useState<"cards" | "table">("cards");

  const sorted = useMemo(
    () =>
      [...updates].sort(
        (a, b) => b.year - a.year || b.month - a.month
      ),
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
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            view === "cards"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-primary hover:bg-slate-200/80"
          }`}
        >
          כרטיסים
        </button>
        <button
          type="button"
          onClick={() => setView("table")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            view === "table"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-primary hover:bg-slate-200/80"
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
              className="min-w-[240px] max-w-sm flex-1 rounded-xl border border-slate-200 bg-surface p-4 shadow-soft"
            >
              <h4 className="border-b border-accent/25 pb-2 font-semibold text-primary">
                {MONTH_NAMES[u.month] ?? u.month} {u.year}
              </h4>
              <dl className="mt-3 space-y-2 text-sm">
                <Field label="יעד" value={u.goal} />
                <Field label="משרה מבוקשת" value={u.job_seeking} />
                <Field label="עבודה החודש" value={u.work_done} />
                <Field label="הצלחות" value={u.successes} />
                <Field label="אתגרים" value={u.challenges} />
                <Field label="הערות מנהל" value={u.manager_notes} />
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[720px] text-right text-sm">
            <thead className="bg-muted text-primary">
              <tr>
                <th className="p-2 font-semibold">חודש</th>
                <th className="p-2 font-semibold">יעד</th>
                <th className="p-2 font-semibold">משרה</th>
                <th className="p-2 font-semibold">עבודה</th>
                <th className="p-2 font-semibold">הצלחות</th>
                <th className="p-2 font-semibold">אתגרים</th>
                <th className="p-2 font-semibold">מנהל</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="whitespace-nowrap p-2 font-medium text-primary">
                    {MONTH_NAMES[u.month]} {u.year}
                  </td>
                  <td className="p-2 text-primary/80">{u.goal ?? "—"}</td>
                  <td className="p-2 text-primary/80">{u.job_seeking ?? "—"}</td>
                  <td className="p-2 text-primary/80">{u.work_done ?? "—"}</td>
                  <td className="p-2 text-primary/80">{u.successes ?? "—"}</td>
                  <td className="p-2 text-primary/80">{u.challenges ?? "—"}</td>
                  <td className="p-2 text-primary/80">{u.manager_notes ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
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
