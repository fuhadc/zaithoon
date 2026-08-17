"use client";

import { useId, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Label } from "@/components/ui/form-fields";
import { cn } from "@/lib/utils";

type ImageUploadFieldProps = {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  required?: boolean;
  className?: string;
};

export function ImageUploadField({
  label = "Image",
  value,
  onChange,
  folder = "uploads",
  required = false,
  className,
}: ImageUploadFieldProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function pickFile() {
    inputRef.current?.click();
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    const data = new FormData();
    data.set("file", file);
    data.set("folder", folder);
    data.set("alt", file.name);

    startTransition(async () => {
      setError("");
      const res = await fetch("/api/v1/media", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) {
        setError(json.message ?? "Upload failed");
        return;
      }
      onChange(String(json.data.url));
    });
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={inputId}>{label}</Label>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={onFileChange}
        disabled={pending}
      />

      {value ? (
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1a1410]">
          <div className="relative aspect-[4/3] bg-black/30">
            <Image
              src={value}
              alt="Selected upload"
              fill
              unoptimized
              className="object-cover"
            />
            {pending && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <Loader2 className="size-6 animate-spin text-[#c4a574]" />
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 p-3">
            <button
              type="button"
              onClick={pickFile}
              disabled={pending}
              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#f3eee6] transition hover:border-[#c4a574]/50 hover:text-[#c4a574] disabled:opacity-50"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              disabled={pending}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-red-300 transition hover:bg-white/5 disabled:opacity-50"
            >
              <Trash2 size={12} />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={pickFile}
          disabled={pending}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 bg-[#1a1410] px-4 py-10 text-center transition hover:border-[#c4a574]/45 hover:bg-[#1a1410]/80 disabled:opacity-50",
            required && "aria-[invalid=true]:border-red-400/50"
          )}
        >
          {pending ? (
            <Loader2 className="size-6 animate-spin text-[#c4a574]" />
          ) : (
            <ImagePlus className="size-6 text-[#c4a574]" />
          )}
          <span className="text-sm text-[#f3eee6]">
            {pending ? "Uploading…" : "Upload image"}
          </span>
          <span className="text-xs text-white/40">JPG, PNG, WebP</span>
        </button>
      )}

      {/* Keeps HTML form required validation when empty */}
      <input
        tabIndex={-1}
        aria-hidden
        className="sr-only"
        value={value}
        onChange={() => {}}
        required={required}
      />

      {error && <p className="text-xs text-red-300">{error}</p>}
    </div>
  );
}
