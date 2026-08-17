import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { PAGE_KEYS, PageContent } from "@/models/PageContent";
import { jsonError, jsonOk } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { fieldsToObject } from "@/lib/content/page-schema";
import { revalidatePublicContent } from "@/lib/cache/revalidate-content";

const localized = z.object({ en: z.string(), ar: z.string() });

const patchSchema = z.object({
  page: z.enum(PAGE_KEYS),
  fields: z.record(z.string(), localized),
});

export async function GET(req: NextRequest) {
  const page = req.nextUrl.searchParams.get("page");
  const publicOnly = req.nextUrl.searchParams.get("public") === "1";

  if (!publicOnly) {
    const auth = await requireAuth(req, "pages:read");
    if (isResponse(auth)) return auth;
  }

  await connectDB();

  if (!page || page === "all") {
    const docs = await PageContent.find().lean();
    const pages: Record<string, Record<string, { en: string; ar: string }>> = {};
    for (const doc of docs) {
      pages[doc.page] = fieldsToObject(doc.fields as never);
    }
    return jsonOk({ pages });
  }

  if (!(PAGE_KEYS as readonly string[]).includes(page)) {
    return jsonError("Valid page query required", 400);
  }

  const doc = await PageContent.findOne({ page }).lean();
  return jsonOk({
    page,
    fields: fieldsToObject(doc?.fields as never),
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "pages:update");
  if (isResponse(auth)) return auth;

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const existing = await PageContent.findOne({ page: parsed.data.page }).lean();
  const merged = {
    ...fieldsToObject(existing?.fields as never),
    ...parsed.data.fields,
  };

  const doc = await PageContent.findOneAndUpdate(
    { page: parsed.data.page },
    { $set: { page: parsed.data.page, fields: merged } },
    { upsert: true, new: true }
  );

  revalidatePublicContent(["page-content"]);

  return jsonOk({
    page: doc.page,
    fields: fieldsToObject(doc.fields),
  });
}
