import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const MEMBER_COOKIE = "member";
const ADMIN_COOKIE = "admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function secret() {
  return process.env.SESSION_SECRET || "dev-only-secret";
}

function sign(value: string) {
  const sig = createHmac("sha256", secret()).update(value).digest("base64url");
  return `${value}.${sig}`;
}

function unsign(token: string | undefined): string | null {
  if (!token) return null;
  const i = token.lastIndexOf(".");
  if (i < 0) return null;
  const value = token.slice(0, i);
  const expected = Buffer.from(sign(value));
  const actual = Buffer.from(token);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  return value;
}

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};

export async function setMemberSession(memberId: string) {
  (await cookies()).set(MEMBER_COOKIE, sign(memberId), cookieOptions);
}

export async function getMemberSession(): Promise<string | null> {
  return unsign((await cookies()).get(MEMBER_COOKIE)?.value);
}

export async function setAdminSession() {
  (await cookies()).set(ADMIN_COOKIE, sign("admin"), cookieOptions);
}

export async function isAdmin(): Promise<boolean> {
  return unsign((await cookies()).get(ADMIN_COOKIE)?.value) === "admin";
}

export async function clearSessions() {
  const store = await cookies();
  store.delete(MEMBER_COOKIE);
  store.delete(ADMIN_COOKIE);
}
