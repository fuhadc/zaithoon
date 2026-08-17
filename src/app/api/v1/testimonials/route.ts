import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { Testimonial } from "@/models/Testimonial";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { revalidatePublicContent } from "@/lib/cache/revalidate-content";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const testimonialSchema = z.object({
  name: z.string().min(1),
  role: localized,
  quote: localized,
  rating: z.number().min(1).max(5).default(5),
  image: z.string().optional(),
  featured: z.boolean().default(false),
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
      { name: new RegExp(search, "i") },
      { "quote.en": new RegExp(search, "i") },
      { "quote.ar": new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "testimonials:read");
    if (isResponse(auth)) return auth;
  }

  const sortBy = sort === "-createdAt" ? "order" : sort;
  const [items, total] = await Promise.all([
    Testimonial.find(filter).sort(sortBy).skip(skip).limit(limit).lean(),
    Testimonial.countDocuments(filter),
  ]);

  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "testimonials:create");
  if (isResponse(auth)) return auth;

  const parsed = testimonialSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const doc = await Testimonial.create(parsed.data);
  revalidatePublicContent(["testimonials"]);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "testimonials:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);

  await connectDB();
  const doc = await Testimonial.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  revalidatePublicContent(["testimonials"]);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "testimonials:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await Testimonial.findByIdAndDelete(id);
  revalidatePublicContent(["testimonials"]);
  return jsonOk({ deleted: true });
}
