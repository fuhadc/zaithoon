import { NextRequest } from "next/server";
import { getSessionFromRequest } from "@/lib/auth/session";
import { hasPermission, type Role } from "@/lib/auth/rbac";
import { jsonError } from "@/lib/api/response";
import type { JwtPayload } from "@/lib/auth/jwt";

export async function requireAuth(
  req: NextRequest,
  permission?: string
): Promise<JwtPayload | Response> {
  const session = await getSessionFromRequest(req);
  if (!session) return jsonError("Unauthorized", 401);
  if (permission && !hasPermission(session.role as Role, permission)) {
    return jsonError("Forbidden", 403);
  }
  return session;
}

export function isResponse(value: unknown): value is Response {
  return value instanceof Response;
}
