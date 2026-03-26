"use client";

import { useEffect, useState } from "react";
import { MentorAssignment } from "@/components/MentorAssignment";
import { MentorCard } from "@/components/MentorCard";
import type { Mentor } from "@/types";

type Props = {
  menteeId: string;
  mentor: Mentor | null;
  mentors: Mentor[];
};

export function MentorSidebar({ menteeId, mentor, mentors }: Props) {
  const [editing, setEditing] = useState(!mentor);

  useEffect(() => {
    if (!mentor) setEditing(true);
  }, [mentor]);

  if (!mentor) {
    return (
      <div className="flex w-full flex-col gap-4">
        <MentorAssignment
          menteeId={menteeId}
          currentMentorId={null}
          mentors={mentors}
          onSaved={() => setEditing(false)}
        />
        <div className="rounded-2xl border border-dashed border-stone-200 bg-warm-muted/50 p-4 text-center text-sm text-muted-foreground">
          אין מנטור משויך — השתמשו בשיוך למעלה כשמתאים.
        </div>
      </div>
    );
  }

  if (!editing) {
    return (
      <div className="flex w-full flex-col gap-3">
        <MentorCard mentor={mentor} />
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-primary shadow-sm transition hover:border-primary/25 hover:bg-warm-muted"
        >
          שינוי מנטור
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <MentorAssignment
        menteeId={menteeId}
        currentMentorId={mentor.id}
        mentors={mentors}
        onSaved={() => setEditing(false)}
      />
      <button
        type="button"
        onClick={() => setEditing(false)}
        className="self-start text-sm text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
      >
        ביטול
      </button>
    </div>
  );
}
