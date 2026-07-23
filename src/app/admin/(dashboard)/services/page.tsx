"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";

type Service = {
  _id: string;
  slug: string;
  name: { en: string };
  category: string;
  featured: boolean;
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
  image: "/images/clinic/interior-1.jpg",
  category: "general",
  featured: false,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<Service[]>([]);
  const [form, setForm] = useState(empty);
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

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await fetch("/api/v1/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: form.slug,
          name: { en: form.nameEn, ar: form.nameAr },
          shortDescription: { en: form.shortEn, ar: form.shortAr },
          description: { en: form.descEn, ar: form.descAr },
          duration: form.duration,
          image: form.image,
          category: form.category,
          featured: form.featured,
          isActive: true,
        }),
      });
      setForm(empty);
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/services?id=${id}`, { method: "DELETE" });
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
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#221a14] px-5 py-4"
            >
              <div>
                <p className="font-medium">{s.name.en}</p>
                <p className="text-sm text-white/45">
                  {s.category}
                  {s.featured ? " · featured" : ""}
                </p>
              </div>
              <Button variant="ghost" size="sm" className="text-red-300" onClick={() => remove(s._id)}>
                Delete
              </Button>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-white/10 bg-[#221a14] p-5 lg:col-span-2">
        <h2 className="font-display text-xl">Add service</h2>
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
            <Label className="text-white/50">{label}</Label>
            <Input
              className="border-white/10 bg-[#1a1410] text-white"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required
            />
          </div>
        ))}
        <div>
          <Label className="text-white/50">Description EN</Label>
          <Textarea
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.descEn}
            onChange={(e) => setForm({ ...form, descEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Description AR</Label>
          <Textarea
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.descAr}
            onChange={(e) => setForm({ ...form, descAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Category</Label>
          <Select
            className="border-white/10 bg-[#1a1410] text-white"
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
          Create service
        </Button>
      </form>
    </div>
  );
}
