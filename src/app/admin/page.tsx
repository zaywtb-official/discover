import { Suspense } from "react";
import { connection } from "next/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import {
  googleConfigured,
  isAdminAuthenticated,
  isLocalGoogleFallback,
} from "@/lib/admin-auth";
import { listProducts } from "@/lib/products";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return (
      <div className="min-h-full bg-bg px-5 py-24 text-text">
        <div className="mx-auto max-w-lg text-center">
          <p className="text-sm text-muted">Discover</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Admin sign in
          </h1>
          <p className="mt-3 text-sm text-body">
            Manage products that appear on the marketplace.
          </p>
          <div className="mt-10 text-left">
            <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
              <AdminLoginForm
                localFallback={isLocalGoogleFallback()}
                googleReady={googleConfigured()}
              />
            </Suspense>
          </div>
        </div>
      </div>
    );
  }

  const products = await listProducts();
  return (
    <div className="min-h-full bg-bg text-text">
      <AdminDashboard initialProducts={products} />
    </div>
  );
}
