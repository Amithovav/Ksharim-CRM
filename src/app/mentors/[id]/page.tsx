import Link from "next/link";
import { notFound } from "next/navigation";
import { MenteeCard } from "@/components/MenteeCard";
import { PhotoUpload } from "@/components/PhotoUpload";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Mentee, MenteeRow, Mentor } from "@/types";

type PageProps = { params: { id: string } };

export default async function MentorPage({ params }: PageProps) {
  const { id } = params;
  const supabase = createServerSupabaseClient();

  const { data: mentorRow, error } = await supabase
    .from("mentors")
    .select("*")
    .eq("id", id)
    .single();

  if (error?.code === "PGRST116" || (!error && !mentorRow)) notFound();
  if (error) throw new Error(error.message);

  const mentor = mentorRow as Mentor;

  const { data: menteesData } = await supabase
    .from("mentees")
    .select("*")
    .eq("mentor_id", id);

  const menteesList = (menteesData ?? []) as Mentee[];
  const menteeRows: MenteeRow[] = menteesList.map((m) => ({
    ...m,
    mentor_name: mentor.name,
  }));

  return (
    <div className="space-y-8">
      <Link href="/" className="text-sm text-muted-foreground hover:text-primary hover:underline">
        דף הבית
      </Link>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <PhotoUpload
          entity="mentor"
          entityId={mentor.id}
          column="photo_url"
          currentUrl={mentor.photo_url}
          label="העלאת תמונה"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            {mentor.name}
          </h1>
          {mentor.linkedin_url && (
            <a
              href={mentor.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              פרופיל בלינקדאין
            </a>
          )}
          {mentor.background && (
            <section className="mt-6">
              <h2 className="text-sm font-semibold text-muted-foreground">רקע</h2>
              <p className="mt-1 whitespace-pre-wrap text-primary">
                {mentor.background}
              </p>
            </section>
          )}
          {mentor.bio && (
            <section className="mt-6">
              <h2 className="text-sm font-semibold text-muted-foreground">אודות</h2>
              <p className="mt-1 whitespace-pre-wrap text-primary">{mentor.bio}</p>
            </section>
          )}
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold text-primary">מנטיים נוכחיים</h2>
        {menteeRows.length === 0 ? (
          <p className="text-muted-foreground">אין מנטיים משויכים למנטור זה.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {menteeRows.map((m) => (
              <MenteeCard key={m.id} mentee={m} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
