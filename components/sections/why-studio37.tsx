import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyStudio37 } from "@/lib/site-data";

export function WhyStudio37() {
  return (
    <section className="border-t border-line/60 bg-canvas/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            kicker={whyStudio37.kicker}
            heading={whyStudio37.heading}
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {whyStudio37.points.map((point, i) => (
            <Reveal key={point.title} delay={Math.min(i * 0.05, 0.25)}>
              <div className="border-t border-line pt-5">
                <span className="glow-line block h-px w-6 -translate-y-px bg-accent" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-medium text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-light">
                  {point.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
