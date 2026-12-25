"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/auth-types";

export function AccountMenu({
  user,
  localFallback,
}: {
  user: SessionUser | null;
  localFallback: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setOpen(false);
    router.refresh();
    router.push("/");
  }

  async function localSignIn(asAdmin: boolean) {
    await fetch("/api/auth/local", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ asAdmin }),
    });
    setOpen(false);
    router.refresh();
    router.push("/account");
  }

  const initial = (user?.name || user?.email || "?").slice(0, 1).toUpperCase();

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={user ? "Open account menu" : "Sign in"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/10 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/15"
      >
        {user?.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <span>{user ? initial : "·"}</span>
        )}
      </button>

      {open ? (
        <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/40">
          {user ? (
            <>
              <div className="border-b border-border px-4 py-3">
                <p className="truncate text-sm font-medium text-white">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted">{user.email}</p>
              </div>
              <nav className="p-2 text-sm">
                <a
                  href="/account"
                  className="block rounded-xl px-3 py-2 text-body hover:bg-white/5 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  Account portal
                </a>
                <a
                  href="/account#purchases"
                  className="block rounded-xl px-3 py-2 text-body hover:bg-white/5 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  Purchases
                </a>
                <a
                  href="/account#payment"
                  className="block rounded-xl px-3 py-2 text-body hover:bg-white/5 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  Payment methods
                </a>
                {user.isAdmin ? (
                  <a
                    href="/admin"
                    className="block rounded-xl px-3 py-2 text-accent-top hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    Admin panel
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={signOut}
                  className="mt-1 block w-full rounded-xl px-3 py-2 text-left text-muted hover:bg-white/5 hover:text-white"
                >
                  Sign out
                </button>
              </nav>
            </>
          ) : (
            <div className="space-y-2 p-3">
              <p className="px-1 text-xs text-muted">
                Sign in to view purchases, payment methods, and account status.
              </p>
              <a
                href="/api/auth/google/start"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black"
              >
                Continue with Google
              </a>
              {localFallback ? (
                <>
                  <button
                    type="button"
                    onClick={() => localSignIn(false)}
                    className="h-10 w-full rounded-xl border border-border text-sm text-body hover:text-white"
                  >
                    Local buyer (dev)
                  </button>
                  <button
                    type="button"
                    onClick={() => localSignIn(true)}
                    className="h-10 w-full rounded-xl border border-border text-sm text-body hover:text-white"
                  >
                    Local admin (dev)
                  </button>
                </>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
