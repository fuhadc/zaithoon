"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type Service = {
  _id: string;
  slug: string;
  name: { en: string; ar: string };
  shortDescription: { en: string; ar: string };
  description: { en: string; ar: string };
  duration?: string;
  category: string;
  featured: boolean;
  image?: string;
};

const empty = {
  slug: "",
  nameEn: "",
  nameAr: "",
  shortEn: "",
  shortAr: "",
  descEn: "",
  descAr: "",
  duration: "60 min",
  image: "",
  category: "general",
  featured: false,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<Service[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/services?limit=50");
      const json = await res.json();
      if (json.success) setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(s: Service) {
    setEditingId(s._id);
    setForm({
      slug: s.slug,
      nameEn: s.name.en,
      nameAr: s.name.ar ?? "",
      shortEn: s.shortDescription?.en ?? "",
      shortAr: s.shortDescription?.ar ?? "",
      descEn: s.description?.en ?? "",
      descAr: s.description?.ar ?? "",
      duration: s.duration ?? "60 min",
      image: s.image ?? "",
      category: s.category,
      featured: s.featured,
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
        slug: form.slug,
        name: { en: form.nameEn, ar: form.nameAr },
        shortDescription: { en: form.shortEn, ar: form.shortAr },
        description: { en: form.descEn, ar: form.descAr },
        duration: form.duration,
        image: form.image,
        category: form.category,
        featured: form.featured,
        isActive: true,
      };
      await fetch("/api/v1/services", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/services?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Services</h1>
        <div className="mt-6 space-y-3">
          {items.map((s) => (
            <div
              key={s._id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-black/30">
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt={s.name.en}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{s.name.en}</p>
                  <p className="truncate text-sm text-white/45">
                    {s.category}
                    {s.featured ? " · featured" : ""}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#c4a574]"
                  onClick={() => startEdit(s)}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="shrink-0 text-red-300"
                  onClick={() => remove(s._id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-3 rounded-2xl border border-white/15 bg-[#2a2119] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">
          {editingId ? "Edit service" : "Add service"}
        </h2>
        {(
          [
            ["slug", "Slug"],
            ["nameEn", "Name EN"],
            ["nameAr", "Name AR"],
            ["shortEn", "Short EN"],
            ["shortAr", "Short AR"],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <Label>{label}</Label>
            <Input
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required
            />
          </div>
        ))}
        <div>
          <Label>Description EN</Label>
          <Textarea
            value={form.descEn}
            onChange={(e) => setForm({ ...form, descEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Description AR</Label>
          <Textarea
            value={form.descAr}
            onChange={(e) => setForm({ ...form, descAr: e.target.value })}
            required
          />
        </div>
        <ImageUploadField
          label="Image"
          folder="services"
          value={form.image}
          onChange={(image) => setForm({ ...form, image })}
          required
        />
        <div>
          <Label>Category</Label>
          <Select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="orthodontics">Orthodontics</option>
            <option value="implants">Implants</option>
            <option value="cosmetic">Cosmetic</option>
            <option value="general">General</option>
            <option value="pediatric">Pediatric</option>
          </Select>
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          {pending ? "Saving…" : editingId ? "Update service" : "Create service"}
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
