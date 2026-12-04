import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  deleteSessionByTokenHash,
  findUserBySessionTokenHash,
  SafeUser,
} from "@/lib/db";
import {
  getPermissionsForRole,
  hasPermission,
  isValidRole,
  Permission,
  PERMISSION_DESCRIPTIONS,
  ROLE_LABELS,
  ROLE_PERMISSIONS,
} from "@/lib/rbac";

export {
  getPermissionsForRole,
  hasPermission,
  isValidRole,
  PERMISSION_DESCRIPTIONS,
  ROLE_LABELS,
  ROLE_PERMISSIONS,
};
export type { Permission };

export const SESSION_COOKIE_NAME = "ddt_session";
export const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hashHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function hashSessionToken(rawToken: string): string {
  const pepper = process.env.AUTH_SECRET || "dingdongtech-session-pepper";
  return crypto.createHmac("sha256", pepper).update(rawToken).digest("hex");
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "";
}

export function shouldUseSecureCookie(req: NextRequest): boolean {
  const forwardedProto = req.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }
  return req.nextUrl.protocol === "https:";
}

export function attachSessionCookie(
  res: NextResponse,
  rawToken: string,
  req: NextRequest,
  expiresAt: Date
): void {
  res.cookies.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(req),
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(res: NextResponse, req: NextRequest): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(req),
    path: "/",
    maxAge: 0,
  });
}

export async function issueSessionForUser(
  userId: number,
  req: NextRequest
): Promise<{ rawToken: string; expiresAt: Date }> {
  const rawToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await createSession({
    tokenHash,
    userId,
    userAgent: req.headers.get("user-agent") || "",
    ipAddress: getClientIp(req),
    expiresAt,
  });

  return { rawToken, expiresAt };
}

export async function revokeSessionFromRequest(req: NextRequest): Promise<void> {
  const rawToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return;
  await deleteSessionByTokenHash(hashSessionToken(rawToken));
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;
  return findUserBySessionTokenHash(hashSessionToken(rawToken));
}

export async function getCurrentUserFromRequest(
  req: NextRequest
): Promise<SafeUser | null> {
  const rawToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;
  return findUserBySessionTokenHash(hashSessionToken(rawToken));
}

export async function requireApiPermission(
  req: NextRequest,
  permission: Permission
): Promise<{ user: SafeUser } | { errorResponse: NextResponse }> {
  const user = await getCurrentUserFromRequest(req);
  if (!user) {
    return {
      errorResponse: NextResponse.json(
        { ok: false, error: "Vui lòng đăng nhập để tiếp tục." },
        { status: 401 }
      ),
    };
  }
  if (!hasPermission(user.role, permission)) {
    return {
      errorResponse: NextResponse.json(
        { ok: false, error: "Bạn không có quyền thực hiện thao tác này." },
        { status: 403 }
      ),
    };
  }
  return { user };
}
