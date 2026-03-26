import Image from "next/image";
import Link from "next/link";
import type { Mentor } from "@/types";

type Props = {
  mentor: Mentor;
};

export function MentorCard({ mentor }: Props) {
  return (
    <Link
      href={`/mentors/${mentor.id}`}
      className="flex items-center gap-3 rounded-2xl border border-stone-200/90 bg-surface p-4 shadow-card transition hover:border-accent/50"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-muted">
        {mentor.photo_url ? (
          <Image
            src={mentor.photo_url}
            alt={mentor.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-lg font-bold text-primary/35">
            {mentor.name.slice(0, 1)}
          </span>
        )}
      </div>
      <div className="min-w-0 text-right">
        <p className="text-xs font-medium text-muted-foreground">המנטור/ית</p>
        <p className="truncate font-semibold text-primary">{mentor.name}</p>
        <p className="text-xs text-accent">מעבר לפרופיל</p>
      </div>
    </Link>
  );
}
