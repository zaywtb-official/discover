import Image from "next/image";
import { FindCard } from "@/components/FindCard";
import { SiteHeader } from "@/components/SiteHeader";
import { featured, finds, lanes } from "@/data/products";

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function Home() {
  const spotlight = finds[0];
  const rail = finds.slice(2, 6);
  const grid = finds;

  return (
    <div id="top" className="min-h-full bg-void text-ivory">
      <SiteHeader />

      <main>
        <section className="relative min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-zoom object-cover object-[center_35%] opacity-40"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 55% at 70% 40%, transparent 0%, rgba(5,5,5,.55) 55%, #050505 100%), linear-gradient(180deg, rgba(5,5,5,.25) 0%, rgba(5,5,5,.55) 50%, #050505 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end gap-12 px-5 pb-16 pt-28 md:px-8 md:pb-20">
            <div className="max-w-3xl">
              <p className="reveal text-xs font-medium uppercase tracking-[0.28em] text-copper">
                Night market · Verified pairs
              </p>
              <h1 className="reveal-delay mt-5 font-[family-name:var(--font-display)] text-6xl font-bold leading-[0.92] tracking-tight text-ivory sm:text-7xl md:text-8xl">
                Discover
              </h1>
              <p className="reveal-delay-2 mt-6 max-w-md text-lg leading-relaxed text-ivory-dim">
                Find the pair. List the deadstock. Clear what moves — without the
                noise of a big-box marketplace.
              </p>
              <div className="reveal-delay-2 mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#finds"
                  className="inline-flex h-12 items-center bg-copper px-6 text-sm font-semibold text-void transition hover:bg-[#e09a5a]"
                >
                  Browse tonight
                </a>
                <a
                  href="#list"
                  className="underline-link text-sm font-medium text-ivory-dim hover:text-ivory"
                >
                  List a pair
                </a>
              </div>
            </div>

            <a
              href={`#find-${featured.id}`}
              className="reveal-delay-2 group ml-auto w-full max-w-sm border border-line bg-ink/80 p-3 backdrop-blur-sm transition hover:border-[#3a3a3a]"
            >
              <div className="flex gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-panel">
                  <Image
                    src={featured.image}
                    alt={`${featured.brand} ${featured.name}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 self-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone">
                    Spotlight
                  </p>
                  <p className="mt-1 truncate font-[family-name:var(--font-display)] text-lg text-ivory">
                    {featured.name}
                  </p>
                  <p className="mt-1 text-sm text-ivory-dim">
                    From {money(featured.from)}
                  </p>
                </div>
              </div>
            </a>
          </div>
        </section>

        <section className="border-y border-line-soft bg-ink px-5 py-5 md:px-8">
          <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto">
            {lanes.map((lane, index) => (
              <a
                key={lane}
                href="#finds"
                className={`shrink-0 border px-4 py-2 text-sm transition ${
                  index === 0
                    ? "border-ivory bg-ivory text-void"
                    : "border-line text-ivory-dim hover:border-[#3a3a3a] hover:text-ivory"
                }`}
              >
                {lane}
              </a>
            ))}
          </div>
        </section>

        <section className="bg-void px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
            <a
              href={`#find-${spotlight.id}`}
              className="find-tile group relative min-h-[28rem] overflow-hidden border border-line-soft bg-ink lg:col-span-7"
            >
              <Image
                src={spotlight.image}
                alt={`${spotlight.brand} ${spotlight.name}`}
                fill
                className="object-cover transition duration-700"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-copper">
                  Moving fast
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ivory md:text-4xl">
                  {spotlight.name}
                </h2>
                <p className="mt-3 text-sm text-ivory-dim">
                  {spotlight.brand} · From {money(spotlight.from)} · Cleared{" "}
                  {money(spotlight.cleared)}
                </p>
              </div>
            </a>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {rail.map((find) => (
                <a
                  key={find.id}
                  href={`#find-${find.id}`}
                  className="find-tile group flex gap-4 border border-line-soft bg-ink p-3"
                >
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-panel">
                    <Image
                      src={find.image}
                      alt={`${find.brand} ${find.name}`}
                      fill
                      className="object-cover transition duration-500"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-stone">
                      {find.brand}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg leading-tight text-ivory">
                      {find.name}
                    </h3>
                    <p className="mt-2 text-sm text-ivory-dim">
                      From {money(find.from)}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="finds" className="bg-void px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-ivory md:text-4xl">
                  Tonight&apos;s finds
                </h2>
                <p className="mt-2 text-sm text-stone">
                  Live from the floor — fresh listings and recent clears
                </p>
              </div>
              <a
                href="#finds"
                className="underline-link hidden text-sm text-ivory-dim sm:inline"
              >
                View all
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {grid.map((find) => (
                <FindCard key={find.id} find={find} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="verified"
          className="border-y border-line-soft bg-ink px-5 py-20 md:px-8"
        >
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
            {[
              {
                title: "Checked before it ships",
                body: "Every pair hits verification. If it fails, the deal stops — you never get a fake.",
              },
              {
                title: "Prices from the floor",
                body: "See what it’s listed from, and what it last cleared. No auction theatrics.",
              },
              {
                title: "List in a few taps",
                body: "Photograph, price, post. When it clears, you get paid. Keep the closet moving.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="list" className="bg-void px-5 py-24 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 border border-line bg-panel p-8 md:flex-row md:items-end md:justify-between md:p-12">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.22em] text-copper">
                Sellers
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl tracking-tight text-ivory md:text-5xl">
                Deadstock shouldn&apos;t collect dust.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ivory-dim">
                List on Discover, set your floor, and let the night market do the
                rest.
              </p>
            </div>
            <a
              href="#list"
              className="inline-flex h-12 shrink-0 items-center bg-ivory px-6 text-sm font-semibold text-void transition hover:bg-white"
            >
              Start a listing
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line-soft px-5 py-10 text-sm text-stone md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--font-display)] text-ivory">
            Discover
          </p>
          <p>Find it. List it. Clear it.</p>
        </div>
      </footer>
    </div>
  );
}
