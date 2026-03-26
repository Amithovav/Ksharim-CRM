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
      <section className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-surface shadow-card">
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
            className="absolute inset-0 bg-gradient-to-b from-primary/45 via-primary/15 to-[#f7f2eb]"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-l from-[#f7f2eb]/92 via-[#f7f2eb]/45 to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7f2eb] to-transparent"
            aria-hidden
          />
          <div className="relative flex min-h-[280px] flex-col justify-end p-6 md:min-h-[340px] md:p-10">
            <div className="max-w-2xl text-right">
              <div className="mb-5 w-full rounded-3xl border border-stone-200/70 bg-[#fffdf9]/95 px-5 py-5 shadow-card backdrop-blur-sm md:px-7 md:py-6">
                <h1 className="text-balance text-3xl font-bold leading-tight text-primary md:text-4xl">
                  תכנית המנטורינג &quot;קשרים&quot; לנכי צה״ל
                </h1>
                <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-primary/80 md:text-base">
                  כאן נארגן את הליווי — בקצב אנושי, עם מקום לשיחה ולצמיחה.
                </p>
              </div>
              <Link
                href="/mentees/new"
                className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-card transition hover:bg-accent/90"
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

      <section className="rounded-3xl border border-stone-200/90 bg-surface p-5 shadow-card md:p-6">
        <h2 className="mb-6 text-center text-lg font-semibold text-primary md:text-xl">
          מנטיים לפי מחזור
        </h2>
        <CohortTabs cohorts={cohorts} mentees={mentees} />
      </section>
    </div>
  );
}
