"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";

type Faq = {
  _id: string;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
  category: string;
  order: number;
};

const empty = {
  questionEn: "",
  questionAr: "",
  answerEn: "",
  answerAr: "",
  category: "general",
  order: 0,
};

export default function AdminFaqsPage() {
  const [items, setItems] = useState<Faq[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/faqs?limit=100&sort=order");
      const json = await res.json();
      if (json.success) setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: Faq) {
    setEditingId(item._id);
    setForm({
      questionEn: item.question.en,
      questionAr: item.question.ar,
      answerEn: item.answer.en,
      answerAr: item.answer.ar,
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
        question: { en: form.questionEn, ar: form.questionAr },
        answer: { en: form.answerEn, ar: form.answerAr },
        category: form.category,
        order: Number(form.order),
        isActive: true,
      };
      await fetch("/api/v1/faqs", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
      load();
    });
  }

  async function remove(id: string) {
    await fetch(`/api/v1/faqs?id=${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">FAQs</h1>
        <p className="mt-2 text-white/50">Questions shown on Home and the FAQ page.</p>
        <div className="mt-6 space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <p className="font-medium">{item.question.en}</p>
              <p className="mt-1 line-clamp-2 text-sm text-white/45">
                {item.answer.en}
              </p>
              <div className="mt-3 flex gap-3 text-xs">
                <button
                  type="button"
                  className="text-[#c4a574]"
                  onClick={() => startEdit(item)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="text-red-300"
                  onClick={() => remove(item._id)}
                >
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
          {editingId ? "Edit question" : "Add question"}
        </h2>
        <BilingualField
          label="Question"
          en={form.questionEn}
          ar={form.questionAr}
          onEn={(questionEn) => setForm({ ...form, questionEn })}
          onAr={(questionAr) => setForm({ ...form, questionAr })}
        />
        <BilingualField
          label="Answer"
          en={form.answerEn}
          ar={form.answerAr}
          multiline
          onEn={(answerEn) => setForm({ ...form, answerEn })}
          onAr={(answerAr) => setForm({ ...form, answerAr })}
        />
        <div>
          <Label>Category</Label>
          <Input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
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
          {pending ? "Saving…" : editingId ? "Update question" : "Create question"}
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
