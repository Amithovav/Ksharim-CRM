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
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-[#6b7280]">
        <Link href="/" className="hover:text-primary hover:underline">
          דף הבית
        </Link>
        <span className="text-[#d1d5db]">/</span>
        <span className="font-medium text-primary">{mentee.name}</span>
      </div>

      {/* Hero grid — RTL: grid-cols-[2fr_1fr] → col1(2fr)=RIGHT(mentee), col2(1fr)=LEFT(mentor) */}
      <div className="grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-[2fr_1fr]">
        {/* RIGHT card: mentee photo + info */}
        <section className="flex h-full min-h-0 min-w-0 flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-soft">
          <PhotoUpload
            entity="mentee"
            entityId={mentee.id}
            column="photo_url"
            currentUrl={mentee.photo_url}
            label="העלאת תמונה"
            variant="profileHero"
          >
            <h1 className="text-[28px] font-bold leading-tight text-[#1e3a5f]">
              {mentee.name}
            </h1>
            <p className="text-base text-[#6b7280]">
              {mentee.age != null ? `גיל ${mentee.age}` : ""}
              {mentee.city
                ? `${mentee.age != null ? " · " : ""}${mentee.city}`
                : ""}
              {mentee.age == null && !mentee.city?.trim() ? "—" : ""}
            </p>
            {mentee.desired_job?.trim() && (
              <p className="mt-2 rounded-xl border border-[#e5e7eb] bg-[#f5f3ef] px-3 py-2 text-sm text-primary/90">
                <span className="font-medium text-primary">מחפש/ת: </span>
                {mentee.desired_job}
              </p>
            )}
          </PhotoUpload>
        </section>

        {/* LEFT card: mentor + actions */}
        <aside className="flex h-full min-h-0 min-w-0 flex-col rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-soft">
          <h2 className="mb-3 text-right text-lg font-bold text-[#1e3a5f]">
            מנטור ופעולות
          </h2>
          <hr className="mb-4 border-[#e5e7eb]" />
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-4">
            <div className="flex min-h-0 flex-1 flex-col">
              <MentorSidebar
                menteeId={mentee.id}
                mentor={mentor}
                mentors={mentors}
              />
            </div>
            <div className="border-t border-[#e5e7eb] pt-4">
              <DeleteMenteeButton
                menteeId={mentee.id}
                menteeName={mentee.name}
              />
            </div>
          </div>
        </aside>
      </div>

      {/* Status bar card */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-soft">
        <h2 className="mb-1 text-xl font-bold text-[#1e3a5f]">
          התקדמות בתכנית
        </h2>
        <p className="mb-4 text-sm text-[#6b7280]">
          עדכנו את השלב הנוכחי — פס ההתקדמות יתעדכן אוטומטית.
        </p>
        <MenteeStatusControl menteeId={mentee.id} current={mentee.status} />
        <StatusBar current={mentee.status} />
      </div>

      <MenteeProfileForm mentee={mentee} />

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e3a5f]">עדכונים חודשיים</h2>
        <MonthlyUpdatesSection menteeId={mentee.id} updates={updates} />
      </section>
    </div>
  );
}
