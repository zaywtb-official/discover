import { connection } from "next/server";
import { SiteHeader } from "@/components/SiteHeader";
import { getCurrentUser, isLocalAuthFallback } from "@/lib/auth";

export async function SiteChrome() {
  await connection();
  const user = await getCurrentUser();
  return (
    <SiteHeader user={user} localFallback={isLocalAuthFallback()} />
  );
}
