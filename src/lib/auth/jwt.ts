import { SignJWT, jwtVerify } from "jose";
import type { Role } from "./rbac";

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  name: string;
}

function accessSecret() {
  return new TextEncoder().encode(
    process.env.JWT_ACCESS_SECRET ??
      process.env.AUTH_SECRET ??
      "dev_access_secret_min_32_characters!!"
  );
}

function refreshSecret() {
  return new TextEncoder().encode(
    process.env.JWT_REFRESH_SECRET ??
      process.env.AUTH_SECRET ??
      "dev_refresh_secret_min_32_characters!"
  );
}

export async function signAccessToken(payload: JwtPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_ACCESS_EXPIRES ?? "15m")
    .sign(accessSecret());
}

export async function signRefreshToken(payload: JwtPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_REFRESH_EXPIRES ?? "7d")
    .sign(refreshSecret());
}

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, accessSecret());
  return payload as unknown as JwtPayload & { exp: number };
}

export async function verifyRefreshToken(token: string) {
  const { payload } = await jwtVerify(token, refreshSecret());
  return payload as unknown as JwtPayload & { exp: number };
}
