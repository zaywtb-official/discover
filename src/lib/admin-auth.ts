import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

export const ADMIN_COOKIE = "discover_admin_session";
const SESSION_DAYS = 14;
const LOCAL_DEV_PASSWORD = "discover-local";

function expectedPassword(): string | null {
  const fromEnv = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (fromEnv !== "") return fromEnv;
  if ((process.env.CURSOR_APP_ID?.trim() ?? "") === "") {
    return LOCAL_DEV_PASSWORD;
  }
  return null;
}

export function isLocalAdminFallback(): boolean {
  return (
    (process.env.ADMIN_PASSWORD?.trim() ?? "") === "" &&
    (process.env.CURSOR_APP_ID?.trim() ?? "") === ""
  );
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const expected = expectedPassword();
  if (expected === null) return false;
  const left = Buffer.from(password);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function createAdminSession(): Promise<string> {
  const token = crypto.randomUUID() + crypto.randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql(`insert into admin_sessions (token, expires_at) values ($1, $2)`, [
    token,
    expires.toISOString(),
  ]);
  return token;
}

export async function destroyAdminSession(token: string): Promise<void> {
  await sql(`delete from admin_sessions where token = $1`, [token]);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  await sql(`delete from admin_sessions where expires_at < now()`);
  const rows = await sql<{ token: string }>(
    `select token from admin_sessions where token = $1 and expires_at > now()`,
    [token],
  );
  return rows.length > 0;
}

export async function requireAdmin(): Promise<Response | null> {
  if (await isAdminAuthenticated()) return null;
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
