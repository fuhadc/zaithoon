import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { Doctor } from "@/models/Doctor";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const doctorSchema = z.object({
  slug: z.string().min(1),
  name: localized,
  title: localized,
  specialty: localized,
  bio: localized,
  qualifications: z.array(z.string()).default([]),
  experienceYears: z.number().default(0),
  languages: z.array(z.string()).default([]),
  image: z.string().min(1),
  featured: z.boolean().default(false),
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
      { "name.ar": new RegExp(search, "i") },
      { slug: new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "doctors:read");
    if (isResponse(auth)) return auth;
  }

  const [items, total] = await Promise.all([
    Doctor.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Doctor.countDocuments(filter),
  ]);

  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "doctors:create");
  if (isResponse(auth)) return auth;

  const parsed = doctorSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const doc = await Doctor.create(parsed.data);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "doctors:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);

  await connectDB();
  const doc = await Doctor.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "doctors:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await Doctor.findByIdAndDelete(id);
  return jsonOk({ deleted: true });
}
