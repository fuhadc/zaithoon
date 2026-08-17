import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { GalleryItem } from "@/models/GalleryItem";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { revalidatePublicContent } from "@/lib/cache/revalidate-content";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const gallerySchema = z.object({
  src: z.string().min(1),
  alt: localized,
  category: z.enum(["clinic", "smile", "tech", "team"]).default("clinic"),
  order: z.number().default(0),
  isActive: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  await connectDB();
  const { page, limit, skip, search, sort } = parsePagination(req.nextUrl);
  const publicOnly = req.nextUrl.searchParams.get("public") === "1";
  const filter: Record<string, unknown> = {};
  if (publicOnly) filter.isActive = true;
  if (search) {
    filter.$or = [
      { "alt.en": new RegExp(search, "i") },
      { "alt.ar": new RegExp(search, "i") },
      { category: new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "gallery:read");
    if (isResponse(auth)) return auth;
  }

  const sortBy = sort === "-createdAt" ? "order" : sort;
  const [items, total] = await Promise.all([
    GalleryItem.find(filter).sort(sortBy).skip(skip).limit(limit).lean(),
    GalleryItem.countDocuments(filter),
  ]);

  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "gallery:create");
  if (isResponse(auth)) return auth;

  const parsed = gallerySchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const doc = await GalleryItem.create(parsed.data);
  revalidatePublicContent(["gallery"]);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "gallery:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);

  await connectDB();
  const doc = await GalleryItem.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  revalidatePublicContent(["gallery"]);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "gallery:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await GalleryItem.findByIdAndDelete(id);
  revalidatePublicContent(["gallery"]);
  return jsonOk({ deleted: true });
}
