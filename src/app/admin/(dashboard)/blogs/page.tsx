"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";

type Blog = {
  _id: string;
  slug: string;
  title: { en: string };
  status: string;
  author: string;
};

const empty = {
  slug: "",
  titleEn: "",
  titleAr: "",
  excerptEn: "",
  excerptAr: "",
  contentEn: "",
  contentAr: "",
  coverImage: "/images/blog/post-1.jpg",
  author: "Zaytoon Editorial",
  category: "General",
  status: "draft",
};

export default function AdminBlogsPage() {
  const [items, setItems] = useState<Blog[]>([]);
  const [form, setForm] = useState(empty);
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/blogs?limit=50");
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
      await fetch("/api/v1/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: form.slug,
          title: { en: form.titleEn, ar: form.titleAr },
          excerpt: { en: form.excerptEn, ar: form.excerptAr },
          content: { en: form.contentEn, ar: form.contentAr },
          coverImage: form.coverImage,
          author: form.author,
          category: form.category,
          tags: [],
          status: form.status,
          featured: false,
        }),
      });
      setForm(empty);
      load();
    });
  }

  async function setStatus(id: string, status: string) {
    await fetch("/api/v1/blogs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        status,
        publishedAt: status === "published" ? new Date().toISOString() : undefined,
      }),
    });
    load();
  }

  async function remove(id: string) {
    await fetch(`/api/v1/blogs?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Blog</h1>
        <div className="mt-6 space-y-3">
          {items.map((post) => (
            <div
              key={post._id}
              className="rounded-2xl border border-white/10 bg-[#221a14] px-5 py-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{post.title.en}</p>
                  <p className="text-sm text-white/45">
                    {post.author} · {post.status}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-red-300" onClick={() => remove(post._id)}>
                  Delete
                </Button>
              </div>
              <div className="mt-3 flex gap-3 text-xs">
                <button type="button" className="text-[#c4a574]" onClick={() => setStatus(post._id, "published")}>
                  Publish
                </button>
                <button type="button" className="text-white/50" onClick={() => setStatus(post._id, "draft")}>
                  Draft
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-white/10 bg-[#221a14] p-5 lg:col-span-2">
        <h2 className="font-display text-xl">New post</h2>
        <div>
          <Label className="text-white/50">Slug</Label>
          <Input className="border-white/10 bg-[#1a1410] text-white" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Title EN / AR</Label>
          <Input className="mb-2 border-white/10 bg-[#1a1410] text-white" value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} required />
          <Input className="border-white/10 bg-[#1a1410] text-white" value={form.titleAr} onChange={(e) => setForm({ ...form, titleAr: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Excerpt EN</Label>
          <Textarea className="border-white/10 bg-[#1a1410] text-white" value={form.excerptEn} onChange={(e) => setForm({ ...form, excerptEn: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Excerpt AR</Label>
          <Textarea className="border-white/10 bg-[#1a1410] text-white" value={form.excerptAr} onChange={(e) => setForm({ ...form, excerptAr: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Content EN</Label>
          <Textarea className="min-h-28 border-white/10 bg-[#1a1410] text-white" value={form.contentEn} onChange={(e) => setForm({ ...form, contentEn: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Content AR</Label>
          <Textarea className="min-h-28 border-white/10 bg-[#1a1410] text-white" value={form.contentAr} onChange={(e) => setForm({ ...form, contentAr: e.target.value })} required />
        </div>
        <div>
          <Label className="text-white/50">Status</Label>
          <Select className="border-white/10 bg-[#1a1410] text-white" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </Select>
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          Create post
        </Button>
      </form>
    </div>
  );
}
