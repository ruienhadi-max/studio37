import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  heading,
  lead,
  align = "left",
  className,
}: {
  kicker: string;
  heading: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
        <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-graphite sm:text-5xl">
        {heading}
      </h2>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-ink-light">{lead}</p>
      )}
    </div>
  );
}
