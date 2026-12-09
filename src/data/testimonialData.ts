/**
 * Echte Google-Bewertungen der WellenFlitzer-Standorte.
 *
 * Noten und Anzahl: abgelesen in den Google-Profilen der fünf Standorte, Stand siehe GOOGLE_STAND.
 * Texte: die Google-Bewertungen, die WellenFlitzer auf der eigenen Startseite (wellenflitzer.com) zeigt.
 * Namen sind auf Vorname und Anfangsbuchstabe gekürzt, "…" kennzeichnet eine gekürzte Bewertung.
 * Hier nur echte, belegte Bewertungen eintragen – keine erfundenen Stimmen.
 */

/** Tag, an dem Noten und Anzahl bei Google abgelesen wurden. Bei jeder Aktualisierung mit ändern. */
export const GOOGLE_STAND = "09.12.2026";

export interface GoogleNote {
  /** Note mit Komma, z. B. "4,8" */
  note: string;
  anzahl: number;
  /** Link auf das Google-Profil mit allen Bewertungen */
  url: string;
}

/** Google-Note je Standort (Schlüssel = slug aus standorteData.ts). */
export const googleNoten: Record<string, GoogleNote> = {
  "berlin-grunewald": { note: "4,6", anzahl: 144, url: "https://www.google.com/maps?cid=10624421332087271411" },
  "berlin-weissensee": { note: "4,8", anzahl: 44, url: "https://www.google.com/maps?cid=8617125626571734429" },
  "berlin-heiligensee": { note: "5,0", anzahl: 7, url: "https://www.google.com/maps?cid=9695163669530918468" },
  "berlin-rahnsdorf": { note: "4,7", anzahl: 19, url: "https://www.google.com/maps?cid=11487944457943947762" },
  "berlin-karlshorst": { note: "5,0", anzahl: 111, url: "https://www.google.com/maps?cid=3435289502993248040" },
};

/** Alle fünf Standorte zusammen: Summe der Bewertungen und nach Anzahl gewichteter Schnitt. */
export const googleGesamt = { note: "4,8", anzahl: 325 };

export interface GoogleBewertung {
  name: string;
  sterne: number;
  text: string;
}

export const googleBewertungen: GoogleBewertung[] = [
  {
    name: "TVV M.",
    sterne: 5,
    text: "Beste Swimmingpool für Kinder und sehr nette Mitarbeiter ich empfehle.🤍",
  },
  {
    name: "Emine A.",
    sterne: 5,
    text: "Sehr empfehlenswert. Mein Tochter ist sehr zufrieden👍 Tolle Leistung …",
  },
  {
    name: "Sönke R.",
    sterne: 5,
    text: "Abed und seine Kollegen sind sehr behutsam und zielführend im Unterricht von Schwimmanfängern (, natürlich nicht nur!). Meine Tochter war vorher in mehreren (...naja, zwei :-)) Schwimmschulen und konnte dort ihr Angst vor Wasser nicht …",
  },
  {
    name: "Miray C.",
    sterne: 5,
    text: "Super Team :) Werde aufjedenfall weiter empfehlen Macht sehr Spaß und fühle mich sehr sicher.",
  },
  {
    name: "Ja F.",
    sterne: 5,
    text: "Ich kann nicht genug lobende Worte für die Schwimmschule WellenFlitzer finden. Die Schwimmlehrer sind hoch qualifiziert und einfühlsam und schaffen es, die Kinder zu motivieren und zu ermutigen. Besonders gefällt mir, dass die Gruppen klein gehalten sind, sodass auf jedes Kind individuell eingegangen",
  },
];
