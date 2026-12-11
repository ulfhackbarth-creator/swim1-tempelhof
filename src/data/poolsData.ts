import type { LucideIcon } from "lucide-react";
import { Building2, CalendarClock, Gauge, Landmark, LayoutGrid, RefreshCw } from "lucide-react";
import beckenGrunewald from "@/assets/standorte/becken-berlin-grunewald.jpg";
import beckenKoeln from "@/assets/standorte/becken-koeln-vingst.jpg";
import beckenTempelhof from "@/assets/standorte/becken-berlin-tempelhof.jpg";
import tempelhofUebersicht from "@/assets/technik/tempelhof-uebersicht.jpg";

/**
 * Bereich „Für Bäder und Immobilien“: eine Seite mit vier Boxen, je eine pro Zielgruppe.
 * Ein Klick auf eine Box zeigt darunter die Details. Die Auswahl steht als Anker in der Adresse (/pools#fonds).
 * Alle Texte stehen hier, die Seite selbst ist nur Gerüst.
 * Fläche und Laufzeit sind die Eckwerte aus dem Einseiter für Entwickler. Ändern sie sich dort, hier mitziehen.
 */

export const POOLS_START = "/pools";
export const POOLS_TECHNIK = "/pools/technik";
/** Kontaktformular mit vorgewähltem Thema „Bäder & Immobilien“. */
export const POOLS_KONTAKT = "/kontakt?thema=pools";

export type PoolsSlug = "betreiber" | "revitalisierung" | "projektentwickler" | "fonds";

export interface PoolsAngebot {
  titel: string;
  text: string;
  punkte: string[];
  link?: { label: string; to: string };
}

export interface PoolsSeite {
  /** Zugleich der Anker in der Adresse: /pools#<slug>. */
  slug: PoolsSlug;
  pfad: string;
  /** Symbol und Name für die Leiste im Kopf, kurz für schmale Bildschirme. */
  Icon: LucideIcon;
  nav: string;
  navKurz: string;
  /** Box auf der Übersicht: Zielgruppe fett, darunter Stichwort und ein Satz. */
  zielgruppe: string;
  stichwort: string;
  satz: string;
  /** Kopf des Detailbereichs. */
  ueberschrift: string;
  einleitung: string;
  bild: { src: string; alt: string; unterschrift: string };
  angeboteText: string;
  angebote: PoolsAngebot[];
  eckwerte?: { wert: string; text: string }[];
  /** Zeigt den Block „Wer macht was“ (Eigentümer baut, SWIM1 betreibt). */
  rollen?: boolean;
  vorteileTitel: string;
  vorteileText: string;
  vorteile: { titel: string; text: string }[];
  schritte: { titel: string; text: string }[];
  hinweis?: string;
  kontaktTitel: string;
  kontaktText: string;
}

const eckwerte = [
  { wert: "450–550 m²", text: "Mietfläche im Erd- oder Untergeschoss" },
  { wert: "15–20 Jahre", text: "feste Laufzeit plus Optionen" },
  { wert: "7 Tage", text: "Betrieb pro Woche" },
];

const schritteProjekt = [
  { titel: "Erstgespräch", text: "Projekt, Lage und Zeitplan." },
  { titel: "Machbarkeit", text: "Lage im Grundriss, Lasten, Technik, Kostenrahmen." },
  { titel: "Absichtserklärung", text: "Das Becken kommt in die Genehmigungsplanung." },
  { titel: "Mietvertrag", text: "Laufzeit, Miete, Schnittstellen." },
  { titel: "Eröffnung", text: "SWIM1 stattet aus und startet die Kurse." },
];

const hinweisEinseiter =
  "Den Flächen- und Technikbedarf im Detail nennt unser Einseiter für Entwickler und Eigentümer. Wir senden ihn auf Anfrage.";

/** Wer macht was, wenn SWIM1 als Mieter in ein Objekt einzieht. */
export const poolsRollen = {
  eigentuemer: {
    titel: "Sie bauen und vermieten",
    punkte: [
      "Rohbau und Becken",
      "Wasseraufbereitung und Lüftung",
      "Haustechnik und Sanitär",
      "Refinanzierung über eine langfristige Miete",
    ],
  },
  swim1: {
    titel: "SWIM1 stattet aus und betreibt",
    punkte: [
      "Ausstattung und Personal",
      "Kursprogramm und Marke",
      "Digitale Buchung und Wartelisten",
      "Betrieb an sieben Tagen",
    ],
  },
};

export const poolsSeiten: PoolsSeite[] = [
  {
    slug: "betreiber",
    pfad: `${POOLS_START}#betreiber`,
    Icon: CalendarClock,
    nav: "Bäder & Betreiber",
    navKurz: "Betreiber",
    zielgruppe: "Bäder & Betreiber",
    stichwort: "Miete & Betrieb",
    satz: "Wir mieten freie Wasserzeiten für unsere Kurse oder übernehmen den ganzen Betrieb.",
    ueberschrift: "Ihr Bad hat freie Zeiten. Wir bringen die Kurse.",
    einleitung:
      "SWIM1 mietet Wasserzeiten stundenweise oder übernimmt den Betrieb Ihres Bades komplett. Mit eigenem Kursprogramm, eigenem Team und einem festen Ansprechpartner.",
    bild: {
      src: beckenGrunewald,
      alt: "Schwimmbecken mit Säulen und Fensterfront am Standort Berlin-Grunewald",
      unterschrift: "Kursbecken am Standort Berlin-Grunewald",
    },
    angeboteText: "Vom einzelnen Zeitfenster bis zum ganzen Bad.",
    angebote: [
      {
        titel: "Wasserzeiten mieten",
        text: "Wir mieten feste Zeitfenster in Ihrem Bad, stundenweise und regelmäßig. Ihr Betrieb läuft weiter wie bisher.",
        punkte: [
          "Feste Zeiten pro Woche",
          "Eigene Trainer, eigene Buchung",
          "Auch einzelne Nachmittage oder Wochenenden",
        ],
      },
      {
        titel: "Betrieb komplett übernehmen",
        text: "Wir übernehmen den gesamten Betrieb mit unserem Betriebs- und Kursmodell. Sie haben einen festen Ansprechpartner.",
        punkte: [
          "Kursplanung, Trainerteam und Badeaufsicht",
          "Digitale Buchung und Wartelisten",
          "Untervermietung an Ihre Bestandsmieter möglich",
        ],
      },
      {
        titel: "Kurse für jede Zielgruppe",
        text: "Je nach Becken und Lage stellen wir das passende Programm zusammen.",
        punkte: ["Baby- und Kinderschwimmen", "Schwimmkurse für Erwachsene", "Aquafitness, Reha- und Präventionssport"],
      },
    ],
    vorteileTitel: "Was Ihr Bad davon hat.",
    vorteileText: "Mehr Nutzung, weniger Aufwand.",
    vorteile: [
      { titel: "Mehr Auslastung", text: "Aus freien Zeiten werden belegte Zeiten." },
      { titel: "Ein Ansprechpartner", text: "Ein Partner statt vieler einzelner Mieter." },
      { titel: "Weniger Aufwand", text: "Kurse, Buchung und Kundenkontakt laufen über uns." },
      { titel: "Mehr Leben im Haus", text: "Familien aus der Umgebung kommen jede Woche wieder." },
    ],
    schritte: [
      { titel: "Erstgespräch", text: "Becken, freie Zeiten und Ziele." },
      { titel: "Besichtigung", text: "Becken, Umkleiden und Zugang ansehen." },
      { titel: "Angebot", text: "Wasserzeiten mieten oder Betrieb übernehmen." },
      { titel: "Start", text: "Kurse einrichten und buchbar machen." },
    ],
    kontaktTitel: "Freie Zeiten im Becken?",
    kontaktText: "Im ersten Gespräch klären wir Becken, Zeiten und Modell.",
  },
  {
    slug: "revitalisierung",
    pfad: `${POOLS_START}#revitalisierung`,
    Icon: RefreshCw,
    nav: "Revitalisierung",
    navKurz: "Revitalisierung",
    zielgruppe: "Pflegeheime & Krankenhäuser",
    stichwort: "Revitalisierung",
    satz: "Wir nehmen stillgelegte und private Becken wieder in Betrieb.",
    ueberschrift: "Ihr Becken steht still. Wir bringen es wieder in Betrieb.",
    einleitung:
      "Ob im Pflegeheim, im Krankenhaus oder im privaten Haus: SWIM1 prüft Becken und Technik, nimmt das Bad wieder in Betrieb und füllt es mit Kursen.",
    bild: {
      src: beckenKoeln,
      alt: "Schwimmbecken am geplanten Standort Köln-Vingst",
      unterschrift: "Becken am geplanten Standort Köln-Vingst",
    },
    angeboteText: "Von der Bestandsaufnahme bis zum laufenden Kursbetrieb.",
    angebote: [
      {
        titel: "Private und stillgelegte Bäder",
        text: "Wir nehmen Becken wieder in Betrieb, die lange nicht genutzt wurden. Am Anfang steht die Bestandsaufnahme.",
        punkte: [
          "Becken, Wasseraufbereitung und Lüftung prüfen",
          "Aufwand für den Neustart einschätzen",
          "Betriebskonzept für das Bad",
        ],
      },
      {
        titel: "Bäder in Pflegeheimen und Krankenhäusern",
        text: "Bewegungs- und Therapiebäder, die im Alltag des Hauses wenig genutzt werden, öffnen wir für Kurse.",
        punkte: [
          "Kurse im warmen Wasser",
          "Zeiten für Ihr Haus bleiben möglich",
          "Ein fester Ansprechpartner für den Betrieb",
        ],
      },
      {
        titel: "Technik erneuern",
        text: "Fehlt Technik oder ist sie veraltet, planen wir die Erneuerung mit. SWIM1 Berlin entwickelt modulare Technik für Lehr- und Therapiebäder.",
        punkte: ["Wasseraufbereitung nach DIN 19643", "Lüftung mit Wärmerückgewinnung", "Mess- und Regeltechnik"],
        link: { label: "Zu Technik & Engineering", to: POOLS_TECHNIK },
      },
    ],
    vorteileTitel: "Was Ihr Haus davon hat.",
    vorteileText: "Aus einem stillen Becken wird ein Angebot.",
    vorteile: [
      { titel: "Das Becken wird genutzt", text: "Statt Leerstand gibt es wieder Betrieb." },
      { titel: "Angebot im eigenen Haus", text: "Bewegung im Wasser, auch für Bewohner und Patienten." },
      { titel: "Kein eigener Badbetrieb", text: "Kurse, Buchung und Organisation übernimmt SWIM1." },
      { titel: "Offen für die Nachbarschaft", text: "Kurse bringen Familien und Ältere aus der Umgebung ins Haus." },
    ],
    schritte: [
      { titel: "Erstgespräch", text: "Becken, Haus und Ziele." },
      { titel: "Bestandsaufnahme", text: "Becken und Technik vor Ort ansehen." },
      { titel: "Konzept", text: "Aufwand, Betriebsmodell und Zeitplan." },
      { titel: "Neustart", text: "Technik instand setzen und Anlage prüfen." },
      { titel: "Kursbetrieb", text: "SWIM1 startet die Kurse." },
    ],
    kontaktTitel: "Ein Becken, das wieder laufen soll?",
    kontaktText: "Im ersten Gespräch klären wir Zustand, Nutzung und nächste Schritte.",
  },
  {
    slug: "projektentwickler",
    pfad: `${POOLS_START}#projektentwickler`,
    Icon: Building2,
    nav: "Projektentwickler",
    navKurz: "Entwickler",
    zielgruppe: "Projekt­entwickler",
    stichwort: "Ankermieter",
    satz: "Wir ziehen als langfristiger Ankermieter in Ihr Objekt ein.",
    ueberschrift: "Ein Lehrschwimmbad für Ihr Projekt.",
    einleitung:
      "Im Bestand oder im Neubau: Sie bauen die Fläche mit Becken und Technik und refinanzieren den Ausbau über eine langfristige Miete. SWIM1 zieht als Ankermieter ein, stattet aus und betreibt.",
    bild: {
      src: beckenTempelhof,
      alt: "Visualisierung eines aufgestellten Schwimmbeckens mit Treppe und Lüftungskanal an der Decke",
      unterschrift: "Visualisierung: geplantes Becken in Berlin-Tempelhof",
    },
    angeboteText: "Ein Bad als fester Baustein Ihres Projekts.",
    eckwerte,
    angebote: [
      {
        titel: "Becken ins Objekt integrieren",
        text: "Ein Lehrschwimmbad passt in Bestandsflächen und in Neubauten. Wir bringen die Anforderungen früh in Ihre Planung ein.",
        punkte: [
          "Bestand umnutzen, zum Beispiel frühere Handelsflächen",
          "Im Neubau von Anfang an einplanen",
          "Fläche, Lasten und Technik früh klären",
        ],
        link: { label: "Zu Technik & Engineering", to: POOLS_TECHNIK },
      },
      {
        titel: "SWIM1 als Ankermieter",
        text: "SWIM1 bindet sich für 15 bis 20 Jahre an den Standort. Der Ausbau refinanziert sich über die Miete: ein zusätzlicher Ertrag für Ihr Projekt.",
        punkte: [
          "Feste Laufzeit plus Optionen",
          "Ein eingebautes Bad zieht nicht weiter",
          "Betrieb, Ausstattung, Marke und Kursbuchung von SWIM1",
        ],
      },
    ],
    rollen: true,
    vorteileTitel: "Was das Bad Ihrem Projekt bringt.",
    vorteileText: "Vier Gründe für ein Bad im Objekt.",
    vorteile: [
      { titel: "Frequenz an sieben Tagen", text: "Familien kommen jede Woche wieder." },
      { titel: "Langer Mieter, hohe Bindung", text: "Ein eingebautes Bad zieht nicht nach fünf Jahren weiter." },
      { titel: "Alleinstellung im Quartier", text: "Wasserflächen sind knapp, Schwimmkurse gefragt." },
      {
        titel: "Mehrwert fürs ganze Haus",
        text: "Das Bad stärkt Wohnen, Gesundheit und Nahversorgung unter einem Dach.",
      },
    ],
    schritte: schritteProjekt,
    hinweis: hinweisEinseiter,
    kontaktTitel: "Ein Bad für Ihr nächstes Projekt?",
    kontaktText: "Sprechen wir früh. Im ersten Gespräch klären wir Projekt, Lage und Zeitplan.",
  },
  {
    slug: "fonds",
    pfad: `${POOLS_START}#fonds`,
    Icon: Landmark,
    nav: "Fonds & Investoren",
    navKurz: "Fonds",
    zielgruppe: "Fonds & Investoren",
    stichwort: "Hallenbau & Rendite",
    satz: "Sie bauen mit Partnern neue Schwimmhallen, wir mieten langfristig und betreiben sie.",
    ueberschrift: "Rendite aus einem Betrieb, der läuft.",
    einleitung:
      "Für Fonds und Investoren: Sie bauen mit Partnern neue Schwimmhallen, SWIM1 mietet sie für 15 bis 20 Jahre und betreibt sie. Die Rendite trägt ein Kursmodell, das unter der Marke WellenFlitzer an fünf Standorten in Berlin läuft, und eine Nachfrage, die bleibt.",
    bild: {
      src: tempelhofUebersicht,
      alt: "Visualisierung der geplanten Anlage in Berlin-Tempelhof von oben: Becken, Umkleiden und Technikraum mit Filtern",
      unterschrift: "Visualisierung: geplante Anlage in Berlin-Tempelhof",
    },
    angeboteText: "Neue Hallen, ein Mieter für die ganze Laufzeit.",
    // Quelle der Prozentzahl: DLRG/forsa-Umfrage zur Schwimmfähigkeit 2022 (Anteil der Kinder im Grundschulalter ohne Schwimmfähigkeit).
    eckwerte: [
      { wert: "15–20 Jahre", text: "feste Mietlaufzeit plus Optionen" },
      { wert: "5 Standorte", text: "laufen heute in Berlin (WellenFlitzer)" },
      { wert: "20 %", text: "der Kinder im Grundschulalter können nicht schwimmen (DLRG/forsa 2022)" },
    ],
    angebote: [
      {
        titel: "Hallenbau mit Partnern",
        text: "Sie investieren in eine neue Schwimmhalle, als eigenes Gebäude oder als Teil eines Objekts. Planung und Technik entstehen mit Partnern, SWIM1 bringt die Anforderungen aus dem Betrieb von Anfang an ein.",
        punkte: [
          "Eigene Halle oder Bad im Objekt",
          "450 bis 550 m² je Lehrschwimmbad",
          "Betriebsanforderungen ab der ersten Planung",
        ],
        link: { label: "Zu Technik & Engineering", to: POOLS_TECHNIK },
      },
      {
        titel: "Rendite aus der Miete",
        text: "SWIM1 mietet die Halle für 15 bis 20 Jahre und betreibt sie an sieben Tagen in der Woche. Sie erhalten die Miete, Betrieb und Personal liegen bei uns.",
        punkte: [
          "Feste Laufzeit plus Optionen",
          "Ein Mieter für das ganze Bad",
          "Team, Kursprogramm und Buchung von SWIM1",
        ],
      },
    ],
    rollen: true,
    vorteileTitel: "Was die Rendite trägt.",
    vorteileText: "Ein bewährtes Modell, eine Nachfrage, die bleibt, und ein Mieter mit langer Bindung.",
    // Quelle der Bäderzahl: DGfdB, 6.717 Bäder im Jahr 2000, 5.967 im Jahr 2020.
    vorteile: [
      {
        titel: "Bewährtes Betriebsmodell",
        text: "Kursprogramm, Team und Buchung laufen heute an fünf Standorten in Berlin.",
      },
      {
        titel: "Nachfrage, die bleibt",
        text: "Von 2000 bis 2020 sind rund 750 Bäder weggefallen (DGfdB), Kursplätze sind knapp.",
      },
      {
        titel: "Lange feste Laufzeit",
        text: "15 bis 20 Jahre, dazu Optionen. Ein eingebautes Bad zieht nicht nach fünf Jahren weiter.",
      },
      {
        titel: "Wiederholbar",
        text: "Dasselbe Konzept passt an weitere Standorte, ein Partner für das ganze Portfolio.",
      },
    ],
    schritte: schritteProjekt,
    hinweis: hinweisEinseiter,
    kontaktTitel: "Eine Schwimmhalle für Ihr Portfolio?",
    kontaktText: "Im ersten Gespräch klären wir Objekt, Lage und Zeitplan.",
  },
];

/** Leiste im Kopf des Bereichs: Übersicht, die vier Zielgruppen (Anker auf der Übersicht), Technik. */
export const poolsNavigation: { pfad: string; label: string; kurz: string; Icon: LucideIcon }[] = [
  { pfad: POOLS_START, label: "Übersicht", kurz: "Übersicht", Icon: LayoutGrid },
  ...poolsSeiten.map((s) => ({ pfad: s.pfad, label: s.nav, kurz: s.navKurz, Icon: s.Icon })),
  { pfad: POOLS_TECHNIK, label: "Technik & Engineering", kurz: "Technik", Icon: Gauge },
];
