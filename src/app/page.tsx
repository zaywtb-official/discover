import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { categories, listProducts } from "@/lib/products";

export const instant = false;

async function ProductMarket() {
  await connection();
  const products = await listProducts();

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
        <p className="text-lg font-medium text-white">Market is clear</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          No products are listed yet. Sign in to admin to post your own
          inventory.
        </p>
        <a
          href="/admin"
          className="btn-accent mt-6 inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold"
        >
          Open admin
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {

  return (
    <div id="top" className="min-h-full bg-bg text-text">
      <SiteHeader />

      <main>
        <section className="relative min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/hero.jpg"
              alt="Sneaker collection ready to trade"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.5) 36%, rgba(0,0,0,.82) 68%, rgba(0,0,0,.97) 88%, #000 100%), linear-gradient(90deg, rgba(0,0,0,.55) 0%, transparent 35%, transparent 65%, rgba(0,0,0,.45) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-16 pt-36 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:pt-40">
            <div>
              <h1 className="animate-rise max-w-xl text-5xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl">
                Buy &amp; sell{" "}
                <span className="text-accent-top">authentic</span> sneakers.
              </h1>
            </div>
            <div className="animate-rise-delay max-w-md md:justify-self-end">
              <p className="text-base leading-relaxed text-body md:text-lg">
                Discover is the marketplace for verified pairs and streetwear.
                Live market prices. Real sellers. Ships when it clears.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#shop"
                  className="btn-accent inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold"
                >
                  Shop now
                </a>
                <a
                  href="#sell"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Sell with us
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-bg px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 text-sm text-muted">
            <p>
              <span className="font-medium text-text">Every pair authenticated</span>
              {" — "}before it ships to you
            </p>
            <p>
              <span className="font-medium text-text">Verified sellers</span>
              {" — "}market asks &amp; bids
            </p>
            <p>
              <span className="font-medium text-text">Fast payouts</span>
              {" — "}sell what you don&apos;t wear
            </p>
          </div>
        </section>

        <section id="shop" className="bg-bg px-5 pb-8 pt-4 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category, index) => (
                <a
                  key={category}
                  href="#shop"
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    index === 0
                      ? "border-white bg-white text-black"
                      : "border-border text-body hover:border-border-strong hover:text-white"
                  }`}
                >
                  {category}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="drops" className="bg-bg px-5 pb-20 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Trending now
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Listings go live here when you add them in admin
                </p>
              </div>
            </div>
            <Suspense
              fallback={
                <div className="rounded-2xl border border-border px-6 py-16 text-center text-sm text-muted">
                  Loading market…
                </div>
              }
            >
              <ProductMarket />
            </Suspense>
          </div>
        </section>

        <section
          id="authenticated"
          className="border-y border-border bg-surface px-5 py-24 md:px-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Authenticity before it ships
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-body">
              Every purchase routes through verification. If it isn&apos;t real,
              it doesn&apos;t leave the warehouse — and you don&apos;t pay.
            </p>
          </div>
        </section>

        <section id="sell" className="relative overflow-hidden bg-bg px-5 py-24 md:px-8">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(29,95,255,.28), rgba(29,95,255,.08) 45%, transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Turn deadstock into cash
              </h2>
              <p className="mt-4 text-base leading-relaxed text-body md:text-lg">
                List in minutes. Set your ask. Get paid when it sells — no
                storefront required.
              </p>
            </div>
            <a
              href="#sell"
              className="btn-accent inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold"
            >
              Start selling
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg px-5 py-10 text-sm text-muted md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-white">Discover</p>
          <div className="flex gap-4">
            <p>Buy &amp; sell authentic sneakers and streetwear.</p>
            <a href="/admin" className="text-muted hover:text-white">
              Admin
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
