"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/form-fields";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type Blog = {
  _id: string;
  slug: string;
  title: { en: string; ar: string };
  excerpt: { en: string; ar: string };
  content: { en: string; ar: string };
  status: string;
  author: string;
  category?: string;
  coverImage?: string;
};

const empty = {
  slug: "",
  titleEn: "",
  titleAr: "",
  excerptEn: "",
  excerptAr: "",
  contentEn: "",
  contentAr: "",
  coverImage: "",
  author: "Zaytoon Editorial",
  category: "General",
  status: "draft",
};

export default function AdminBlogsPage() {
  const [items, setItems] = useState<Blog[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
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

  function startEdit(post: Blog) {
    setEditingId(post._id);
    setForm({
      slug: post.slug,
      titleEn: post.title.en,
      titleAr: post.title.ar ?? "",
      excerptEn: post.excerpt?.en ?? "",
      excerptAr: post.excerpt?.ar ?? "",
      contentEn: post.content?.en ?? "",
      contentAr: post.content?.ar ?? "",
      coverImage: post.coverImage ?? "",
      author: post.author,
      category: post.category ?? "General",
      status: post.status,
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
        title: { en: form.titleEn, ar: form.titleAr },
        excerpt: { en: form.excerptEn, ar: form.excerptAr },
        content: { en: form.contentEn, ar: form.contentAr },
        coverImage: form.coverImage,
        author: form.author,
        category: form.category,
        tags: [],
        status: form.status,
        featured: false,
      };
      await fetch("/api/v1/blogs", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      resetForm();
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
    if (editingId === id) resetForm();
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
              className="rounded-2xl border border-white/15 bg-[#2a2119] px-5 py-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-black/30">
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title.en}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{post.title.en}</p>
                    <p className="truncate text-sm text-white/45">
                      {post.author} · {post.status}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#c4a574]"
                    onClick={() => startEdit(post)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0 text-red-300"
                    onClick={() => remove(post._id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <div className="mt-3 flex gap-3 text-xs">
                <button
                  type="button"
                  className="text-[#c4a574]"
                  onClick={() => setStatus(post._id, "published")}
                >
                  Publish
                </button>
                <button
                  type="button"
                  className="text-white/50"
                  onClick={() => setStatus(post._id, "draft")}
                >
                  Draft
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
          {editingId ? "Edit post" : "New post"}
        </h2>
        <div>
          <Label>Slug</Label>
          <Input
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Title EN / AR</Label>
          <Input
            value={form.titleEn}
            onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            required
          />
          <Input
            value={form.titleAr}
            onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Excerpt EN</Label>
          <Textarea
            value={form.excerptEn}
            onChange={(e) => setForm({ ...form, excerptEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Excerpt AR</Label>
          <Textarea
            value={form.excerptAr}
            onChange={(e) => setForm({ ...form, excerptAr: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Content EN</Label>
          <Textarea
            value={form.contentEn}
            onChange={(e) => setForm({ ...form, contentEn: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Content AR</Label>
          <Textarea
            value={form.contentAr}
            onChange={(e) => setForm({ ...form, contentAr: e.target.value })}
            required
          />
        </div>
        <ImageUploadField
          label="Cover image"
          folder="blog"
          value={form.coverImage}
          onChange={(coverImage) => setForm({ ...form, coverImage })}
          required
        />
        <div>
          <Label>Status</Label>
          <Select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </Select>
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          {pending ? "Saving…" : editingId ? "Update post" : "Create post"}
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
