import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteMenteeButton } from "@/components/DeleteMenteeButton";
import { MentorSidebar } from "@/components/MentorSidebar";
import { MenteeProfileForm } from "@/components/MenteeProfileForm";
import { MenteeStatusControl } from "@/components/MenteeStatusControl";
import { MonthlyUpdateForm } from "@/components/MonthlyUpdateForm";
import { MonthlyUpdateGrid } from "@/components/MonthlyUpdateGrid";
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary hover:underline">
            דף הבית
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-primary">{mentee.name}</span>
        </div>
        <DeleteMenteeButton menteeId={mentee.id} menteeName={mentee.name} />
      </div>

      {/* RTL: עמודה ראשונה = ימין = מנטי; שנייה = שמאל = מנטור */}
      <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-start md:gap-10">
        <div className="space-y-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <PhotoUpload
              entity="mentee"
              entityId={mentee.id}
              column="photo_url"
              currentUrl={mentee.photo_url}
              label="העלאת תמונה"
            />
            <div className="min-w-0 flex-1 text-right">
              <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                {mentee.name}
              </h1>
              <p className="mt-1 text-primary/80">
                {mentee.age != null ? `גיל ${mentee.age}` : ""}
                {mentee.city ? ` · ${mentee.city}` : ""}
              </p>
              {mentee.desired_job?.trim() && (
                <p className="mt-3 rounded-lg border border-slate-100 bg-muted/50 px-3 py-2 text-sm text-primary/90">
                  <span className="font-medium text-primary">מחפש/ת: </span>
                  {mentee.desired_job}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-surface p-5 shadow-soft">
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

        <div>
          <MentorSidebar
            menteeId={mentee.id}
            mentor={mentor}
            mentors={mentors}
          />
        </div>
      </div>

      <MenteeProfileForm mentee={mentee} />

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-primary md:text-2xl">
          עדכונים חודשיים
        </h2>
        <MonthlyUpdateForm menteeId={mentee.id} />
        <MonthlyUpdateGrid updates={updates} />
      </section>
    </div>
  );
}
