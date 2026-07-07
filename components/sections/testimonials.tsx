import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section className="border-t border-line/60 bg-canvas-warm/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            kicker={testimonials.kicker}
            heading={testimonials.heading}
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <Reveal
              key={i}
              delay={Math.min(i * 0.06, 0.25)}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-ink/25 p-8"
            >
              <Quote className="h-6 w-6 text-ink/25" strokeWidth={1.25} />
              <p className="mt-6 text-sm leading-relaxed text-ink-light">
                Platzhalter für eine echte, freigegebene Kundenstimme.
              </p>
              <p className="mt-6 text-xs uppercase tracking-[0.15em] text-ink-light/70">
                {item.role} · Platzhalter
              </p>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-ink-light/80">
          {testimonials.note}
        </p>
      </div>
    </section>
  );
}
