import Link from "next/link";
import { NewMenteeForm } from "@/components/NewMenteeForm";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Cohort } from "@/types";

export default async function NewMenteePage() {
  const supabase = createServerSupabaseClient();

  const { data: cohorts } = await supabase
    .from("cohorts")
    .select("*")
    .order("name");

  return (
    <div className="space-y-4">
      <Link
        href="/"
        className="text-sm text-primary/70 hover:text-primary hover:underline"
      >
        ← חזרה לדף הבית
      </Link>
      <NewMenteeForm cohorts={(cohorts ?? []) as Cohort[]} />
    </div>
  );
}
