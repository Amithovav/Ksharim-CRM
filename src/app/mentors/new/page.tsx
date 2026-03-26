import Link from "next/link";
import { NewMentorForm } from "@/components/NewMentorForm";

export default function NewMentorPage() {
  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-primary/70 hover:text-brand-muted hover:underline">
        ← חזרה לדף הבית
      </Link>
      <NewMentorForm />
    </div>
  );
}
