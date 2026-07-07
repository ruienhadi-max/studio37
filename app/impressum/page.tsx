import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von studiø37 — Reformer Pilates in Bad Neuenahr-Ahrweiler.",
};

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-24 lg:px-10">
          <h1 className="font-serif text-4xl text-graphite">Impressum</h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-light">
            <section>
              <h2 className="text-ink font-medium">Angaben gemäß § 5 TMG</h2>
              <p className="mt-2">
                studiø37
                <br />
                {site.address.street}
                <br />
                {site.address.zip} {site.address.city}
              </p>
              <p className="mt-3 text-xs italic text-ink-light/70">
                Platzhalter: verantwortliche Person / Rechtsform / ggf. Handelsregisternummer und USt-IdNr. bitte ergänzen.
              </p>
            </section>

            <section>
              <h2 className="text-ink font-medium">Kontakt</h2>
              <p className="mt-2">
                Telefon: {site.phoneDisplay}
                <br />
                E-Mail: {site.email}
              </p>
            </section>

            <section>
              <h2 className="text-ink font-medium">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
              <p className="mt-2 text-xs italic text-ink-light/70">
                Platzhalter: Name und Anschrift der inhaltlich verantwortlichen Person bitte ergänzen.
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
