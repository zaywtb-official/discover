import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, destroyAdminSession } from "@/lib/admin-auth";

export async function POST() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (token) {
    await destroyAdminSession(token);
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
