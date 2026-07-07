import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { process } from "@/lib/site-data";

export function Process() {
  return (
    <section className="border-t border-line/60 bg-canvas/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            kicker={process.kicker}
            heading={process.heading}
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="relative mt-20">
          <div
            className="absolute left-0 right-0 top-5 hidden h-px bg-line lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {process.steps.map((step, i) => (
              <Reveal key={step.number} delay={Math.min(i * 0.06, 0.3)}>
                <li className="relative">
                  <div className="flex items-center gap-3 lg:block">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas font-serif text-sm text-ink ring-1 ring-line lg:mb-5">
                      {step.number}
                    </span>
                    <h3 className="text-base font-medium text-ink lg:mt-0">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-light lg:mt-3">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
