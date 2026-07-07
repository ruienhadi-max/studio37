import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { studioExperience } from "@/lib/site-data";

export function StudioExperience() {
  return (
    <section className="border-t border-line/60 bg-canvas-warm/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1 relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-stone">
            <Image
              src="/images/studio-atmosphere.jpg"
              alt="Zwei Trainierende bei der Long-Spine-Übung am Pilates Reformer"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, color-mix(in srgb, var(--color-canvas-warm) 10%, transparent), color-mix(in srgb, var(--color-canvas-warm) 50%, transparent) 100%)",
              }}
            />
            <span className="absolute bottom-5 left-5 rounded-full border border-ink/15 bg-canvas-warm/80 px-4 py-1.5 text-[11px] text-ink-light backdrop-blur-sm">
              Foto: runwaypilates · CC BY 2.0
            </span>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
              <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
              {studioExperience.kicker}
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-graphite sm:text-5xl">
              {studioExperience.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-light">
              {studioExperience.lead}
            </p>
            <ul className="mt-8 space-y-4 border-t border-line pt-8">
              {studioExperience.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink">
                  <span className="glow-line mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
