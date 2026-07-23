"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";

type MediaItem = {
  _id: string;
  url: string;
  filename: string;
  folder: string;
  size: number;
  mimeType: string;
};

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [folder, setFolder] = useState("uploads");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/media?limit=50");
      const json = await res.json();
      if (json.success) setItems(json.data.items);
      else setMessage(json.message ?? "Failed to load media");
    });
  }

  useEffect(() => {
    load();
  }, []);

  function onUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("folder", folder);
    startTransition(async () => {
      setMessage("");
      const res = await fetch("/api/v1/media", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) {
        setMessage(json.message ?? "Upload failed");
        return;
      }
      form.reset();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/media?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-3xl">Media Library</h1>
      <p className="mt-2 text-white/50">
        Files are stored in MinIO object storage.
      </p>

      <form
        onSubmit={onUpload}
        className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#221a14] p-5 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <Label className="text-white/50">Folder</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Label className="text-white/50">File</Label>
          <Input
            type="file"
            name="file"
            accept="image/*,video/*,application/pdf"
            className="border-white/10 bg-[#1a1410] text-white file:mr-3 file:rounded-full file:border-0 file:bg-[#c4a574] file:px-3 file:py-1 file:text-xs file:text-[#2a1f18]"
            required
          />
        </div>
        <Button type="submit" variant="gold" disabled={pending}>
          {pending ? "Uploading…" : "Upload"}
        </Button>
      </form>

      {message && (
        <p className="mt-4 text-sm text-amber-200">{message}</p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#221a14]"
          >
            <div className="relative aspect-square bg-black/30">
              {item.mimeType.startsWith("image/") ? (
                <Image
                  src={item.url}
                  alt={item.filename}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-white/40">
                  {item.mimeType}
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="truncate text-sm">{item.filename}</p>
              <p className="text-xs text-white/40">
                {item.folder} · {Math.round(item.size / 1024)} KB
              </p>
              <button
                type="button"
                className="mt-2 text-xs text-red-300"
                onClick={() => remove(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
