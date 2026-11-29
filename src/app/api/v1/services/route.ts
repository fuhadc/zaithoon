import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { Service } from "@/models/Service";
import { MAX_FAQS, MAX_SECTIONS } from "@/constants/service-limits";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const looseLocalized = z.object({ en: z.string().default(""), ar: z.string().default("") });

const serviceSchema = z.object({
  slug: z.string().min(1),
  name: localized,
  shortDescription: localized,
  description: localized,
  summary: looseLocalized.optional(),
  facts: z.array(z.object({ label: looseLocalized, value: looseLocalized })).default([]),
  sections: z
    .array(z.object({ heading: looseLocalized, body: looseLocalized }))
    .max(MAX_SECTIONS)
    .default([]),
  faqs: z
    .array(z.object({ question: looseLocalized, answer: looseLocalized }))
    .max(MAX_FAQS)
    .default([]),
  duration: z.string().default(""),
  price: z.number().optional(),
  image: z.string().min(1),
  featured: z.boolean().default(false),
  category: z
    .enum(["orthodontics", "implants", "cosmetic", "general", "pediatric"])
    .default("general"),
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
      { "name.en": new RegExp(search, "i") },
      { slug: new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "services:read");
    if (isResponse(auth)) return auth;
  }

  const [items, total] = await Promise.all([
    Service.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Service.countDocuments(filter),
  ]);
  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "services:create");
  if (isResponse(auth)) return auth;
  const parsed = serviceSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);
  await connectDB();
  const doc = await Service.create(parsed.data);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "services:update");
  if (isResponse(auth)) return auth;
  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);
  await connectDB();
  const doc = await Service.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "services:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await Service.findByIdAndDelete(id);
  return jsonOk({ deleted: true });
}
