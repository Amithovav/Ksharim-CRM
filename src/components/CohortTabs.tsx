"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GOAL_LABELS, STATUS_LABELS } from "@/lib/constants";
import type { Cohort, MenteeRow } from "@/types";

function initialGoalLabel(m: MenteeRow): string {
  const job = m.desired_job?.trim();
  const cat =
    m.goal_type && m.goal_type in GOAL_LABELS
      ? GOAL_LABELS[m.goal_type]
      : null;
  if (job && cat) return `${job} · ${cat}`;
  if (job) return job;
  if (cat) return cat;
  return "—";
}

type Props = {
  cohorts: Cohort[];
  mentees: MenteeRow[];
};

export function CohortTabs({ cohorts, mentees }: Props) {
  const [activeId, setActiveId] = useState(cohorts[0]?.id ?? "");

  const rows = useMemo(
    () => mentees.filter((m) => m.cohort_id === activeId),
    [mentees, activeId]
  );

  if (!cohorts.length) {
    return (
      <p className="text-muted-foreground">
        אין מחזורים במערכת. הריצו את ה-SQL בסופאבייס.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {cohorts.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveId(c.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              activeId === c.id
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-primary hover:bg-slate-200/80"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
        <table className="w-full min-w-[640px] text-right text-sm">
          <thead className="bg-muted text-primary">
            <tr>
              <th className="p-3 font-semibold">שם</th>
              <th className="p-3 font-semibold">גיל</th>
              <th className="p-3 font-semibold">עיר</th>
              <th className="p-3 font-semibold">יעד התחלתי</th>
              <th className="p-3 font-semibold">סטטוס</th>
              <th className="p-3 font-semibold">מנטור</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr
                key={m.id}
                className="border-t border-slate-100 transition hover:bg-muted/50"
              >
                <td className="p-3">
                  <Link
                    href={`/mentees/${m.id}`}
                    className="font-medium text-primary underline-offset-2 hover:underline"
                  >
                    {m.name}
                  </Link>
                </td>
                <td className="p-3 text-primary/80">{m.age ?? "—"}</td>
                <td className="p-3 text-primary/80">{m.city ?? "—"}</td>
                <td className="max-w-[220px] p-3 text-primary/80">
                  <span className="line-clamp-2 text-right">
                    {initialGoalLabel(m)}
                  </span>
                </td>
                <td className="p-3 text-primary/80">
                  {m.status && m.status in STATUS_LABELS
                    ? STATUS_LABELS[m.status]
                    : "—"}
                </td>
                <td className="p-3 text-primary/80">{m.mentor_name ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {rows.map((m) => (
          <Link
            key={m.id}
            href={`/mentees/${m.id}`}
            className="block rounded-xl border border-slate-200 bg-surface p-4 shadow-soft transition hover:shadow-card"
          >
            <p className="font-semibold text-primary">{m.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {m.age != null ? `גיל ${m.age}` : ""}
              {m.city ? ` · ${m.city}` : ""}
            </p>
            <p className="mt-2 line-clamp-2 text-xs text-primary/80">
              יעד התחלתי: {initialGoalLabel(m)}
            </p>
          </Link>
        ))}
      </div>

      {rows.length === 0 && (
        <p className="py-8 text-center text-muted-foreground">
          אין מנטיים במחזור זה.
        </p>
      )}
    </div>
  );
}
