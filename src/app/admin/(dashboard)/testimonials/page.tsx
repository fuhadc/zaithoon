"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";

type Item = {
  _id: string;
  name: string;
  role: { en: string; ar: string };
  quote: { en: string; ar: string };
  rating: number;
  order: number;
};

const empty = {
  name: "",
  roleEn: "",
  roleAr: "",
  quoteEn: "",
  quoteAr: "",
  rating: 5,
  order: 0,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/testimonials?limit=100&sort=order");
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
      name: item.name,
      roleEn: item.role.en,
      roleAr: item.role.ar,
      quoteEn: item.quote.en,
      quoteAr: item.quote.ar,
      rating: item.rating,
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
        name: form.name,
        role: { en: form.roleEn, ar: form.roleAr },
        quote: { en: form.quoteEn, ar: form.quoteAr },
        rating: Number(form.rating),
        order: Number(form.order),
        featured: true,
        isActive: true,
      };
      await fetch("/api/v1/testimonials", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/testimonials?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Testimonials</h1>
        <p className="mt-2 text-white/50">Patient quotes on the homepage.</p>
        <div className="mt-6 space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <p className="font-medium">{item.name}</p>
              <p className="mt-1 line-clamp-2 text-sm text-white/45">
                {item.quote.en}
              </p>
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
        <h2 className="font-display text-xl">
          {editingId ? "Edit testimonial" : "Add testimonial"}
        </h2>
        <div>
          <Label>Name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <BilingualField
          label="Role"
          en={form.roleEn}
          ar={form.roleAr}
          onEn={(roleEn) => setForm({ ...form, roleEn })}
          onAr={(roleAr) => setForm({ ...form, roleAr })}
        />
        <BilingualField
          label="Quote"
          en={form.quoteEn}
          ar={form.quoteAr}
          multiline
          onEn={(quoteEn) => setForm({ ...form, quoteEn })}
          onAr={(quoteAr) => setForm({ ...form, quoteAr })}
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
