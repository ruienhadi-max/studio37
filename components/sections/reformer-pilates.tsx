import { Reveal } from "@/components/ui/reveal";
import { reformerExplainer } from "@/lib/site-data";

export function ReformerPilates() {
  return (
    <section id="reformer-pilates" className="border-t border-line/60 bg-canvas-warm/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
              <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
              {reformerExplainer.kicker}
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-graphite sm:text-5xl">
              {reformerExplainer.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-light">
              {reformerExplainer.lead}
            </p>
          </Reveal>

          <div className="divide-y divide-line border-t border-line lg:border-t-0">
            {reformerExplainer.points.map((point, i) => (
              <Reveal key={point.title} delay={Math.min(i * 0.06, 0.3)}>
                <div className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <span className="font-serif text-xl text-ink-light/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-ink">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-light">
                      {point.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
