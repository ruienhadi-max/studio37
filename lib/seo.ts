import type { Metadata } from "next";
import { site } from "./site-data";

const title = "studiø37 — Reformer Pilates in Bad Neuenahr-Ahrweiler";
const description =
  "Boutique-Studio für Reformer Pilates in Bad Neuenahr-Ahrweiler. Präzises Ganzkörpertraining für Kraft, Haltung, Beweglichkeit und Körpergefühl. Probestunde jetzt anfragen.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s — studiø37",
  },
  description,
  keywords: [
    "Pilates Bad Neuenahr",
    "Pilates Bad Neuenahr-Ahrweiler",
    "Reformer Pilates Bad Neuenahr",
    "Pilates Reformer Bad Neuenahr-Ahrweiler",
    "studiø37 Bad Neuenahr",
    "Boutique Pilates Studio",
    "Pilates Studio Bad Neuenahr",
    "Haltung verbessern Bad Neuenahr",
    "Beweglichkeitstraining Bad Neuenahr",
    "Präventionstraining Bad Neuenahr",
  ],
  authors: [{ name: "studiø37" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: site.url,
    siteName: "studiø37",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};
