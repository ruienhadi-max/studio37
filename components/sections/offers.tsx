import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { offers, offersNote, cta } from "@/lib/site-data";

export function Offers() {
  return (
    <section id="angebote" className="border-t border-line/60 bg-canvas-warm/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Angebote"
              heading="Training, passend zu Ihrem Ausgangspunkt"
              lead="Ob erster Kontakt mit dem Reformer oder gezielter Aufbau — jedes Angebot beginnt mit einem persönlichen Gespräch."
            />
            <Button asChild variant="outline" className="shrink-0">
              <Link href="#kontakt">{cta.tertiary}</Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, i) => (
            <Reveal
              key={offer.title}
              delay={Math.min(i * 0.05, 0.25)}
              className="card-surface-deep flex flex-col justify-between rounded-2xl border border-line p-8"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-ink-light">
                  {offer.meta}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-graphite">
                  {offer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-light">
                  {offer.description}
                </p>
              </div>
              <p className="mt-8 text-sm font-medium text-ink">{offer.price}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-light">
          {offersNote}
        </p>
      </div>
    </section>
  );
}
