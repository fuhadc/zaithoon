import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { verifyAccessToken, type JwtPayload } from "./jwt";
import { hasPermission, type Role } from "./rbac";

export const ACCESS_COOKIE = "zaytoon_access";
export const REFRESH_COOKIE = "zaytoon_refresh";

export async function getSessionFromCookies(): Promise<JwtPayload | null> {
  const jar = await cookies();
  const token = jar.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  try {
    return await verifyAccessToken(token);
  } catch {
    return null;
  }
}

export async function getSessionFromRequest(
  req: NextRequest
): Promise<JwtPayload | null> {
  const header = req.headers.get("authorization");
  const bearer = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const cookieToken = req.cookies.get(ACCESS_COOKIE)?.value;
  const token = bearer ?? cookieToken;
  if (!token) return null;
  try {
    return await verifyAccessToken(token);
  } catch {
    return null;
  }
}

export function assertPermission(role: Role, permission: string) {
  if (!hasPermission(role, permission)) {
    throw new Error("FORBIDDEN");
  }
}
