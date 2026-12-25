import { cookies } from "next/headers";
import { ADMIN_EMAIL } from "@/lib/admin-config";
import type { SessionUser } from "@/lib/auth-types";
import { sql } from "@/lib/db";

export type { SessionUser } from "@/lib/auth-types";

export const SESSION_COOKIE = "discover_session";
export const OAUTH_STATE_COOKIE = "discover_oauth_state";
export const OAUTH_ORIGIN_COOKIE = "discover_oauth_origin";

const SESSION_DAYS = 14;

export function googleConfigured(): boolean {
  return (
    (process.env.GOOGLE_CLIENT_ID?.trim() ?? "") !== "" &&
    (process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "") !== ""
  );
}

export function isLocalAuthFallback(): boolean {
  return !googleConfigured() && (process.env.CURSOR_APP_ID?.trim() ?? "") === "";
}

export function isAdminEmail(email: string): boolean {
  return email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export async function upsertAccount(input: {
  email: string;
  name?: string;
  avatarUrl?: string;
}): Promise<void> {
  const email = input.email.trim().toLowerCase();
  const name = (input.name ?? "").trim();
  const avatarUrl = (input.avatarUrl ?? "").trim();
  await sql(
    `insert into accounts (email, name, avatar_url)
     values ($1, $2, $3)
     on conflict (email) do update set
       name = case when excluded.name <> '' then excluded.name else accounts.name end,
       avatar_url = case when excluded.avatar_url <> '' then excluded.avatar_url else accounts.avatar_url end,
       updated_at = now()`,
    [email, name, avatarUrl],
  );
}

export async function createUserSession(email: string): Promise<string> {
  const normalized = email.trim().toLowerCase();
  await upsertAccount({ email: normalized });
  const token = crypto.randomUUID() + crypto.randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql(
    `insert into user_sessions (token, email, expires_at) values ($1, $2, $3)`,
    [token, normalized, expires.toISOString()],
  );
  return token;
}

export async function destroyUserSession(token: string): Promise<void> {
  await sql(`delete from user_sessions where token = $1`, [token]);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  await sql(`delete from user_sessions where expires_at < now()`);
  const rows = await sql<{
    email: string;
    name: string;
    avatar_url: string;
    status: string;
  }>(
    `select a.email, a.name, a.avatar_url, a.status
     from user_sessions s
     join accounts a on a.email = s.email
     where s.token = $1 and s.expires_at > now()`,
    [token],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    email: row.email,
    name: row.name || row.email.split("@")[0],
    avatarUrl: row.avatar_url,
    status: row.status,
    isAdmin: isAdminEmail(row.email),
  };
}

export async function requireUser(): Promise<SessionUser | Response> {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return user;
}

export async function requireAdmin(): Promise<SessionUser | Response> {
  const user = await requireUser();
  if (user instanceof Response) return user;
  if (!user.isAdmin) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return user;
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
  return `${origin}/api/auth/google/callback`;
}
