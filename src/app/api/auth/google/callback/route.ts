import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  OAUTH_ORIGIN_COOKIE,
  OAUTH_STATE_COOKIE,
  SESSION_COOKIE,
  appOrigin,
  createUserSession,
  googleCallbackUrl,
  googleConfigured,
  upsertAccount,
} from "@/lib/auth";

type TokenResponse = { access_token?: string };
type UserInfo = {
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
};

function clearOauthCookies(response: NextResponse) {
  const clear = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
  response.cookies.set(OAUTH_STATE_COOKIE, "", clear);
  response.cookies.set(OAUTH_ORIGIN_COOKIE, "", clear);
}

export async function GET(request: Request) {
  const jar = await cookies();
  const storedOrigin = jar.get(OAUTH_ORIGIN_COOKIE)?.value;
  const origin = storedOrigin || appOrigin(request);
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const oauthError = url.searchParams.get("error");

  if (oauthError) {
    const response = NextResponse.redirect(
      new URL(`/account?error=${encodeURIComponent(oauthError)}`, origin),
    );
    clearOauthCookies(response);
    return response;
  }

  if (!googleConfigured() || !code || !state) {
    const response = NextResponse.redirect(
      new URL("/account?error=invalid_callback", origin),
    );
    clearOauthCookies(response);
    return response;
  }

  const expectedState = jar.get(OAUTH_STATE_COOKIE)?.value;
  if (!expectedState || expectedState !== state) {
    const response = NextResponse.redirect(
      new URL("/account?error=invalid_state", origin),
    );
    clearOauthCookies(response);
    return response;
  }

  const clientId = process.env.GOOGLE_CLIENT_ID!.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET!.trim();
  const redirectUri = googleCallbackUrl(origin);

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const tokenJson = (await tokenRes.json()) as TokenResponse;
  if (!tokenRes.ok || !tokenJson.access_token) {
    const response = NextResponse.redirect(
      new URL("/account?error=token_exchange", origin),
    );
    clearOauthCookies(response);
    return response;
  }

  const userRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: { Authorization: `Bearer ${tokenJson.access_token}` },
  });
  const user = (await userRes.json()) as UserInfo;
  if (!userRes.ok || !user.email || user.email_verified === false) {
    const response = NextResponse.redirect(
      new URL("/account?error=email_unverified", origin),
    );
    clearOauthCookies(response);
    return response;
  }

  await upsertAccount({
    email: user.email,
    name: user.name,
    avatarUrl: user.picture,
  });
  const sessionToken = await createUserSession(user.email);
  const response = NextResponse.redirect(new URL("/account", origin));
  clearOauthCookies(response);
  response.cookies.set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 14 * 24 * 60 * 60,
  });
  return response;
}
