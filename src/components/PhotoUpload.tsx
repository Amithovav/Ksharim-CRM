"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

const BUCKET = "photos";

type Props = {
  entity: "mentee" | "mentor";
  entityId: string;
  column: "photo_url";
  currentUrl: string | null;
  label?: string;
};

export function PhotoUpload({
  entity,
  entityId,
  column,
  currentUrl,
  label = "העלאת תמונה",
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

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-slate-200 bg-muted">
        {currentUrl ? (
          <Image
            src={currentUrl}
            alt=""
            fill
            className="object-cover"
            sizes="112px"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-2xl text-primary/25">
            ?
          </span>
        )}
      </div>
      <label className="cursor-pointer rounded-lg border border-slate-200 bg-surface px-3 py-1.5 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-muted">
        {uploading ? "מעלה…" : label}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          disabled={uploading}
          onChange={onFile}
        />
      </label>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
