import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db/mongoose";
import { User } from "@/models/User";
import { AuditLog } from "@/models/AuditLog";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "@/lib/auth/jwt";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
} from "@/lib/auth/session";
import { jsonError, jsonOk } from "@/lib/api/response";
import type { Role } from "@/lib/auth/rbac";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Invalid credentials payload", 400);
    }

    await connectDB();
    const user = await User.findOne({
      email: parsed.data.email.toLowerCase(),
      isActive: true,
    });

    if (!user) return jsonError("Invalid email or password", 401);

    const valid = await bcrypt.compare(
      parsed.data.password,
      user.passwordHash
    );
    if (!valid) return jsonError("Invalid email or password", 401);

    const payload = {
      sub: String(user._id),
      email: user.email,
      role: user.role as Role,
      name: user.name,
    };

    const accessToken = await signAccessToken(payload);
    const refreshToken = await signRefreshToken(payload);
    user.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    user.lastLoginAt = new Date();
    await user.save();

    await AuditLog.create({
      actorId: user._id,
      actorEmail: user.email,
      action: "login",
      resource: "auth",
      ip: req.headers.get("x-forwarded-for") ?? undefined,
    });

    const res = jsonOk({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });

    res.cookies.set(ACCESS_COOKIE, accessToken, cookieOptions(60 * 15));
    res.cookies.set(
      REFRESH_COOKIE,
      refreshToken,
      cookieOptions(60 * 60 * 24 * 7)
    );
    return res;
  } catch (error) {
    console.error("[auth/login]", error);
    return jsonError("Login failed", 500);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const refresh =
      req.cookies.get(REFRESH_COOKIE)?.value ??
      (await req.json().catch(() => ({}))).refreshToken;

    if (!refresh) return jsonError("Missing refresh token", 401);

    const payload = await verifyRefreshToken(refresh);
    await connectDB();
    const user = await User.findById(payload.sub);
    if (!user?.isActive || !user.refreshTokenHash) {
      return jsonError("Invalid refresh session", 401);
    }

    const match = await bcrypt.compare(refresh, user.refreshTokenHash);
    if (!match) return jsonError("Invalid refresh session", 401);

    const nextPayload = {
      sub: String(user._id),
      email: user.email,
      role: user.role as Role,
      name: user.name,
    };

    const accessToken = await signAccessToken(nextPayload);
    const refreshToken = await signRefreshToken(nextPayload);
    user.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await user.save();

    const res = jsonOk({ accessToken });
    res.cookies.set(ACCESS_COOKIE, accessToken, cookieOptions(60 * 15));
    res.cookies.set(
      REFRESH_COOKIE,
      refreshToken,
      cookieOptions(60 * 60 * 24 * 7)
    );
    return res;
  } catch {
    return jsonError("Refresh failed", 401);
  }
}

export async function DELETE() {
  const res = jsonOk({ loggedOut: true });
  res.cookies.set(ACCESS_COOKIE, "", { ...cookieOptions(0), maxAge: 0 });
  res.cookies.set(REFRESH_COOKIE, "", { ...cookieOptions(0), maxAge: 0 });
  return res;
}
