export const site = {
  name: "studiø37",
  shortName: "studiø37",
  tagline: "Reformer Pilates in Bad Neuenahr-Ahrweiler",
  description:
    "studiø37 ist das Boutique-Studio für Reformer Pilates in Bad Neuenahr-Ahrweiler. Kontrolliertes Ganzkörpertraining für Kraft, Haltung, Beweglichkeit und Körpergefühl.",
  url: "https://studio37-badneuenahr.de",
  address: {
    street: "Poststraße 37",
    zip: "53474",
    city: "Bad Neuenahr-Ahrweiler",
    region: "Rheinland-Pfalz",
    country: "DE",
  },
  phoneDisplay: "02641 396 32 31",
  phoneHref: "+4926413963231",
  email: "hallo@studio37-badneuenahr.de",
  hoursNote: "Kurszeiten nach Vereinbarung — Termine unter der Woche und samstags möglich.",
  bookingUrl: "https://www.eversports.de/scl/koerpernahr",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Poststra%C3%9Fe+37%2C+53474+Bad+Neuenahr-Ahrweiler",
} as const;

export const navItems = [
  { label: "Studio", href: "#studio" },
  { label: "Reformer Pilates", href: "#reformer-pilates" },
  { label: "Angebote", href: "#angebote" },
  { label: "Ansatz", href: "#ansatz" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

export const cta = {
  primary: "Probestunde anfragen",
  secondary: "Reformer Pilates entdecken",
  tertiary: "Studio kennenlernen",
};

export const hero = {
  kicker: "Reformer Pilates · Bad Neuenahr-Ahrweiler",
  headline: "Bewegung, die Haltung annimmt.",
  sub: "studiø37 verbindet präzises Reformer-Training mit ruhiger Ästhetik — für mehr Kraft, Beweglichkeit und ein Körpergefühl, das bleibt.",
  trust: [
    "Poststraße 37, Bad Neuenahr-Ahrweiler",
    "Training am Pilates Reformer",
    "Einzeltraining & kleine Gruppen",
    "Für Einsteiger:innen und Fortgeschrittene",
  ],
};

export const intro = {
  kicker: "Studio",
  heading: "Kein lautes Studio. Kein beliebiges Training.",
  lead:
    "studiø37 ist kein Fitnessstudio im klassischen Sinn. Kein Spiegelsaal, keine Musik auf voller Lautstärke, kein Kurs für alle gleichermaßen. Stattdessen: ein Raum für Bewegung, die etwas bewirkt.",
  paragraphs: [
    "Im Zentrum steht der Pilates Reformer — ein Gerät, das Bewegung führt, statt sie dem Zufall zu überlassen. Jede Übung wird auf den Körper abgestimmt, der sie ausführt. Das unterscheidet studiø37 von Gruppenkursen, in denen alle dasselbe Programm absolvieren, unabhängig von Erfahrung oder Ausgangslage.",
    "Wer zu uns kommt, sucht selten den nächsten Trend. Meist sind es Menschen, die spüren wollen, was sie tun — und die Wert auf ein Training legen, das genauso durchdacht ist wie der Rest ihres Alltags.",
  ],
};

export const reformerExplainer = {
  kicker: "Reformer Pilates",
  heading: "Was Reformer Pilates so wirksam macht",
  lead:
    "Der Pilates Reformer ist ein gefedertes Trainingsgerät mit beweglichem Wagen, Riemen und verstellbarem Widerstand. Er macht sichtbar, was im klassischen Training oft verborgen bleibt: wie eine Bewegung tatsächlich beginnt, geführt wird und endet.",
  points: [
    {
      title: "Geführte Bewegung",
      description:
        "Der Wagen gibt eine klare Bahn vor. Das schult Koordination und sorgt dafür, dass jede Bewegung sauber und kontrolliert bleibt — auch bei komplexeren Übungen.",
    },
    {
      title: "Kontrollierter Widerstand",
      description:
        "Federn statt Gewichte: Der Widerstand lässt sich fein dosieren. So arbeitet der Körper stets im passenden Bereich zwischen Kraftaufbau und Schonung.",
    },
    {
      title: "Tiefe Muskulatur",
      description:
        "Reformer-Übungen aktivieren gezielt die tiefliegende Rumpf- und Stützmuskulatur — die Basis für Haltung, Stabilität und Bewegungsökonomie im Alltag.",
    },
    {
      title: "Haltung & Stabilität",
      description:
        "Durch die Führung des Geräts lässt sich Fehlhaltung früh korrigieren. Wiederholtes, präzises Training verändert, wie der Körper sich im Alltag trägt.",
    },
    {
      title: "Kraft ohne Überlastung",
      description:
        "Der gefederte Widerstand schont Gelenke und Sehnen. Kraftaufbau geschieht kontrolliert — ideal auch nach Verletzungen oder Trainingspausen.",
    },
    {
      title: "Für jedes Level",
      description:
        "Jede Übung lässt sich in Widerstand, Tempo und Ausführung anpassen. Einsteiger:innen und erfahrene Trainierende arbeiten am selben Gerät — auf ihrem eigenen Niveau.",
    },
  ],
};

export const trainingApproach = {
  kicker: "Ansatz",
  heading: "Nicht schneller. Nicht lauter. Präziser.",
  lead:
    "studiø37 folgt keinem Fitness-Trend. Der Ansatz orientiert sich an dem, was Bewegung langfristig wirksam macht: Kontrolle statt Tempo, Qualität statt Wiederholungszahl.",
  principles: [
    {
      title: "Atmung",
      description: "Jede Bewegung beginnt mit dem Atem — er strukturiert Tempo und Anstrengung.",
    },
    {
      title: "Kontrolle",
      description: "Bewegung wird geführt, nicht durchgezogen. Präzision vor Wiederholung.",
    },
    {
      title: "Haltung",
      description: "Eine stabile Ausgangsposition ist die Voraussetzung für jede Übung.",
    },
    {
      title: "Kraft",
      description: "Aufbau geschieht dosiert und nachvollziehbar, nicht auf Kosten der Form.",
    },
    {
      title: "Beweglichkeit",
      description: "Gelenke und Faszien werden im vollen, aber sicheren Bewegungsradius trainiert.",
    },
    {
      title: "Körperbewusstsein",
      description: "Wer versteht, was er tut, trainiert nachhaltiger — über das Studio hinaus.",
    },
  ],
};

export type Offer = {
  title: string;
  description: string;
  meta: string;
  price: string;
};

export const offers: Offer[] = [
  {
    title: "Reformer Pilates Einzeltraining",
    description:
      "Individuell abgestimmtes Training am Reformer — für gezielten Aufbau von Kraft, Haltung und Beweglichkeit.",
    meta: "50 Min · 1:1",
    price: "Preis auf Anfrage",
  },
  {
    title: "Reformer Pilates Kleingruppe",
    description:
      "Training in kleinen Gruppen mit persönlicher Anleitung — konzentriert, aber nicht anonym.",
    meta: "50 Min · max. 4 Personen",
    price: "Preis auf Anfrage",
  },
  {
    title: "Einstieg & Grundlagen",
    description:
      "Der Auftakt für alle, die den Reformer neu kennenlernen — Bewegungsgrundlagen, Gerätesicherheit, erstes Körpergefühl.",
    meta: "50 Min · Einzeltermin",
    price: "Preis auf Anfrage",
  },
  {
    title: "Haltung & Stabilität",
    description:
      "Fokustraining für einen aufgerichteten, stabilen Oberkörper — besonders geeignet bei sitzender Alltagsbelastung.",
    meta: "50 Min · 1:1 oder Kleingruppe",
    price: "Preis auf Anfrage",
  },
  {
    title: "Mobility & Beweglichkeit",
    description:
      "Gezielte Arbeit an Gelenkfreiheit und Bewegungsradius — für mehr Leichtigkeit in Alltag und Sport.",
    meta: "50 Min · 1:1 oder Kleingruppe",
    price: "Preis auf Anfrage",
  },
  {
    title: "Präventionstraining",
    description:
      "Struktureller Aufbau zur Vorbeugung von Beschwerden — mit Erfahrung aus therapeutischer Praxis, aber klar trainingsorientiert.",
    meta: "50 Min · 1:1",
    price: "Preis auf Anfrage",
  },
];

export const offersNote =
  "Preise und Paketstrukturen werden aktuell final abgestimmt und in Kürze ergänzt. Bis dahin nennen wir Ihnen alle Konditionen gerne persönlich.";

export const whyStudio37 = {
  kicker: "Warum studiø37",
  heading: "Ein Studio, das sich Zeit nimmt",
  points: [
    {
      title: "Boutique statt Massenbetrieb",
      description: "Kleine Gruppen, echte Aufmerksamkeit — kein Training von der Stange.",
    },
    {
      title: "Präzises Reformer-Equipment",
      description: "Hochwertige Geräte, sauber gewartet, für exakte und sichere Bewegungsführung.",
    },
    {
      title: "Persönliche Betreuung",
      description: "Training wird beobachtet, korrigiert und weiterentwickelt — nicht nur angeleitet.",
    },
    {
      title: "Ruhige Studioatmosphäre",
      description: "Helle Räume, klare Ästhetik, kein Fitnessstudio-Lärm.",
    },
    {
      title: "Mitten in Bad Neuenahr-Ahrweiler",
      description: "Zentral gelegen in der Poststraße — gut erreichbar, unaufdringlich im Stadtbild.",
    },
    {
      title: "Von der Bühne geprägt",
      description: "Inhaber Dayan tanzte als Profitänzer auf internationalen Bühnen — diese Erfahrung mit Präzision, Ausdruck und Körperspannung prägt den Anspruch an jedes Training bis heute.",
    },
  ],
};

export const studioExperience = {
  kicker: "Atmosphäre",
  heading: "Ein Raum, der zur Ruhe kommen lässt",
  lead:
    "Kein Massenkurs-Gefühl, keine Wartezeiten an vollen Geräten. studiø37 ist so gestaltet, dass Konzentration möglich wird — für die Übung und für sich selbst.",
  points: [
    "Helle, reduzierte Trainingsflächen ohne visuelle Unruhe",
    "Reformer-Geräte mit ausreichend Abstand zueinander",
    "Kleine Trainingsgruppen statt voller Kursräume",
    "Aufmerksamkeit, die dem Training gilt — nicht der Uhr",
    "Ein guter Espresso wartet immer auf Sie — Dayans kleine Leidenschaft nebenbei",
  ],
};

export const process = {
  kicker: "Ablauf",
  heading: "Der Einstieg bei studiø37",
  steps: [
    {
      number: "01",
      title: "Kontakt aufnehmen",
      description: "Per Telefon, E-Mail oder Kontaktformular — unkompliziert und unverbindlich.",
    },
    {
      number: "02",
      title: "Probestunde vereinbaren",
      description: "Ein erster Termin, um den Reformer und das Studio kennenzulernen.",
    },
    {
      number: "03",
      title: "Studio kennenlernen",
      description: "Kurzes Gespräch zu Zielen, Vorerfahrung und aktuellem Trainingsstand.",
    },
    {
      number: "04",
      title: "Passend einsteigen",
      description: "Training auf dem eigenen Niveau — als Einzeltraining oder in der Kleingruppe.",
    },
    {
      number: "05",
      title: "Kontinuierlich aufbauen",
      description: "Kraft, Haltung und Beweglichkeit entwickeln sich über regelmäßiges, präzises Training.",
    },
  ],
};

export type TestimonialPlaceholder = {
  placeholder: true;
  role: string;
};

export const testimonials = {
  kicker: "Stimmen",
  heading: "Was Kund:innen berichten",
  note: "Hinweis: Diese Website enthält aktuell noch keine veröffentlichten Kundenstimmen. Die folgenden Karten sind Platzhalter für echte, freigegebene Erfahrungsberichte.",
  items: [
    { placeholder: true, role: "Reformer-Einzeltraining" },
    { placeholder: true, role: "Kleingruppentraining" },
    { placeholder: true, role: "Einstieg & Grundlagen" },
  ] satisfies TestimonialPlaceholder[],
};

export const contact = {
  kicker: "Kontakt",
  heading: "Probestunde anfragen",
  lead:
    "Schreiben Sie uns, rufen Sie an oder nutzen Sie das Formular — wir melden uns zeitnah mit einem passenden Termin für Ihre Probestunde am Reformer.",
};

export const footer = {
  description:
    "studiø37 ist das Boutique-Studio für Reformer Pilates in Bad Neuenahr-Ahrweiler — kontrolliertes Training für Kraft, Haltung und Beweglichkeit.",
  legalLinks: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.zip,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: "Bad Neuenahr-Ahrweiler",
  sameAs: [],
};
