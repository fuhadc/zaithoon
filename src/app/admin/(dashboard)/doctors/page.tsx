"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";

type Doctor = {
  _id: string;
  slug: string;
  name: { en: string; ar: string };
  specialty: { en: string; ar: string };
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
  image: "/images/doctors/doctor-1.jpg",
  experienceYears: 5,
  featured: false,
};

export default function AdminDoctorsPage() {
  const [items, setItems] = useState<Doctor[]>([]);
  const [form, setForm] = useState(empty);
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

  function createDoctor(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await fetch("/api/v1/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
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
        }),
      });
      setForm(empty);
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/doctors?id=${id}`, { method: "DELETE" });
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
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#221a14] px-5 py-4"
            >
              <div>
                <p className="font-medium">{d.name.en}</p>
                <p className="text-sm text-white/45">{d.specialty.en}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-300"
                onClick={() => remove(d._id)}
              >
                Delete
              </Button>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={createDoctor}
        className="space-y-3 rounded-2xl border border-white/10 bg-[#221a14] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">Add doctor</h2>
        <div>
          <Label className="text-white/50">Slug</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Name (EN)</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.nameEn}
            onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Name (AR)</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.nameAr}
            onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Title (EN / AR)</Label>
          <Input
            className="mb-2 border-white/10 bg-[#1a1410] text-white"
            placeholder="EN"
            value={form.titleEn}
            onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            required
          />
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            placeholder="AR"
            value={form.titleAr}
            onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Specialty (EN / AR)</Label>
          <Input
            className="mb-2 border-white/10 bg-[#1a1410] text-white"
            value={form.specialtyEn}
            onChange={(e) => setForm({ ...form, specialtyEn: e.target.value })}
            required
          />
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.specialtyAr}
            onChange={(e) => setForm({ ...form, specialtyAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Bio (EN)</Label>
          <Textarea
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.bioEn}
            onChange={(e) => setForm({ ...form, bioEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Bio (AR)</Label>
          <Textarea
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.bioAr}
            onChange={(e) => setForm({ ...form, bioAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Image path / URL</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
        </div>
        <div>
          <Label className="text-white/50">Featured</Label>
          <Select
            className="border-white/10 bg-[#1a1410] text-white"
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
          {pending ? "Saving…" : "Create doctor"}
        </Button>
      </form>
    </div>
  );
}
