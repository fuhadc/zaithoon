"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { MAX_FAQS, MAX_SECTIONS } from "@/constants/service-limits";

type Loc = { en: string; ar: string };
type Pair<A extends string, B extends string> = Record<A | B, Loc>;
type Fact = Pair<"label", "value">;
type Section = Pair<"heading", "body">;
type Faq = Pair<"question", "answer">;
const blank = (): Loc => ({ en: "", ar: "" });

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
  summary?: Loc;
  facts?: Fact[];
  sections?: Section[];
  faqs?: Faq[];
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
  summaryEn: "",
  summaryAr: "",
  facts: [] as Fact[],
  sections: [] as Section[],
  faqs: [] as Faq[],
};

/** Repeatable bilingual blocks (facts, content sections, FAQs). */
function Repeater<K1 extends string, K2 extends string>({
  title,
  hint,
  items,
  keys,
  labels,
  longSecond,
  max,
  onChange,
}: {
  max?: number;
  title: string;
  hint?: string;
  items: Pair<K1, K2>[];
  keys: [K1, K2];
  labels: [string, string];
  longSecond?: boolean;
  onChange: (items: Pair<K1, K2>[]) => void;
}) {
  const [k1, k2] = keys;
  const update = (i: number, key: K1 | K2, lang: "en" | "ar", value: string) =>
    onChange(
      items.map((it, j) =>
        j === i ? ({ ...it, [key]: { ...it[key], [lang]: value } } as Pair<K1, K2>) : it
      )
    );
  const move = (i: number, d: number) => {
    const next = [...items];
    const [x] = next.splice(i, 1);
    next.splice(i + d, 0, x);
    onChange(next);
  };
  return (
    <div className="space-y-3 border-t border-white/10 pt-4">
      <div>
        <p className="font-display text-lg">{title}</p>
        {hint && <p className="text-xs text-white/45">{hint}</p>}
        {max && (
          <p className="text-xs text-white/45">
            {items.length} / {max} used
          </p>
        )}
      </div>
      {items.map((it, i) => (
        <div key={i} className="space-y-2 rounded-xl border border-white/10 bg-black/20 p-3">
          <div className="flex items-center justify-between text-xs text-white/45">
            <span>#{i + 1}</span>
            <span className="flex gap-3">
              {i > 0 && (
                <button type="button" onClick={() => move(i, -1)}>
                  Up
                </button>
              )}
              {i < items.length - 1 && (
                <button type="button" onClick={() => move(i, 1)}>
                  Down
                </button>
              )}
              <button
                type="button"
                className="text-red-300"
                onClick={() => onChange(items.filter((_, j) => j !== i))}
              >
                Remove
              </button>
            </span>
          </div>
          {(["en", "ar"] as const).map((lang) => (
            <div key={lang} className="space-y-2">
              <Label>
                {labels[0]} {lang.toUpperCase()}
              </Label>
              <Input
                dir={lang === "ar" ? "rtl" : undefined}
                value={it[k1][lang]}
                onChange={(e) => update(i, k1, lang, e.target.value)}
              />
              <Label>
                {labels[1]} {lang.toUpperCase()}
              </Label>
              {longSecond ? (
                <Textarea
                  dir={lang === "ar" ? "rtl" : undefined}
                  rows={8}
                  value={it[k2][lang]}
                  onChange={(e) => update(i, k2, lang, e.target.value)}
                />
              ) : (
                <Input
                  dir={lang === "ar" ? "rtl" : undefined}
                  value={it[k2][lang]}
                  onChange={(e) => update(i, k2, lang, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      ))}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="text-[#c4a574]"
        disabled={max !== undefined && items.length >= max}
        onClick={() =>
          onChange([...items, { [k1]: blank(), [k2]: blank() } as Pair<K1, K2>])
        }
      >
        + Add {title.toLowerCase().replace(/s$/, "")}
      </Button>
    </div>
  );
}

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
      summaryEn: s.summary?.en ?? "",
      summaryAr: s.summary?.ar ?? "",
      facts: s.facts ?? [],
      sections: s.sections ?? [],
      faqs: s.faqs ?? [],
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
        summary: { en: form.summaryEn, ar: form.summaryAr },
        facts: form.facts,
        sections: form.sections,
        faqs: form.faqs,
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
        <div>
          <Label>Summary EN (at a glance)</Label>
          <Textarea
            value={form.summaryEn}
            onChange={(e) => setForm({ ...form, summaryEn: e.target.value })}
          />
        </div>
        <div>
          <Label>Summary AR</Label>
          <Textarea
            dir="rtl"
            value={form.summaryAr}
            onChange={(e) => setForm({ ...form, summaryAr: e.target.value })}
          />
        </div>
        <Repeater
          title="Quick facts"
          hint="Shown in the summary card, e.g. Best age to start / From age 7"
          items={form.facts}
          keys={["label", "value"]}
          labels={["Label", "Value"]}
          onChange={(facts) => setForm({ ...form, facts })}
        />
        <Repeater
          title="Content sections"
          hint="Up to 6 headings. One block per heading. Blank line = new paragraph, start a line with - for a bullet, **text** for bold."
          items={form.sections}
          keys={["heading", "body"]}
          labels={["Heading", "Body"]}
          longSecond
          max={MAX_SECTIONS}
          onChange={(sections) => setForm({ ...form, sections })}
        />
        <Repeater
          title="FAQs"
          hint="Shown at the end of the service page. Up to 5."
          items={form.faqs}
          keys={["question", "answer"]}
          labels={["Question", "Answer"]}
          longSecond
          max={MAX_FAQS}
          onChange={(faqs) => setForm({ ...form, faqs })}
        />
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
