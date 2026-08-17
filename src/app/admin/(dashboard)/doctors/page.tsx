"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type Doctor = {
  _id: string;
  slug: string;
  name: { en: string; ar: string };
  title: { en: string; ar: string };
  specialty: { en: string; ar: string };
  bio: { en: string; ar: string };
  experienceYears: number;
  featured: boolean;
  isActive: boolean;
  image: string;
};

const empty = {
  slug: "",
  nameEn: "",
  nameAr: "",
  titleEn: "",
  titleAr: "",
  specialtyEn: "",
  specialtyAr: "",
  bioEn: "",
  bioAr: "",
  image: "",
  experienceYears: 5,
  featured: false,
};

export default function AdminDoctorsPage() {
  const [items, setItems] = useState<Doctor[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/doctors?limit=50");
      const json = await res.json();
      if (json.success) setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(d: Doctor) {
    setEditingId(d._id);
    setForm({
      slug: d.slug,
      nameEn: d.name.en,
      nameAr: d.name.ar,
      titleEn: d.title?.en ?? "",
      titleAr: d.title?.ar ?? "",
      specialtyEn: d.specialty.en,
      specialtyAr: d.specialty.ar,
      bioEn: d.bio?.en ?? "",
      bioAr: d.bio?.ar ?? "",
      image: d.image,
      experienceYears: d.experienceYears,
      featured: d.featured,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(empty);
  }

  function createDoctor(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const payload = {
        slug: form.slug,
        name: { en: form.nameEn, ar: form.nameAr },
        title: { en: form.titleEn, ar: form.titleAr },
        specialty: { en: form.specialtyEn, ar: form.specialtyAr },
        bio: { en: form.bioEn, ar: form.bioAr },
        qualifications: [],
        experienceYears: Number(form.experienceYears),
        languages: ["English", "Arabic"],
        image: form.image,
        featured: form.featured,
        isActive: true,
      };
      await fetch("/api/v1/doctors", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/doctors?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Doctors</h1>
        <p className="mt-2 text-white/50">Manage clinician profiles.</p>
        <div className="mt-6 space-y-3">
          {items.map((d) => (
            <div
              key={d._id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-black/30">
                  {d.image ? (
                    <Image
                      src={d.image}
                      alt={d.name.en}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{d.name.en}</p>
                  <p className="truncate text-sm text-white/45">
                    {d.specialty.en}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#c4a574]"
                  onClick={() => startEdit(d)}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-300"
                  onClick={() => remove(d._id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={createDoctor}
        className="space-y-3 rounded-2xl border border-white/15 bg-[#2a2119] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">
          {editingId ? "Edit doctor" : "Add doctor"}
        </h2>
        <div>
          <Label>Slug</Label>
          <Input
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Name (EN)</Label>
          <Input
            value={form.nameEn}
            onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Name (AR)</Label>
          <Input
            value={form.nameAr}
            onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Title (EN / AR)</Label>
          <Input
            placeholder="EN"
            value={form.titleEn}
            onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            required
          />
          <Input
            placeholder="AR"
            value={form.titleAr}
            onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Specialty (EN / AR)</Label>
          <Input
            value={form.specialtyEn}
            onChange={(e) => setForm({ ...form, specialtyEn: e.target.value })}
            required
          />
          <Input
            value={form.specialtyAr}
            onChange={(e) => setForm({ ...form, specialtyAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Bio (EN)</Label>
          <Textarea
            value={form.bioEn}
            onChange={(e) => setForm({ ...form, bioEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Bio (AR)</Label>
          <Textarea
            value={form.bioAr}
            onChange={(e) => setForm({ ...form, bioAr: e.target.value })}
            required
          />
        </div>
        <ImageUploadField
          label="Photo"
          folder="doctors"
          value={form.image}
          onChange={(image) => setForm({ ...form, image })}
          required
        />
        <div>
          <Label>Featured</Label>
          <Select
            value={form.featured ? "1" : "0"}
            onChange={(e) =>
              setForm({ ...form, featured: e.target.value === "1" })
            }
          >
            <option value="0">No</option>
            <option value="1">Yes</option>
          </Select>
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          {pending ? "Saving…" : editingId ? "Update doctor" : "Create doctor"}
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
