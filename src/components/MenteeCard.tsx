import Link from "next/link";
import { GOAL_LABELS, STATUS_LABELS } from "@/lib/constants";
import type { MenteeRow } from "@/types";

type Props = {
  mentee: MenteeRow;
};

export function MenteeCard({ mentee }: Props) {
  const goal =
    mentee.goal_type && mentee.goal_type in GOAL_LABELS
      ? GOAL_LABELS[mentee.goal_type]
      : "—";
  const status =
    mentee.status && mentee.status in STATUS_LABELS
      ? STATUS_LABELS[mentee.status]
      : "—";

  return (
    <Link
      href={`/mentees/${mentee.id}`}
      className="block rounded-3xl border border-stone-200/90 bg-surface p-4 shadow-card transition hover:border-accent/45 hover:shadow-lg"
    >
      <p className="text-lg font-semibold text-primary">{mentee.name}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-sm text-primary/80">
        <div>
          <dt className="text-muted-foreground">גיל</dt>
          <dd>{mentee.age ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">עיר</dt>
          <dd>{mentee.city ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">יעד</dt>
          <dd>{goal}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">סטטוס</dt>
          <dd className="line-clamp-2">{status}</dd>
        </div>
      </dl>
      {mentee.mentor_name && (
        <p className="mt-2 text-sm text-primary/70">מנטור: {mentee.mentor_name}</p>
      )}
    </Link>
  );
}
