import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { site, contact, cta } from "@/lib/site-data";

export function Contact() {
  return (
    <section id="kontakt" className="border-t border-line/60 bg-canvas/90">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-light">
              <span className="glow-line h-px w-8 bg-accent" aria-hidden="true" />
              {contact.kicker}
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-graphite sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-light">
              {contact.lead}
            </p>

            <div className="mt-8">
              <Button asChild variant="primary">
                <Link href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
                  {cta.primary}
                </Link>
              </Button>
              <p className="mt-3 text-xs text-ink-light">
                Direkte Terminbuchung über unseren Partner Eversports.
              </p>
            </div>

            <ul className="mt-10 space-y-5 border-t border-line pt-8 text-sm">
              <li className="flex items-start gap-3 text-ink">
                <MapPin className="glow-accent h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.zip} {site.address.city}
                </span>
              </li>
              <li className="flex items-center gap-3 text-ink">
                <Phone className="glow-accent h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <a href={`tel:${site.phoneHref}`} className="hover:text-accent">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-ink">
                <Mail className="glow-accent h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-ink-light">
                <Clock className="glow-accent h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                {site.hoursNote}
              </li>
            </ul>

            <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-3xl border border-line">
              <iframe
                title="Standort studiø37 auf Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${site.address.street}, ${site.address.zip} ${site.address.city}`
                )}&output=embed`}
                className="h-full w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <Link
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs text-ink-light underline underline-offset-4 decoration-ink/30 hover:text-ink hover:decoration-accent"
            >
              Route in Google Maps öffnen
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="card-surface rounded-3xl border border-line p-8 lg:p-10">
            <h3 className="font-serif text-xl text-graphite">Fragen? Schreiben Sie uns</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-light">
              Lieber erst unverbindlich anfragen statt direkt buchen? Nutzen Sie das Formular.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
