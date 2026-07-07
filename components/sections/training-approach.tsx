import { Wind, Crosshair, Anchor, Dumbbell, Move, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { trainingApproach } from "@/lib/site-data";

const icons = [Wind, Crosshair, Anchor, Dumbbell, Move, Sparkles];

export function TrainingApproach() {
  return (
    <section id="ansatz" className="border-t border-line/60 bg-canvas/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            kicker={trainingApproach.kicker}
            heading={trainingApproach.heading}
            lead={trainingApproach.lead}
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingApproach.principles.map((p, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                key={p.title}
                delay={Math.min(i * 0.05, 0.25)}
                className="card-surface rounded-2xl border border-line p-8"
              >
                <Icon className="glow-accent h-6 w-6 text-accent" strokeWidth={1.25} />
                <h3 className="mt-6 font-serif text-xl text-graphite">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-light">
                  {p.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
