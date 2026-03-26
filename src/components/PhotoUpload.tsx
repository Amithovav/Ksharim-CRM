"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { createClient } from "@/lib/supabase";

const BUCKET = "photos";

type Props = {
  entity: "mentee" | "mentor";
  entityId: string;
  column: "photo_url";
  currentUrl: string | null;
  label?: string;
  /** Larger avatar + row alignment for mentee profile hero */
  variant?: "default" | "profileHero";
  /** When set with profileHero: rendered after the photo, before the upload button */
  children?: ReactNode;
};

export function PhotoUpload({
  entity,
  entityId,
  column,
  currentUrl,
  label = "העלאת תמונה",
  variant = "default",
  children,
}: Props) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("הקובץ גדול מדי — מקסימום 5MB");
      return;
    }

    setError(null);
    setUploading(true);
    const supabase = createClient();
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${entity}s/${entityId}/${Date.now()}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { upsert: true, contentType: file.type });

    if (upErr) {
      setError(upErr.message);
      setUploading(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET).getPublicUrl(path);

    const table = entity === "mentee" ? "mentees" : "mentors";
    const { error: dbErr } = await supabase
      .from(table)
      .update({ [column]: publicUrl })
      .eq("id", entityId);

    if (dbErr) {
      setError(dbErr.message);
      setUploading(false);
      return;
    }

    setUploading(false);
    router.refresh();
  }

  const isHero = variant === "profileHero";
  const avatarPx = isHero ? 120 : 112;

  const avatar = (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border-2 border-stone-200 bg-muted ${
        isHero ? "h-[120px] w-[120px]" : "h-28 w-28"
      }`}
    >
      {currentUrl ? (
        <Image
          src={currentUrl}
          alt=""
          fill
          className="object-cover"
          sizes={`${avatarPx}px`}
        />
      ) : (
        <span
          className={`flex h-full w-full items-center justify-center text-primary/25 ${isHero ? "text-4xl" : "text-2xl"}`}
        >
          ?
        </span>
      )}
    </div>
  );

  const uploadLabel = (
    <label
      className={`inline-flex cursor-pointer justify-center border border-stone-200/90 bg-surface px-4 py-2 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-warm-muted ${
        isHero ? "rounded-xl" : "rounded-lg"
      }`}
    >
      {uploading ? "מעלה…" : label}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        disabled={uploading}
        onChange={onFile}
      />
    </label>
  );

  if (isHero && children != null) {
    return (
      <div className="flex w-full min-w-0 shrink-0 flex-col items-stretch gap-4 text-right">
        <div className="flex justify-end">{avatar}</div>
        <div className="flex min-w-0 flex-col gap-1">{children}</div>
        <div className="flex justify-end pt-1">{uploadLabel}</div>
        {error && (
          <p className="text-end text-xs text-red-600">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        isHero
          ? "flex shrink-0 flex-col items-center gap-2 sm:items-start"
          : "flex flex-col items-center gap-2"
      }
    >
      {avatar}
      {uploadLabel}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
