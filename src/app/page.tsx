import Image from "next/image";
import Link from "next/link";
import { CohortTabs } from "@/components/CohortTabs";
import { SupabaseSetupHint } from "@/components/SupabaseSetupHint";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Cohort, Mentee, MenteeRow } from "@/types";

export default async function HomePage() {
  const supabase = createServerSupabaseClient();

  const { data: cohortsData, error: cohortsErr } = await supabase
    .from("cohorts")
    .select("*")
    .order("name", { ascending: true });

  const { data: menteesData, error: menteesErr } = await supabase
    .from("mentees")
    .select("*");

  const { data: mentorsData, error: mentorsErr } = await supabase
    .from("mentors")
    .select("id, name");

  const cohorts = (cohortsData ?? []) as Cohort[];
  const mentorNameById = new Map(
    (mentorsData ?? []).map((m: { id: string; name: string }) => [
      m.id,
      m.name,
    ])
  );

  const mentees: MenteeRow[] = (menteesData ?? []).map((m: Mentee) => ({
    ...m,
    mentor_name: m.mentor_id
      ? mentorNameById.get(m.mentor_id) ?? null
      : null,
  }));

  const error =
    cohortsErr?.message ?? menteesErr?.message ?? mentorsErr?.message;

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-card">
        <div className="relative min-h-[280px] md:min-h-[340px]">
          <Image
            src="/brand/hero-cover.png"
            alt=""
            fill
            priority
            className="object-cover object-[center_28%]"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-primary/45 via-primary/15 to-[#fafaf9]"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-l from-[#fafaf9]/90 via-[#fafaf9]/40 to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fafaf9] to-transparent"
            aria-hidden
          />
          <div className="relative flex min-h-[280px] flex-col justify-end p-6 md:min-h-[340px] md:p-10">
            <div className="max-w-2xl text-right">
              <div className="mb-4 flex flex-col items-end gap-4 sm:flex-row sm:items-center">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl shadow-md ring-2 ring-primary/20">
                  <Image
                    src="/brand/logo-icon.png"
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </span>
                <div className="w-full rounded-2xl border border-slate-200/80 bg-[#fafaf9]/95 px-5 py-4 shadow-lg backdrop-blur-sm md:px-6 md:py-5">
                  <h1 className="text-balance text-3xl font-bold leading-tight text-primary md:text-4xl">
                    תכנית המנטורינג לנכי צה״ל
                  </h1>
                  <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-primary/80 md:text-base">
                    כאן נארגן את הליווי — בקצב אנושי, עם מקום לשיחה ולצמיחה.
                  </p>
                </div>
              </div>
              <Link
                href="/mentees/new"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-md transition hover:bg-accent/90"
              >
                הוספת מנטי חדש
              </Link>
            </div>
          </div>
        </div>
      </section>

      {error &&
        (process.env.NODE_ENV === "development" ? (
          <SupabaseSetupHint errorMessage={error} />
        ) : (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            שגיאת טעינה. נסו לרענן את הדף.
          </p>
        ))}

      <section className="rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-soft md:p-6">
        <h2 className="mb-6 text-center text-lg font-semibold text-primary md:text-xl">
          מנטיים לפי מחזור
        </h2>
        <CohortTabs cohorts={cohorts} mentees={mentees} />
      </section>
    </div>
  );
}
