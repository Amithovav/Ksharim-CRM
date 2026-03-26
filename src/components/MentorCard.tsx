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
      className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-[#f5f3ef] p-3 transition hover:border-[#c9a84c]/50 hover:bg-[#c9a84c]/5"
    >
      {/* In RTL: first element = right side */}
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
        {mentor.photo_url ? (
          <Image
            src={mentor.photo_url}
            alt={mentor.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-sm font-bold text-primary/35">
            {mentor.name.slice(0, 1)}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1 text-right">
        <p className="truncate font-semibold text-[#1e3a5f]">{mentor.name}</p>
        <p className="text-xs text-[#c9a84c]">עבר לפרופיל ←</p>
      </div>
    </Link>
  );
}
