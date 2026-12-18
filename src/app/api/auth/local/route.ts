import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin-config";
import {
  SESSION_COOKIE,
  createUserSession,
  isLocalAuthFallback,
  upsertAccount,
} from "@/lib/auth";

export async function POST(request: Request) {
  if (!isLocalAuthFallback()) {
    return NextResponse.json({ error: "Not available" }, { status: 403 });
  }

  let asAdmin = false;
  try {
    const body = (await request.json()) as { asAdmin?: boolean };
    asAdmin = Boolean(body.asAdmin);
  } catch {
    // empty body is fine
  }

  const email = asAdmin ? ADMIN_EMAIL : "buyer@example.com";
  await upsertAccount({
    email,
    name: asAdmin ? "Zay Admin" : "Local Buyer",
    avatarUrl: "",
  });
  const token = await createUserSession(email);
  const response = NextResponse.json({ ok: true, email });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 14 * 24 * 60 * 60,
  });
  return response;
}
