import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { hero, cta, site } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-14 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
              <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
              {hero.kicker}
            </span>

            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-graphite sm:text-6xl lg:text-[4rem]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-light sm:text-lg">
              {hero.sub}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Button asChild variant="primary">
                <Link href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
                  {cta.primary}
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="#reformer-pilates">{cta.secondary}</Link>
              </Button>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-3 border-t border-line pt-8 text-sm text-ink-light sm:grid-cols-2">
              {hero.trust.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="glow-line mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="animate-fade-up relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-stone lg:aspect-[4/5.4]"
            style={{ animationDelay: "0.15s" }}
          >
            <Image
              src="/images/hero-reformer.jpg"
              alt="Frau trainiert mit Kurzhanteln in Ausfallstellung auf dem Pilates Reformer"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, color-mix(in srgb, var(--color-canvas) 15%, transparent), color-mix(in srgb, var(--color-canvas) 55%, transparent) 100%)",
              }}
            />
            <div className="absolute inset-y-10 left-6 w-px bg-accent/50" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
