import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin-config";
import {
  ADMIN_COOKIE,
  createAdminSession,
  isLocalGoogleFallback,
} from "@/lib/admin-auth";

export async function POST() {
  if (!isLocalGoogleFallback()) {
    return NextResponse.json({ error: "Not available" }, { status: 403 });
  }

  const token = await createAdminSession(ADMIN_EMAIL);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 14 * 24 * 60 * 60,
  });
  return response;
}
