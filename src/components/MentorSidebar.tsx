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
      <div className="space-y-4">
        <MentorAssignment
          menteeId={menteeId}
          currentMentorId={null}
          mentors={mentors}
          onSaved={() => setEditing(false)}
        />
        <div className="rounded-xl border border-dashed border-slate-200 bg-muted/30 p-4 text-center text-sm text-muted-foreground">
          אין מנטור משויך — השתמשו בשיוך למעלה כשמתאים.
        </div>
      </div>
    );
  }

  if (!editing) {
    return (
      <div className="flex flex-row items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <MentorCard mentor={mentor} />
        </div>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-primary shadow-sm transition hover:border-primary/30 hover:bg-muted"
        >
          שינוי מנטור
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <MentorAssignment
        menteeId={menteeId}
        currentMentorId={mentor.id}
        mentors={mentors}
        onSaved={() => setEditing(false)}
      />
      <button
        type="button"
        onClick={() => setEditing(false)}
        className="text-sm text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
      >
        ביטול
      </button>
    </div>
  );
}
