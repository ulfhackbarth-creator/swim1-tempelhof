// Kursbild wie auf der Startseite (Kurskarte Kinderschwimmen).
import kinderkurs from "@/assets/courses/kinderschwimmen.jpg";
import ansprechpartnerBild from "@/assets/nachfolge/ansprechpartner-nachfolge.jpg";

/**
 * Landingpage „Nachfolge für Schwimmschulen“ (/nachfolge): für Inhaber, die ihre Schwimmschule verkaufen oder übergeben möchten.
 * Aufbau nach dem Muster guter Nachfolge-Seiten: Kernstück sind die Fragen der Inhaber (Team, Familien, Name, Rolle,
 * Preis, Vertraulichkeit) als große Boxen mit je einem Satz. Ein Klick zeigt die Antwort auf derselben Seite.
 * Kein Preis und keine Bewertungsfaktoren, keine Zahlen außer denen, die schon auf der Seite der Schwimmschule stehen.
 * Kontakt per Mail an einen namentlich genannten Ansprechpartner statt über das Kontaktformular.
 * Alle Texte stehen hier, die Seite src/pages/Nachfolge.tsx ist nur Gerüst.
 */

export const NACHFOLGE_START = "/nachfolge";
export const nachfolgeAnsprechpartner = {
  name: "Dominik Mühl",
  aufgabe: "Ihr Ansprechpartner für die Nachfolge",
  mail: "dominik.muehl@swim1.de",
  bild: ansprechpartnerBild,
};

/** Alle Kontaktknöpfe der Seite öffnen eine Mail an den Ansprechpartner. */
export const NACHFOLGE_KONTAKT = `mailto:${nachfolgeAnsprechpartner.mail}?subject=${encodeURIComponent("Nachfolge Schwimmschule")}`;

export const nachfolgeKopf = {
  seitentitel: "Nachfolge für Ihre Schwimmschule: verkaufen oder übergeben | SWIM1",
  vorschauTitel: "Nachfolge für Ihre Schwimmschule | SWIM1",
  kicker: "Nachfolge für Schwimmschulen",
  h1: "Ihre Schwimmschule in gute Hände geben.",
  einleitung:
    "Sie möchten Ihre Schwimmschule verkaufen oder übergeben? SWIM1 führt sie weiter: mit Ihrem Team, für Ihre Familien und in Ihrem Tempo.",
  haken: ["Vertraulich vom ersten Gespräch an", "Ein fester Ansprechpartner", "Übergabe in Ihrem Tempo"],
  bild: {
    src: kinderkurs,
    alt: "Kinder mit Schwimmbrillen in einem Schwimmkurs am Beckenrand",
    unterschrift: "Kinderschwimmkurs",
  },
  knopf: "Vertraulich sprechen",
  sprung: "Ihre Fragen",
  themenTitel: "Was bleibt. Was Sie entscheiden.",
  themenText: "Die Fragen, die sich jede Inhaberin und jeder Inhaber stellt. Ein Klick zeigt die Antwort direkt darunter.",
  ablaufTitel: "So läuft es ab.",
  ablaufText: "In vier Schritten, vertraulich und ohne Druck.",
  erfahrungTitel: "Wer übernimmt.",
  erfahrungText: "SWIM1 kommt aus dem Schwimmschulbetrieb. Unsere Kurse laufen heute an fünf Standorten in Berlin unter der Marke WellenFlitzer.",
  fragenTitel: "Häufige Fragen.",
};

export interface NachfolgeThema {
  /** Zugleich der Anker in der Adresse: /nachfolge#<slug>. */
  slug: string;
  /** Box: Titel fett, darunter ein Satz. */
  titel: string;
  satz: string;
  /** Antwort unter den Boxen: Überschrift, ein Satz, dann bis zu drei Punkte. Ohne Punkte nur Überschrift und Satz. */
  ueberschrift: string;
  einleitung: string;
  punkte?: string[];
}

export const nachfolgeThemen: NachfolgeThema[] = [
  {
    slug: "team",
    titel: "Ihr Team",
    satz: "Ihre Trainerinnen und Trainer machen weiter. Unser Ziel ist, dass Ihr Team bleibt.",
    ueberschrift: "Gute Trainer sind das Wichtigste.",
    einleitung: "Ihr Team kennt die Kinder, die Eltern und das Bad. Deshalb bauen wir darauf auf.",
    punkte: [
      "Wir planen mit Ihrem ganzen Team",
      "Einarbeitung und Vertretung aus einem größeren Team",
      "Das Team erfährt es gemeinsam von Ihnen und uns",
    ],
  },
  {
    slug: "familien",
    titel: "Ihre Familien",
    satz: "Kurse, Gruppen und Wartelisten laufen weiter, ohne Unterbrechung.",
    ueberschrift: "Für die Familien läuft der Kurs weiter.",
    einleitung: "Die Kinder kommen in dieselben Gruppen, zu denselben Zeiten, ins selbe Bad.",
    punkte: [
      "Laufende Kurse und Wartelisten bleiben",
      "Eltern erhalten eine gemeinsame Nachricht von Ihnen und uns",
    ],
  },
  {
    slug: "name",
    titel: "Ihr Name",
    satz: "Ob der Name Ihrer Schwimmschule bleibt, entscheiden wir gemeinsam.",
    ueberschrift: "Ihr Name steht für Vertrauen.",
    einleitung: "Eltern kennen und empfehlen Ihre Schwimmschule unter ihrem Namen. Das nehmen wir ernst.",
    punkte: [
      "Name und Auftritt können bleiben",
      "Ein Wechsel zu SWIM1 nur abgestimmt und schrittweise",
      "Eltern erfahren jede Änderung rechtzeitig",
    ],
  },
  {
    slug: "rolle",
    titel: "Ihre Rolle",
    satz: "Ob und wie lange Sie dabei bleiben, besprechen wir im ersten Gespräch.",
    ueberschrift: "Ihre Rolle besprechen wir gemeinsam.",
    einleitung: "Was Sie nach der Übergabe vorhaben, klären wir im ersten Gespräch. Darauf baut unser Angebot auf.",
  },
  {
    slug: "preis",
    titel: "Fairer Preis",
    satz: "Eine nachvollziehbare Bewertung, zuerst als unverbindliche Ersteinschätzung.",
    ueberschrift: "Ein Preis, den Sie nachvollziehen können.",
    einleitung: "Nach dem ersten Gespräch sagen wir Ihnen unverbindlich, wie wir Ihre Schwimmschule einschätzen.",
    punkte: [
      "Wir sehen uns Kursbetrieb, Wasserzeiten, Team und Verträge an",
      "Sie erhalten ein schriftliches Angebot",
      "Wir erklären, wie der Preis zustande kommt",
    ],
  },
  {
    slug: "vertraulich",
    titel: "Vertraulich",
    satz: "Niemand erfährt davon, bevor Sie entschieden haben.",
    ueberschrift: "Vertraulich heißt bei uns konkret:",
    einleitung: "Sie behalten in jedem Schritt die Kontrolle darüber, wer was erfährt.",
    punkte: [
      "Ihr Name und Ihre Schwimmschule werden nicht weitergegeben",
      "Unterlagen erst nach einer Vertraulichkeitsvereinbarung",
      "Team und Eltern erfahren es erst nach Ihrer Freigabe",
    ],
  },
];

export const nachfolgeSchritte = [
  { titel: "Vertrauliches Gespräch", text: "Am Telefon oder bei Ihnen. Unterlagen brauchen Sie dafür noch nicht." },
  { titel: "Kennenlernen", text: "Kurse, Bad und Team ansehen. Unterlagen erst nach einer Vertraulichkeits­vereinbarung." },
  { titel: "Angebot und Vertrag", text: "Schriftlich, mit Preis, Ihrer Rolle und einem Zeitplan." },
  { titel: "Begleitete Übergabe", text: "Team, Familien und Bad erfahren es gemeinsam mit Ihnen." },
];

export const nachfolgeFragen = [
  {
    frage: "Wie fange ich an?",
    antwort: `Mit einer kurzen Mail an ${nachfolgeAnsprechpartner.name}. Danach folgt ein vertrauliches Gespräch, am Telefon oder bei Ihnen. Unterlagen brauchen Sie dafür noch nicht.`,
  },
  {
    frage: "Welche Schwimmschulen passen zu SWIM1?",
    antwort:
      "Schwimmschulen mit festen Wasserzeiten oder eigenem Becken, einem laufenden Kursbetrieb für Kinder und Familien, die wiederkommen. Größe und Region besprechen wir im ersten Gespräch.",
  },
  {
    frage: "Was passiert mit den Wasserzeiten im Bad?",
    antwort: "Wir wollen die Vereinbarungen mit dem Bad fortführen und sprechen gemeinsam mit Ihnen mit dem Betreiber.",
  },
  {
    frage: "Wie lange dauert es?",
    antwort:
      "Das hängt davon ab, wie Sie die Übergabe gestalten möchten und wie schnell die Unterlagen vorliegen. Den Zeitplan legen wir gemeinsam im Angebot fest.",
  },
  {
    frage: "Kann ich meinen Steuerberater oder Anwalt mitbringen?",
    antwort: "Gern. Wir sprechen auch direkt mit Ihren Beratern.",
  },
];

export const nachfolgeKontakt = {
  titel: "Vertraulich sprechen.",
  text: "Schreiben Sie uns eine kurze Mail. Ein erstes Gespräch verpflichtet zu nichts.",
  kurz: "Unverbindlich und vertraulich.",
  knopf: "Mail schreiben",
};
