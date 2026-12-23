import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { SiteSettings } from "@/models/SiteSettings";
import { CLINIC } from "@/constants/clinic";
import { jsonError, jsonOk } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { revalidatePublicContent } from "@/lib/cache/revalidate-content";

const localized = z.object({ en: z.string().min(1), ar: z.string().min(1) });

const settingsSchema = z.object({
  phone: z.string().min(1),
  phoneDisplay: z.string().min(1),
  whatsapp: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length > 0, "Invalid WhatsApp number"),
  email: z.string().email(),
  address: localized,
  city: localized,
  hours: localized,
  mapEmbedUrl: z.string().min(1),
  social: z.object({
    instagram: z.string().default(""),
    facebook: z.string().default(""),
    youtube: z.string().default(""),
  }),
  tagline: localized,
  stats: z.object({
    patients: z.string().min(1),
    years: z.string().min(1),
    specialists: z.string().min(1),
  }),
});

const statsPatchSchema = z.object({
  stats: settingsSchema.shape.stats,
});

function extractMapUrl(input: string): string {
  if (!input) return "";
  const match = input.match(/src=["']([^"']+)["']/);
  return match ? match[1] : input.trim();
}

function defaults() {
  return {
    key: "default",
    phone: CLINIC.phone,
    phoneDisplay: CLINIC.phoneDisplay,
    whatsapp: CLINIC.whatsapp,
    email: CLINIC.email,
    address: { ...CLINIC.address },
    city: { ...CLINIC.city },
    hours: { ...CLINIC.hours },
    mapEmbedUrl: CLINIC.mapEmbedUrl,
    social: { ...CLINIC.social },
    tagline: { ...CLINIC.tagline },
    stats: {
      patients: "3",
      years: "30",
      specialists: "6",
    },
  };
}

export async function GET(req: NextRequest) {
  const publicOnly = req.nextUrl.searchParams.get("public") === "1";
  if (!publicOnly) {
    const auth = await requireAuth(req, "settings:read");
    if (isResponse(auth)) return auth;
  }

  await connectDB();
  let doc = await SiteSettings.findOne({ key: "default" }).lean();
  if (!doc) {
    doc = (await SiteSettings.create(defaults())).toObject();
  }
  return jsonOk(doc);
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "settings:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  const statsOnly = statsPatchSchema.safeParse(body);
  const full = settingsSchema.safeParse(body);

  if (!full.success && !statsOnly.success) {
    return jsonError("Validation failed", 400);
  }

  await connectDB();
  const update = full.success
    ? {
        ...full.data,
        mapEmbedUrl: extractMapUrl(full.data.mapEmbedUrl),
        key: "default",
      }
    : {
        stats: statsOnly.data!.stats,
        key: "default",
      };

  const doc = await SiteSettings.findOneAndUpdate(
    { key: "default" },
    { $set: update },
    { upsert: true, new: true }
  );
  revalidatePublicContent(["site-settings"]);
  return jsonOk(doc);
}
