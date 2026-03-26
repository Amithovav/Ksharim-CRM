import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteMenteeButton } from "@/components/DeleteMenteeButton";
import { MentorSidebar } from "@/components/MentorSidebar";
import { MenteeProfileForm } from "@/components/MenteeProfileForm";
import { MenteeStatusControl } from "@/components/MenteeStatusControl";
import { MonthlyUpdatesSection } from "@/components/MonthlyUpdatesSection";
import { PhotoUpload } from "@/components/PhotoUpload";
import { StatusBar } from "@/components/StatusBar";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Mentee, Mentor, MonthlyUpdate } from "@/types";

type PageProps = { params: { id: string } };

export default async function MenteePage({ params }: PageProps) {
  const { id } = params;
  const supabase = createServerSupabaseClient();

  const { data: menteeRow, error: mErr } = await supabase
    .from("mentees")
    .select("*")
    .eq("id", id)
    .single();

  if (mErr?.code === "PGRST116" || (!mErr && !menteeRow)) notFound();
  if (mErr) throw new Error(mErr.message);

  const mentee = menteeRow as Mentee;

  const { data: mentorsData } = await supabase
    .from("mentors")
    .select("*")
    .order("name");

  const mentors = (mentorsData ?? []) as Mentor[];

  const mentor: Mentor | null =
    mentee.mentor_id
      ? (mentors.find((m) => m.id === mentee.mentor_id) ?? null)
      : null;

  const { data: updatesData } = await supabase
    .from("monthly_updates")
    .select("*")
    .eq("mentee_id", id)
    .order("year", { ascending: false })
    .order("month", { ascending: false });

  const updates = (updatesData ?? []) as MonthlyUpdate[];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary hover:underline">
          דף הבית
        </Link>
        <span className="text-stone-300">/</span>
        <span className="text-primary">{mentee.name}</span>
      </div>

      {/* שורה עליונה: שני עמודות באותו גובה; התקדמות מלאה מתחת */}
      <div className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-10">
          <section className="flex min-h-[240px] flex-col rounded-3xl border border-stone-200/90 bg-surface p-6 shadow-card md:min-h-[280px]">
            <div className="flex flex-1 flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:gap-8">
              <PhotoUpload
                entity="mentee"
                entityId={mentee.id}
                column="photo_url"
                currentUrl={mentee.photo_url}
                label="העלאת תמונה"
                variant="profileHero"
              />
              <div className="flex min-w-0 flex-1 flex-col justify-center text-center sm:text-right">
                <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                  {mentee.name}
                </h1>
                <p className="mt-2 text-base text-primary/80">
                  {mentee.age != null ? `גיל ${mentee.age}` : ""}
                  {mentee.city
                    ? `${mentee.age != null ? " · " : ""}${mentee.city}`
                    : ""}
                  {mentee.age == null && !mentee.city?.trim() ? "—" : ""}
                </p>
                {mentee.desired_job?.trim() && (
                  <p className="mt-4 rounded-2xl border border-stone-100 bg-warm-muted/60 px-4 py-3 text-right text-sm text-primary/90 shadow-inner">
                    <span className="font-medium text-primary">מחפש/ת: </span>
                    {mentee.desired_job}
                  </p>
                )}
              </div>
            </div>
          </section>

          <aside className="flex min-h-[240px] flex-col rounded-3xl border border-stone-200/90 bg-surface p-6 shadow-card md:min-h-0">
            <h2 className="mb-5 text-center text-sm font-semibold uppercase tracking-wide text-primary/80">
              מנטור ופעולות
            </h2>
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-5">
              <div className="flex flex-1 flex-col justify-center">
                <MentorSidebar
                  menteeId={mentee.id}
                  mentor={mentor}
                  mentors={mentors}
                />
              </div>
              <div className="border-t border-stone-100 pt-5">
                <DeleteMenteeButton
                  menteeId={mentee.id}
                  menteeName={mentee.name}
                />
              </div>
            </div>
          </aside>
        </div>

        <div className="rounded-3xl border border-stone-200/90 bg-surface p-5 shadow-card">
          <h2 className="mb-1 text-sm font-semibold text-primary">
            התקדמות בתכנית
          </h2>
          <p className="mb-4 text-xs text-muted-foreground">
            עדכנו את השלב הנוכחי — פס ההתקדמות יתעדכן אוטומטית.
          </p>
          <MenteeStatusControl menteeId={mentee.id} current={mentee.status} />
          <StatusBar current={mentee.status} />
        </div>
      </div>

      <MenteeProfileForm mentee={mentee} />

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-primary md:text-2xl">
          עדכונים חודשיים
        </h2>
        <MonthlyUpdatesSection menteeId={mentee.id} updates={updates} />
      </section>
    </div>
  );
}
