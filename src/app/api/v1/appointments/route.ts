import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Appointment } from "@/models/Appointment";
import { AuditLog } from "@/models/AuditLog";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { z } from "zod";

const createSchema = z.object({
  patientName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  doctorId: z.string().optional(),
  serviceId: z.string().optional(),
  date: z.string().min(1),
  time: z.string().min(1),
  notes: z.string().max(1000).optional(),
  status: z
    .enum(["pending", "confirmed", "cancelled", "completed", "no_show"])
    .optional(),
  source: z.enum(["website", "admin", "whatsapp", "phone"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, "appointments:read");
  if (isResponse(auth)) return auth;

  await connectDB();
  const { page, limit, skip, search, sort } = parsePagination(req.nextUrl);
  const status = req.nextUrl.searchParams.get("status");
  const filter: Record<string, unknown> = {};
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { patientName: new RegExp(search, "i") },
      { email: new RegExp(search, "i") },
      { phone: new RegExp(search, "i") },
    ];
  }

  const [items, total] = await Promise.all([
    Appointment.find(filter)
      .populate("doctorId", "name slug")
      .populate("serviceId", "name slug")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Appointment.countDocuments(filter),
  ]);

  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors as Record<string, string[]>);
  }

  // Public booking allowed without auth; admin create requires auth
  const isAdminCreate = parsed.data.source === "admin";
  if (isAdminCreate) {
    const auth = await requireAuth(req, "appointments:create");
    if (isResponse(auth)) return auth;
  }

  await connectDB();
  const doc = await Appointment.create({
    ...parsed.data,
    status: parsed.data.status ?? "pending",
    source: parsed.data.source ?? "website",
  });

  return jsonOk(doc, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, "appointments:update");
  if (isResponse(auth)) return auth;

  const body = await req.json();
  const id = body.id as string | undefined;
  if (!id) return jsonError("id required", 400);

  await connectDB();
  const { id: _omit, ...updates } = body as Record<string, unknown>;
  void _omit;
  const doc = await Appointment.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true }
  );
  if (!doc) return jsonError("Not found", 404);

  await AuditLog.create({
    actorId: auth.sub,
    actorEmail: auth.email,
    action: "update",
    resource: "appointments",
    resourceId: id,
  });

  return jsonOk(doc);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth(req, "appointments:delete");
  if (isResponse(auth)) return auth;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return jsonError("id required", 400);

  await connectDB();
  await Appointment.findByIdAndDelete(id);
  return jsonOk({ deleted: true });
}
