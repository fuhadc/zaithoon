"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type Item = {
  _id: string;
  title: { en: string; ar: string };
  treatment: { en: string; ar: string };
  before: string;
  after: string;
  order: number;
};

const empty = {
  titleEn: "",
  titleAr: "",
  treatmentEn: "",
  treatmentAr: "",
  before: "",
  after: "",
  order: 0,
};

export default function AdminBeforeAfterPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/before-after?limit=50&sort=order");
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
      titleEn: item.title.en,
      titleAr: item.title.ar,
      treatmentEn: item.treatment.en,
      treatmentAr: item.treatment.ar,
      before: item.before,
      after: item.after,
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
        title: { en: form.titleEn, ar: form.titleAr },
        treatment: { en: form.treatmentEn, ar: form.treatmentAr },
        before: form.before,
        after: form.after,
        order: Number(form.order),
        isActive: true,
      };
      await fetch("/api/v1/before-after", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/before-after?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Before & after</h1>
        <p className="mt-2 text-white/50">Case photos on the homepage.</p>
        <div className="mt-6 space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <div className="flex gap-3">
                <div className="relative size-16 overflow-hidden rounded-lg bg-black/30">
                  {item.before ? (
                    <Image src={item.before} alt="" fill unoptimized className="object-cover" />
                  ) : null}
                </div>
                <div className="relative size-16 overflow-hidden rounded-lg bg-black/30">
                  {item.after ? (
                    <Image src={item.after} alt="" fill unoptimized className="object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.title.en}</p>
                  <p className="truncate text-sm text-white/45">{item.treatment.en}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-3 text-xs">
                <button type="button" className="text-[#c4a574]" onClick={() => startEdit(item)}>
                  Edit
                </button>
                <button type="button" className="text-red-300" onClick={() => remove(item._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-3 rounded-2xl border border-white/15 bg-[#2a2119] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">{editingId ? "Edit case" : "Add case"}</h2>
        <BilingualField
          label="Title"
          en={form.titleEn}
          ar={form.titleAr}
          onEn={(titleEn) => setForm({ ...form, titleEn })}
          onAr={(titleAr) => setForm({ ...form, titleAr })}
        />
        <BilingualField
          label="Treatment"
          en={form.treatmentEn}
          ar={form.treatmentAr}
          onEn={(treatmentEn) => setForm({ ...form, treatmentEn })}
          onAr={(treatmentAr) => setForm({ ...form, treatmentAr })}
        />
        <ImageUploadField
          label="Before"
          folder="before-after"
          value={form.before}
          onChange={(before) => setForm({ ...form, before })}
          required
        />
        <ImageUploadField
          label="After"
          folder="before-after"
          value={form.after}
          onChange={(after) => setForm({ ...form, after })}
          required
        />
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
