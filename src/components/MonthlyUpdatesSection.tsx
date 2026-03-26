"use client";

import { useState } from "react";
import { MonthlyUpdateForm } from "@/components/MonthlyUpdateForm";
import { MonthlyUpdateGrid } from "@/components/MonthlyUpdateGrid";
import type { MonthlyUpdate } from "@/types";

type Props = {
  menteeId: string;
  updates: MonthlyUpdate[];
};

export function MonthlyUpdatesSection({ menteeId, updates }: Props) {
  const [editing, setEditing] = useState<MonthlyUpdate | null>(null);

  return (
    <>
      <MonthlyUpdateForm
        menteeId={menteeId}
        editingUpdate={editing}
        onCancelEdit={() => setEditing(null)}
      />
      <MonthlyUpdateGrid updates={updates} onEdit={setEditing} />
    </>
  );
}
