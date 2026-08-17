import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { Faq } from "@/models/Faq";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { revalidatePublicContent } from "@/lib/cache/revalidate-content";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const faqSchema = z.object({
  question: localized,
  answer: localized,
  category: z.string().default("general"),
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
      { "question.en": new RegExp(search, "i") },
      { "question.ar": new RegExp(search, "i") },
      { category: new RegExp(search, "i") },
    ];
  }

  if (!publicOnly) {
    const auth = await requireAuth(req, "faqs:read");
    if (isResponse(auth)) return auth;
  }

  const sortBy = sort === "-createdAt" ? "order" : sort;
  const [items, total] = await Promise.all([
    Faq.find(filter).sort(sortBy).skip(skip).limit(limit).lean(),
    Faq.countDocuments(filter),
  ]);

  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "faqs:create");
  if (isResponse(auth)) return auth;

  const parsed = faqSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const doc = await Faq.create(parsed.data);
  revalidatePublicContent(["faqs"]);
  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "faqs:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);

  await connectDB();
  const doc = await Faq.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  revalidatePublicContent(["faqs"]);
  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "faqs:delete");
  if (isResponse(auth)) return auth;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);
  await connectDB();
  await Faq.findByIdAndDelete(id);
  revalidatePublicContent(["faqs"]);
  return jsonOk({ deleted: true });
}
