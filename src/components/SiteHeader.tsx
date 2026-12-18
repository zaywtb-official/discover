"use client";

import { FormEvent } from "react";

const links = [
  { href: "#finds", label: "Browse" },
  { href: "#list", label: "List a pair" },
  { href: "#verified", label: "Verified" },
];

export function SiteHeader() {
  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-6 md:px-8">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-ivory"
        >
          Discover
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="underline-link text-sm text-ivory-dim transition hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <form onSubmit={onSearch} className="ml-auto hidden min-w-0 max-w-xs flex-1 sm:block">
          <label className="sr-only" htmlFor="search">
            Search finds
          </label>
          <input
            id="search"
            name="q"
            placeholder="Search a model…"
            className="w-full border-b border-line bg-transparent py-2 text-sm text-ivory outline-none placeholder:text-stone focus:border-copper"
          />
        </form>
        <a
          href="#list"
          className="shrink-0 border border-ivory/20 bg-ivory px-4 py-2 text-sm font-semibold text-void transition hover:bg-white"
        >
          List
        </a>
      </div>
    </header>
  );
}
