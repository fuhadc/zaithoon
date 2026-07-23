import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Contact } from "@/models/Contact";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, "contacts:read");
  if (isResponse(auth)) return auth;

  await connectDB();
  const { page, limit, skip, sort } = parsePagination(req.nextUrl);
  const [items, total] = await Promise.all([
    Contact.find().sort(sort).skip(skip).limit(limit).lean(),
    Contact.countDocuments(),
  ]);
  return jsonOk({ items, total, page, limit });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "contacts:update");
  if (isResponse(auth)) return auth;
  const body = await req.json();
  if (!body.id) return jsonError("id required", 400);
  await connectDB();
  const doc = await Contact.findByIdAndUpdate(body.id, { $set: body }, { new: true });
  if (!doc) return jsonError("Not found", 404);
  return jsonOk(doc);
}
