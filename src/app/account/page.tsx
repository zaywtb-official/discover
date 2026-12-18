import { Suspense } from "react";
import { connection } from "next/server";
import { AccountPortal } from "@/components/AccountPortal";
import { SiteChrome } from "@/components/SiteChrome";
import { listPaymentMethods, listPurchases } from "@/lib/account";
import {
  getCurrentUser,
  googleConfigured,
  isLocalAuthFallback,
} from "@/lib/auth";

export const instant = false;

export default async function AccountPage() {
  await connection();
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="min-h-full bg-bg text-text">
        <Suspense fallback={null}>
          <SiteChrome />
        </Suspense>
        <div className="mx-auto max-w-lg px-5 pb-24 pt-36 text-center md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Your account
          </h1>
          <p className="mt-3 text-sm text-body">
            Sign in with Google to see purchases, payment methods, and account
            status.
          </p>
          <div className="mt-8 space-y-3">
            {googleConfigured() ? (
              <a
                href="/api/auth/google/start"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-white text-sm font-semibold text-black"
              >
                Continue with Google
              </a>
            ) : (
              <p className="rounded-xl border border-border px-4 py-3 text-sm text-muted">
                Google sign-in is not configured yet.
              </p>
            )}
            {isLocalAuthFallback() ? (
              <p className="text-xs text-muted">
                In local preview, use the account circle → Local buyer / Local
                admin.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  const [purchases, paymentMethods] = await Promise.all([
    listPurchases(user.email),
    listPaymentMethods(user.email),
  ]);

  return (
    <div className="min-h-full bg-bg text-text">
      <Suspense fallback={null}>
        <SiteChrome />
      </Suspense>
      <AccountPortal
        user={user}
        purchases={purchases}
        paymentMethods={paymentMethods}
      />
    </div>
  );
}
