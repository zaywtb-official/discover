import Image from "next/image";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-lg tracking-tight text-white"
          >
            Discover
          </a>
          <a
            href="#start"
            className="cta-underline relative text-sm font-medium text-white/90 transition-colors hover:text-white"
          >
            Get early access
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/hero.jpg"
              alt="Misty mountain lake at dawn, inviting exploration"
              fill
              priority
              sizes="100vw"
              className="hero-media object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,47,38,0.45) 0%, rgba(15,47,38,0.25) 42%, rgba(15,47,38,0.72) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:px-10 md:pb-24">
            <p className="animate-rise font-[family-name:var(--font-display)] text-5xl leading-none tracking-tight text-white sm:text-7xl md:text-8xl">
              Discover
            </p>
            <h1 className="animate-rise-delay mt-6 max-w-xl text-2xl font-medium leading-snug text-white/95 sm:text-3xl">
              Find what&apos;s waiting just beyond your usual route.
            </h1>
            <p className="animate-rise-delay-2 mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              Quiet trails, neighborhood gems, and one-off moments—mapped for people who like to wander with purpose.
            </p>
            <div className="animate-rise-delay-2 mt-10 flex flex-wrap items-center gap-6">
              <a
                id="start"
                href="#how"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-spruce-deep transition hover:bg-mist"
              >
                Start exploring
              </a>
              <a
                href="#how"
                className="cta-underline relative text-sm font-medium text-white/90"
              >
                See how it works
              </a>
            </div>
          </div>
        </section>

        <section
          id="how"
          className="border-t border-fog bg-[linear-gradient(160deg,#f7faf8_0%,#eef4f1_55%,#dce9e2_100%)] px-6 py-24 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lichen">
              How it works
            </p>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight text-ink md:text-5xl">
              Three steps from curiosity to somewhere new.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
              Discover keeps the map simple so the adventure stays in the world, not in the app.
            </p>

            <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
              <li>
                <p className="font-[family-name:var(--font-display)] text-5xl text-spruce/30">
                  01
                </p>
                <h3 className="mt-4 text-xl font-semibold text-ink">Tell us your pace</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">
                  Quick stroll, half-day hike, or an evening out—set the mood once.
                </p>
              </li>
              <li>
                <p className="font-[family-name:var(--font-display)] text-5xl text-spruce/30">
                  02
                </p>
                <h3 className="mt-4 text-xl font-semibold text-ink">Get a short list</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">
                  A handful of nearby finds, not an endless feed. Each pick has a reason.
                </p>
              </li>
              <li>
                <p className="font-[family-name:var(--font-display)] text-5xl text-spruce/30">
                  03
                </p>
                <h3 className="mt-4 text-xl font-semibold text-ink">Go, then mark it</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">
                  Save what moved you. Your map grows into a personal atlas of favorites.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="bg-spruce-deep px-6 py-24 text-mist md:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight md:text-5xl">
                Ready when you are.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist/75">
                Early access opens soon. Leave your inbox if you want first routes in your city.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-spruce-deep px-6 py-8 text-sm text-mist/60 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--font-display)] text-mist">Discover</p>
          <p>Built for wandering with purpose.</p>
        </div>
      </footer>
    </div>
  );
}
