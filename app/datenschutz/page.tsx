import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung von studiø37 — Reformer Pilates in Bad Neuenahr-Ahrweiler.",
};

export default function DatenschutzPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-24 lg:px-10">
          <h1 className="font-serif text-4xl text-graphite">Datenschutzerklärung</h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-light">
            <section>
              <h2 className="text-ink font-medium">Verantwortlicher</h2>
              <p className="mt-2">
                studiø37, {site.address.street}, {site.address.zip} {site.address.city}
                <br />
                E-Mail: {site.email}
              </p>
            </section>

            <section>
              <h2 className="text-ink font-medium">Kontaktformular</h2>
              <p className="mt-2">
                Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre
                Angaben aus dem Formular zur Bearbeitung der Anfrage gespeichert und verarbeitet.
                Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
            </section>

            <section>
              <h2 className="text-ink font-medium">Ihre Rechte</h2>
              <p className="mt-2">
                Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und
                Einschränkung der Verarbeitung Ihrer gespeicherten personenbezogenen Daten.
              </p>
            </section>

            <p className="text-xs italic text-ink-light/70">
              Platzhalter: Diese Datenschutzerklärung ist ein Grundgerüst und sollte vor
              Veröffentlichung durch eine rechtlich geprüfte, vollständige Fassung ersetzt werden
              (inkl. Hosting-Anbieter, Cookies/Tracking-Tools, falls eingesetzt).
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
