"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ADMIN_EMAIL } from "@/lib/admin-config";

const errorCopy: Record<string, string> = {
  not_allowed: `Only ${ADMIN_EMAIL} can access admin.`,
  google_not_configured: "Google sign-in is not configured yet.",
  invalid_callback: "Google sign-in failed. Try again.",
  invalid_state: "Sign-in expired. Try again.",
  token_exchange: "Could not finish Google sign-in.",
  email_unverified: "That Google account email is not verified.",
  access_denied: "Google sign-in was cancelled.",
};

export function AdminLoginForm({
  localFallback,
  googleReady,
}: {
  localFallback: boolean;
  googleReady: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const errorKey = params.get("error") ?? "";
  const [pendingLocal, setPendingLocal] = useState(false);
  const [localError, setLocalError] = useState("");

  async function continueLocal() {
    setPendingLocal(true);
    setLocalError("");
    try {
      const res = await fetch("/api/admin/local", { method: "POST" });
      if (!res.ok) {
        setLocalError("Local sign-in failed");
        setPendingLocal(false);
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setLocalError("Local sign-in failed");
      setPendingLocal(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-sm space-y-4">
      <p className="text-sm text-body">
        Sign in with Google. Admin access is limited to{" "}
        <span className="text-white">{ADMIN_EMAIL}</span>.
      </p>

      {googleReady ? (
        <a
          href="/api/admin/google/start"
          className="inline-flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-border bg-white text-sm font-semibold text-black transition hover:bg-zinc-100"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-5">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </a>
      ) : (
        <p className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted">
          Add Google OAuth credentials to enable Gmail sign-in.
        </p>
      )}

      {localFallback ? (
        <button
          type="button"
          onClick={continueLocal}
          disabled={pendingLocal}
          className="btn-accent inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold disabled:opacity-60"
        >
          {pendingLocal ? "Signing in…" : "Continue locally (dev)"}
        </button>
      ) : null}

      {errorKey ? (
        <p className="text-sm text-rose-400">
          {errorCopy[errorKey] ?? "Sign-in failed. Try again."}
        </p>
      ) : null}
      {localError ? <p className="text-sm text-rose-400">{localError}</p> : null}
    </div>
  );
}
