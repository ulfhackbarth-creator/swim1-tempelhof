/**
 * Zentrale Standort-Datenquelle für swim1.de.
 *
 * Alle Listen (Kopfzeile, Startseite, Kursseiten, Standort-Übersicht, Fußzeile)
 * lesen von hier. Ein Standort wird über das Feld `aktiv` ein- oder ausgeblendet:
 *
 *   aktiv: true   → erscheint in allen Listen
 *   aktiv: false  → erscheint in keiner Liste; die Seite bleibt per Direktlink
 *                   erreichbar, ist aber für Suchmaschinen gesperrt (noindex)
 *
 * `modus` steuert, was Besucher am Standort tun können:
 *
 *   "warteliste"  → Eintrag in die Warteliste (Standort noch nicht eröffnet)
 *   "buchung"     → Direktbuchung im Buchungsportal (buchen.wellenflitzer.com)
 */

/* ─── Marke ─── */

export type Marke = "swim1" | "wellenflitzer";

/**
 * Schalter für das spätere Umbranden der WellenFlitzer-Standorte.
 * Reihenfolge der Umstellung: "wellenflitzer" → "wellenflitzer-by-swim1" → "swim1".
 * Der Wert wirkt auf alle Labels, Seitentitel und den Hinweissatz.
 */
export type WellenflitzerMarkenstufe = "wellenflitzer" | "wellenflitzer-by-swim1" | "swim1";
export const WELLENFLITZER_MARKENSTUFE = "wellenflitzer" as WellenflitzerMarkenstufe;

const markenLabelJeStufe: Record<WellenflitzerMarkenstufe, string> = {
  wellenflitzer: "WellenFlitzer",
  "wellenflitzer-by-swim1": "WellenFlitzer by SWIM1",
  swim1: "SWIM1",
};

/** Anzeigename der Marke eines Standorts, z. B. für Labels und Seitentitel. */
export const markenLabel = (marke: Marke): string =>
  marke === "swim1" ? "SWIM1" : markenLabelJeStufe[WELLENFLITZER_MARKENSTUFE];

/** Hinweissatz über den WellenFlitzer-Karten. Entfällt, sobald die Standorte SWIM1 heißen. */
export const wellenflitzerHinweis: string | null =
  WELLENFLITZER_MARKENSTUFE === "swim1"
    ? null
    : `${markenLabelJeStufe[WELLENFLITZER_MARKENSTUFE]} ist unser Konzept für kleine, lokale Pools – Schwimmkurse direkt in deiner Nähe.`;

/* ─── Kurse ─── */

export type KursKey =
  | "babyschwimmen"
  | "eltern-kind-kurse"
  | "seepferdchen"
  | "seepferdchen-privat"
  | "bronze"
  | "silber"
  | "gold"
  | "jugendkurs"
  | "ferienintensivkurse"
  | "anfaengerschwimmen"
  | "technik"
  | "woman-only"
  | "intensivkurs-erwachsene"
  | "aquafitness"
  | "aquareha";

export type KursBereich = "wassergewoehnung" | "kinderschwimmen" | "erwachsene" | "fitness" | "reha";

export const kurseJeBereich: Record<KursBereich, KursKey[]> = {
  wassergewoehnung: ["babyschwimmen", "eltern-kind-kurse"],
  kinderschwimmen: [
    "seepferdchen",
    "seepferdchen-privat",
    "bronze",
    "silber",
    "gold",
    "jugendkurs",
    "ferienintensivkurse",
  ],
  erwachsene: ["anfaengerschwimmen", "technik", "woman-only", "intensivkurs-erwachsene"],
  fitness: ["aquafitness"],
  reha: ["aquareha"],
};

/** Kurs-Kategorien im Buchungsportal (Kutego). `null` = dort nicht angeboten. */
export const kutegoKategorie: Record<KursKey, number | null> = {
  babyschwimmen: 21288,
  "eltern-kind-kurse": 21289,
  seepferdchen: 20994,
  "seepferdchen-privat": 21290,
  bronze: 21291,
  silber: 21292,
  gold: 21582,
  jugendkurs: 27159,
  ferienintensivkurse: 21967,
  anfaengerschwimmen: 21207,
  technik: 22637,
  "woman-only": 24170,
  // Intensivkurse für Erwachsene stehen im Buchungsportal in derselben Kategorie wie die Ferienintensivkurse.
  "intensivkurs-erwachsene": 21967,
  aquafitness: 21499,
  aquareha: null,
};

/** Wandelt einen Kursnamen ("Eltern-Kind-Kurse", "Anfängerschwimmen") in den Kurs-Schlüssel um. */
export const kursKeyVonName = (name: string): KursKey | null => {
  const key = name
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/\s+/g, "-");
  return key in kutegoKategorie ? (key as KursKey) : null;
};

/* ─── Standorte ─── */

export type Modus = "warteliste" | "buchung";

export interface Standort {
  slug: string;
  /** Anzeigename, z. B. "Berlin-Grunewald" */
  name: string;
  /** Zweite Zeile, z. B. Center oder Gebäude */
  center: string;
  address: string;
  route: string;
  /** In Listen sichtbar? `false` blendet den Standort aus, ohne ihn zu löschen. */
  aktiv: boolean;
  marke: Marke;
  modus: Modus;
  /** Kurzer Statushinweis auf der Karte, z. B. "Eröffnung 2027" */
  hinweis?: string;
  features: string[];
  /** Standort-ID im Buchungsportal (nur Modus "buchung") */
  kutegoStandortId?: number;
  /**
   * Kurse, die an diesem Standort buchbar sind (nur Modus "buchung").
   * Stand der Liste: 09.12.2026, geprüft gegen die Termine im Buchungsportal.
   */
  kurse?: KursKey[];
}

export const alleStandorte: Standort[] = [
  /* ── SWIM1 ── */
  {
    slug: "berlin-tempelhof",
    name: "Berlin-Tempelhof",
    center: "Tempelhofer Hafen",
    address: "Tempelhofer Damm 227, 12099 Berlin",
    route: "/standorte/berlin-tempelhof",
    aktiv: true,
    marke: "swim1",
    modus: "warteliste",
    hinweis: "Eröffnung 2027",
    features: ["U6-Anbindung", "Parkplätze", "Alle Kurse"],
  },
  {
    slug: "koeln-vingst",
    name: "Köln-Vingst",
    center: "Schwimmbad in Köln-Vingst",
    address: "Burgstraße 74, 51103 Köln",
    route: "/standorte/koeln-vingst",
    aktiv: true,
    marke: "swim1",
    modus: "warteliste",
    hinweis: "Start April 2027",
    features: ["Stadtbahn 9", "Alle Kurse"],
  },

  /* ── WellenFlitzer: Direktbuchung ── */
  {
    slug: "berlin-grunewald",
    name: "Berlin-Grunewald",
    center: "Schwimmbad im Berliner Westen",
    address: "Gustav-Freytag-Straße 15 A, 14193 Berlin",
    route: "/standorte/berlin-grunewald",
    aktiv: true,
    marke: "wellenflitzer",
    modus: "buchung",
    features: ["32 °C Wasser", "12-Meter-Becken", "S7 Grunewald"],
    kutegoStandortId: 8473,
    kurse: [
      "babyschwimmen",
      "eltern-kind-kurse",
      "seepferdchen",
      "seepferdchen-privat",
      "bronze",
      "silber",
      "gold",
      "jugendkurs",
      "ferienintensivkurse",
      "anfaengerschwimmen",
      "technik",
      "woman-only",
      "aquafitness",
    ],
  },
  {
    slug: "berlin-weissensee",
    name: "Berlin-Weißensee",
    center: "Park-Klinik Weißensee",
    address: "Schönstraße 80, 13086 Berlin",
    route: "/standorte/berlin-weissensee",
    aktiv: true,
    marke: "wellenflitzer",
    modus: "buchung",
    features: ["30 °C Wasser", "Becken 12 × 5 m", "Parkplätze"],
    kutegoStandortId: 8410,
    kurse: [
      "babyschwimmen",
      "eltern-kind-kurse",
      "seepferdchen",
      "seepferdchen-privat",
      "bronze",
      "silber",
      "anfaengerschwimmen",
      "technik",
      "woman-only",
    ],
  },
  {
    slug: "berlin-heiligensee",
    name: "Berlin-Heiligensee",
    center: "Diakoniezentrum Heiligensee",
    address: "Dambockstraße 70, 13503 Berlin",
    route: "/standorte/berlin-heiligensee",
    aktiv: true,
    marke: "wellenflitzer",
    modus: "buchung",
    features: ["28 °C Wasser", "Parkplätze vor Ort", "S25 Schulzendorf"],
    kutegoStandortId: 10776,
    kurse: ["seepferdchen", "seepferdchen-privat", "bronze", "silber", "anfaengerschwimmen"],
  },
  {
    slug: "berlin-rahnsdorf",
    name: "Berlin-Rahnsdorf",
    center: "Studio fit & feminin",
    address: "Fürstenwalder Allee 318, 12589 Berlin",
    route: "/standorte/berlin-rahnsdorf",
    aktiv: true,
    marke: "wellenflitzer",
    modus: "buchung",
    features: ["29 °C Wasser", "Bus 161 vor der Tür", "Parkplätze"],
    kutegoStandortId: 8556,
    kurse: ["eltern-kind-kurse", "seepferdchen", "seepferdchen-privat", "bronze", "silber", "anfaengerschwimmen"],
  },
  {
    slug: "berlin-karlshorst",
    name: "Berlin-Karlshorst",
    center: "Eigene Schwimmhalle",
    address: "Rheinpfalzallee 3, 10318 Berlin",
    route: "/standorte/berlin-karlshorst",
    aktiv: true,
    marke: "wellenflitzer",
    modus: "buchung",
    features: ["32 °C Wasser", "Becken 8 × 4 m", "Tram M17 · 27 · 37"],
    kutegoStandortId: 10777,
    kurse: [
      "babyschwimmen",
      "eltern-kind-kurse",
      "seepferdchen",
      "seepferdchen-privat",
      "bronze",
      "silber",
      "ferienintensivkurse",
      "anfaengerschwimmen",
      "technik",
      "woman-only",
      "intensivkurs-erwachsene",
    ],
  },

  /* ── Ausgeblendet (zum Wiedereinschalten `aktiv: true` setzen) ── */
  {
    slug: "schwerin",
    name: "Schwerin",
    center: "Schlosspark-Center",
    address: "Marienplatz 5–6, 19053 Schwerin",
    route: "/standorte/schwerin",
    aktiv: false,
    marke: "swim1",
    modus: "warteliste",
    features: ["Warmes Wasser", "Zentrale Lage"],
  },
  {
    slug: "wildau",
    name: "Wildau",
    center: "A10 Center",
    address: "Chausseestr. 1, 15745 Wildau",
    route: "/standorte/wildau",
    aktiv: false,
    marke: "swim1",
    modus: "warteliste",
    features: ["Warmes Wasser", "Parkplätze"],
  },
  {
    slug: "bremen",
    name: "Bremen",
    center: "Roland Center",
    address: "Alter Dorfweg 30-50, 28259 Bremen",
    route: "/standorte/bremen",
    aktiv: false,
    marke: "swim1",
    modus: "warteliste",
    features: ["Warmes Wasser", "Parkplätze"],
  },
  {
    slug: "erlangen",
    name: "Erlangen",
    center: "Weidenweg",
    address: "Weidenweg 1, 91058 Erlangen",
    route: "/standorte/erlangen",
    aktiv: false,
    marke: "swim1",
    modus: "warteliste",
    features: ["Warmes Wasser", "Parkplätze", "Alle Kurse"],
  },
];

/** Standorte, die in Listen erscheinen. */
export const standorte: Standort[] = alleStandorte.filter((s) => s.aktiv);

export const standortVonSlug = (slug: string): Standort | undefined => alleStandorte.find((s) => s.slug === slug);

/**
 * Kurse, die es nur an Standorten mit Direktbuchung gibt.
 * Für Wartelisten-Standorte sind sie nicht angekündigt.
 */
export const nurBuchbareKurse: KursKey[] = [
  "seepferdchen-privat",
  "jugendkurs",
  "woman-only",
  "intensivkurs-erwachsene",
];

/** Gibt es den Kurs an diesem Standort? Wartelisten-Standorte planen das Grundprogramm. */
export const bietetKurs = (s: Standort, kurs: KursKey): boolean =>
  s.modus === "warteliste" ? !nurBuchbareKurse.includes(kurs) : (s.kurse ?? []).includes(kurs);

/** Sichtbare Standorte, an denen es den Kurs gibt. */
export const standorteMitKurs = (kurs: KursKey): Standort[] => standorte.filter((s) => bietetKurs(s, kurs));

/** Sichtbare Standorte, an denen es mindestens einen Kurs des Bereichs gibt. */
export const standorteMitBereich = (bereich: KursBereich): Standort[] =>
  standorte.filter((s) => kurseJeBereich[bereich].some((k) => bietetKurs(s, k)));

/* ─── Buchungslinks ─── */

const BUCHUNG_BASIS = "https://buchen.wellenflitzer.com/iframe/";

/** Direktlink auf die Terminliste eines Kurses an einem Standort. */
export const buchungsLink = (s: Standort, kurs: KursKey): string | null => {
  const kategorie = kutegoKategorie[kurs];
  if (s.modus !== "buchung" || !s.kutegoStandortId || !kategorie || !bietetKurs(s, kurs)) return null;
  return `${BUCHUNG_BASIS}?&module=courses&id=${kategorie}&location=${s.kutegoStandortId}&ia=show`;
};

/** Link auf alle Kurse eines Standorts im Buchungsportal. */
export const standortBuchungsLink = (s: Standort): string | null =>
  s.modus === "buchung" && s.kutegoStandortId ? `${BUCHUNG_BASIS}?module=courses&location=${s.kutegoStandortId}` : null;

/** Meldet einen Klick auf einen Buchungslink an den Google Tag Manager. */
export const meldeBuchungsKlick = (s: Standort, kurs: KursKey | "alle-kurse", herkunft: string): void => {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: "buchung_klick",
    standort: s.slug,
    kurs,
    herkunft,
  });
};
