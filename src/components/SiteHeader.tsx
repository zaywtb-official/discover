"use client";

import { FormEvent } from "react";

const links = [
  { href: "#shop", label: "Shop" },
  { href: "#sell", label: "Sell" },
  { href: "#authenticated", label: "Authenticity" },
  { href: "#drops", label: "Drops" },
];

export function SiteHeader() {
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="absolute inset-x-0 top-0 z-30">
      <div className="bg-accent px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        Free shipping on your first verified purchase — limited time
      </div>
      <header className="relative">
        <div className="nav-blur" aria-hidden />
        <div className="relative mx-auto flex max-w-6xl items-center gap-6 px-5 py-4 md:px-8">
          <a
            href="#top"
            className="shrink-0 text-lg font-semibold tracking-tight text-white"
          >
            Discover
          </a>
          <nav className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/70 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <form
            onSubmit={handleSearch}
            className="ml-auto flex min-w-0 flex-1 items-center gap-3 md:max-w-xs lg:max-w-sm"
          >
            <label className="sr-only" htmlFor="search">
              Search
            </label>
            <div className="flex w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/70">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-4 shrink-0 opacity-70"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="search"
                name="q"
                placeholder="Search brand, model…"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              />
              <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-white/50 sm:inline">
                ⌘K
              </kbd>
            </div>
          </form>
          <a
            href="#sell"
            className="hidden text-sm font-medium text-white/80 transition hover:text-white sm:inline"
          >
            Log in
          </a>
        </div>
      </header>
    </div>
  );
}
