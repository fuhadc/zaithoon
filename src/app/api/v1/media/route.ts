import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Media } from "@/models/Media";
import { uploadObject, removeObject } from "@/lib/minio/client";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, "media:read");
  if (isResponse(auth)) return auth;

  await connectDB();
  const { page, limit, skip, search, sort } = parsePagination(req.nextUrl);
  const folder = req.nextUrl.searchParams.get("folder");
  const filter: Record<string, unknown> = {};
  if (folder) filter.folder = folder;
  if (search) {
    filter.$or = [
      { filename: new RegExp(search, "i") },
      { tags: new RegExp(search, "i") },
      { alt: new RegExp(search, "i") },
    ];
  }

  const [items, total] = await Promise.all([
    Media.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Media.countDocuments(filter),
  ]);
  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, "media:create");
  if (isResponse(auth)) return auth;

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return jsonError("file required", 400);

    const folder = String(form.get("folder") ?? "uploads");
    const alt = String(form.get("alt") ?? "");
    const tagsRaw = String(form.get("tags") ?? "");
    const tags = tagsRaw
      ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `${folder}/${Date.now()}-${safeName}`;
    const url = await uploadObject(key, buffer, file.type || "application/octet-stream");

    await connectDB();
    const doc = await Media.create({
      key,
      url,
      filename: file.name,
      mimeType: file.type || "application/octet-stream",
      size: buffer.length,
      folder,
      tags,
      alt,
      uploadedBy: auth.sub,
    });

    return jsonOk(doc, { status: 201 });
  } catch (error) {
    console.error("[media/upload]", error);
    return jsonError(
      "Upload failed. Check MinIO credentials and network access.",
      500
    );
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "media:delete");
  if (isResponse(auth)) return auth;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);

  await connectDB();
  const doc = await Media.findById(id);
  if (!doc) return jsonError("Not found", 404);

  try {
    await removeObject(doc.key);
  } catch {
    // object may already be gone
  }
  await Media.findByIdAndDelete(id);
  return jsonOk({ deleted: true });
}
