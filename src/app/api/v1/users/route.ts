import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { User } from "@/models/User";
import { jsonError, jsonOk, parsePagination } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";
import { ROLES } from "@/lib/auth/rbac";

const createSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(ROLES),
});

export async function GET(req: NextRequest) {
  const session = await requireAuth(req);
  if (isResponse(session)) return session;
  if (session.role !== "admin") return jsonError("Forbidden", 403);

  await connectDB();
  const { page, limit, skip, search, sort } = parsePagination(req.nextUrl);
  const filter: Record<string, unknown> = {};
  if (search) {
    filter.$or = [
      { name: new RegExp(search, "i") },
      { email: new RegExp(search, "i") },
    ];
  }

  const [items, total] = await Promise.all([
    User.find(filter)
      .select("-passwordHash -refreshTokenHash")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    User.countDocuments(filter),
  ]);
  return jsonOk({ items, total, page, limit });
}

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (isResponse(session)) return session;
  if (session.role !== "admin") return jsonError("Forbidden", 403);

  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Validation failed", 400);

  await connectDB();
  const exists = await User.findOne({ email: parsed.data.email.toLowerCase() });
  if (exists) return jsonError("Email already exists", 409);

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await User.create({
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    passwordHash,
    role: parsed.data.role,
  });

  return jsonOk(
    {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    { status: 201 }
  );
}
