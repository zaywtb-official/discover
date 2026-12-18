import { NextResponse } from "next/server";
import {
  OAUTH_ORIGIN_COOKIE,
  OAUTH_STATE_COOKIE,
  appOrigin,
  googleCallbackUrl,
  googleConfigured,
} from "@/lib/admin-auth";

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() ?? "";
  if (!googleConfigured()) {
    return NextResponse.redirect(
      new URL("/admin?error=google_not_configured", appOrigin(request)),
    );
  }

  const state = crypto.randomUUID();
  const origin = appOrigin(request);
  const redirectUri = googleCallbackUrl(origin);
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "online",
    prompt: "select_account",
    state,
  });

  const response = NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
  );
  const cookieBase = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  };
  response.cookies.set(OAUTH_STATE_COOKIE, state, cookieBase);
  response.cookies.set(OAUTH_ORIGIN_COOKIE, origin, cookieBase);
  return response;
}
