"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type Item = {
  _id: string;
  src: string;
  alt: { en: string; ar: string };
  category: string;
  order: number;
};

const empty = {
  src: "",
  altEn: "",
  altAr: "",
  category: "clinic",
  order: 0,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/gallery?limit=100&sort=order");
      const json = await res.json();
      if (json.success) setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: Item) {
    setEditingId(item._id);
    setForm({
      src: item.src,
      altEn: item.alt.en,
      altAr: item.alt.ar,
      category: item.category,
      order: item.order ?? 0,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(empty);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const payload = {
        src: form.src,
        alt: { en: form.altEn, ar: form.altAr },
        category: form.category,
        order: Number(form.order),
        isActive: true,
      };
      await fetch("/api/v1/gallery", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/gallery?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Gallery</h1>
        <p className="mt-2 text-white/50">Images on the gallery page.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-white/15 bg-[#2a2119]"
            >
              <div className="relative aspect-[4/5] bg-black/30">
                {item.src ? (
                  <Image src={item.src} alt={item.alt.en} fill unoptimized className="object-cover" />
                ) : null}
              </div>
              <div className="px-4 py-3">
                <p className="truncate text-sm">{item.alt.en}</p>
                <div className="mt-2 flex gap-3 text-xs">
                  <button type="button" className="text-[#c4a574]" onClick={() => startEdit(item)}>
                    Edit
                  </button>
                  <button type="button" className="text-red-300" onClick={() => remove(item._id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-3 rounded-2xl border border-white/15 bg-[#2a2119] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">{editingId ? "Edit image" : "Add image"}</h2>
        <ImageUploadField
          label="Image"
          folder="gallery"
          value={form.src}
          onChange={(src) => setForm({ ...form, src })}
          required
        />
        <BilingualField
          label="Alt text"
          en={form.altEn}
          ar={form.altAr}
          onEn={(altEn) => setForm({ ...form, altEn })}
          onAr={(altAr) => setForm({ ...form, altAr })}
        />
        <div>
          <Label>Category</Label>
          <Select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="clinic">Clinic</option>
            <option value="smile">Smile</option>
            <option value="tech">Tech</option>
            <option value="team">Team</option>
          </Select>
        </div>
        <div>
          <Label>Order</Label>
          <Input
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
          />
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          {pending ? "Saving…" : editingId ? "Update" : "Create"}
        </Button>
        {editingId && (
          <Button type="button" variant="ghost" className="w-full" onClick={resetForm}>
            Cancel
          </Button>
        )}
      </form>
    </div>
  );
}
