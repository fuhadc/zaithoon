import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { Blog } from "@/models/Blog";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const blogSchema = z.object({
  slug: z.string().min(1),
  title: localized,
  excerpt: localized,
  content: localized,
  coverImage: z.string().min(1),
  author: z.string().min(1),
  category: z.string().default("General"),
  tags: z.array(z.string()).default([]),
  status: z.enum(["draft", "scheduled", "published"]).default("draft"),
  publishedAt: z.string().optional(),
  scheduledAt: z.string().optional(),
  featured: z.boolean().default(false),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export async function GET(req: NextRequest) {
  await connectDB();
  const { page, limit, skip, search, sort } = parsePagination(req.nextUrl);
  const publicOnly = req.nextUrl.searchParams.get("public") === "1";
  const filter: Record<string, unknown> = {};
  if (publicOnly) filter.status = "published";
  if (search) {
    filter.$or = [
      { "title.en": new RegExp(search, "i") },
      { slug: new RegExp(search, "i") },
      { tags: new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "blogs:read");
    if (isResponse(auth)) return auth;
  }

  const [items, total] = await Promise.all([
    Blog.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Blog.countDocuments(filter),
  ]);
  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "blogs:create");
  if (isResponse(auth)) return auth;
  const parsed = blogSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const data = {
    ...parsed.data,
    publishedAt: parsed.data.publishedAt
      ? new Date(parsed.data.publishedAt)
      : parsed.data.status === "published"
        ? new Date()
        : undefined,
    scheduledAt: parsed.data.scheduledAt
      ? new Date(parsed.data.scheduledAt)
      : undefined,
  };
  const doc = await Blog.create(data);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "blogs:update");
  if (isResponse(auth)) return auth;
  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);
  await connectDB();
  const doc = await Blog.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "blogs:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await Blog.findByIdAndDelete(id);
  return jsonOk({ deleted: true });
}
