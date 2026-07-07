import { Reveal } from "@/components/ui/reveal";
import { intro } from "@/lib/site-data";

export function Intro() {
  return (
    <section id="studio" className="border-t border-line/60 bg-canvas/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
              <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
              {intro.kicker}
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-graphite sm:text-5xl">
              {intro.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink sm:text-xl">
              {intro.lead}
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-light">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
