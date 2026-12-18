import { cookies } from "next/headers";
import { ADMIN_EMAIL } from "@/lib/admin-config";
import { sql } from "@/lib/db";

export const ADMIN_COOKIE = "discover_admin_session";
export const OAUTH_STATE_COOKIE = "discover_oauth_state";
export const OAUTH_ORIGIN_COOKIE = "discover_oauth_origin";
export { ADMIN_EMAIL };

const SESSION_DAYS = 14;

export function googleConfigured(): boolean {
  return (
    (process.env.GOOGLE_CLIENT_ID?.trim() ?? "") !== "" &&
    (process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "") !== ""
  );
}

export function isLocalGoogleFallback(): boolean {
  return !googleConfigured() && (process.env.CURSOR_APP_ID?.trim() ?? "") === "";
}

export function isAllowedAdminEmail(email: string): boolean {
  return email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export async function createAdminSession(email: string): Promise<string> {
  if (!isAllowedAdminEmail(email)) {
    throw new Error("This Google account is not allowed to manage Discover");
  }
  const token = crypto.randomUUID() + crypto.randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql(
    `insert into admin_sessions (token, expires_at, email) values ($1, $2, $3)`,
    [token, expires.toISOString(), email.trim().toLowerCase()],
  );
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

export function appOrigin(request: Request): string {
  const origin = request.headers.get("origin");
  if (origin) return origin;
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).origin;
    } catch {
      // ignore
    }
  }
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost.split(",")[0].trim()}`;
  }
  return new URL(request.url).origin;
}

export function googleCallbackUrl(origin: string): string {
  return `${origin}/api/admin/google/callback`;
}
