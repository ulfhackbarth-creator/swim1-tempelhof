import type { CourseTab } from "@/types/course";
import type { LucideIcon } from "lucide-react";
import {
  Fish,
  Medal,
  Trophy,
  Sun,
  Baby,
  Users,
  LifeBuoy,
  Timer,
  Dumbbell,
  HeartPulse,
  Star,
  Waves,
  Heart,
  CalendarDays,
} from "lucide-react";

export const heroContent: Record<
  CourseTab,
  {
    video: string | string[];
    mobileVideo?: string | string[];
    poster?: string;
    mobilePoster?: string;
    headline: string;
    subtext: string;
  }
> = {
  kinderschwimmen: {
    video: "/videos/kinderschwimmen_desktop.mp4",
    poster: "/videos/kinderschwimmen_desktop_poster.jpg",
    headline: "Schwimmen lernen. Eine Fähigkeit fürs Leben.",
    subtext: "Ab 3,5 Jahren · Max. 6 Kinder · Vom Seepferdchen bis Gold",
  },
  wassergewoehnung: {
    video: "/videos/baby_kleinkinder_desktop.mp4",
    poster: "/videos/baby_kleinkinder_desktop_poster.jpg",
    headline: "Wasser gemeinsam erleben. Von Anfang an.",
    subtext: "Ab 1,5 Monaten · Mit Elternteil · Warmes Wasser, ruhige Atmosphäre",
  },
  erwachsene: {
    video: ["/videos/erwachsene_mobile.mp4", "/videos/erwachsene_desktop.mp4"],
    mobileVideo: ["/videos/erwachsene_mobile.mp4", "/videos/erwachsene_mobile.mp4"],
    poster: "/videos/erwachsene_mobile_poster.jpg",
    mobilePoster: "/videos/erwachsene_mobile_poster.jpg",
    headline: "Es ist nie zu spät, schwimmen zu lernen.",
    subtext: "Anfänger & Fortgeschrittene · Ohne Zuschauer · In deinem Tempo",
  },
  fitness: {
    video: "/videos/aquafitness_desktop.mp4",
    poster: "/videos/aquafitness_desktop_poster.jpg",
    headline: "Bewegung, die sich leicht anfühlt.",
    subtext: "Gelenkschonend · Alle Level · Warmes Wasser",
  },
  reha: {
    video: "/videos/aquareha_desktop.mp4",
    poster: "/videos/aquareha_desktop_poster.jpg",
    headline: "Zurück zu alter Stärke.",
    subtext: "In Planung für Berlin-Tempelhof und Köln-Vingst · Gelenkschonend · In deinem Tempo",
  },
};

export const courseSectionTitle: Record<CourseTab, string> = {
  kinderschwimmen: "Der Weg zum sicheren Schwimmer",
  wassergewoehnung: "Baby und Kleinkinder – unsere Kurse",
  erwachsene: "Schwimmkurse für Erwachsene",
  fitness: "Dein Workout im Wasser",
  reha: "Gesundheit und Mobilität fördern",
};

export type Course = {
  icon: LucideIcon;
  tag: string;
  name: string;
  text: string;
  details: string;
  highlights: string[];
};

export const coursesByTab: Record<CourseTab, Course[]> = {
  kinderschwimmen: [
    {
      icon: Fish,
      tag: "Abzeichen",
      name: "Seepferdchen",
      text: "Der erste echte Schritt: Dein Kind lernt die Grundlagen des Schwimmens – Brustschwimmen, Tauchen, Sprung vom Beckenrand. Sicher und selbstbewusst.",
      details:
        "Im Seepferdchen-Kurs lernen Kinder ab 3,5 Jahren die Grundlagen des Schwimmens. Ziel ist es, 25 Meter ohne Hilfe zu schwimmen und einen Gegenstand aus schultertiefem Wasser zu holen.",
      highlights: ["Ab 3,5 Jahren", "Max. 6 Kinder pro Gruppe", "Inkl. Schwimmabzeichen"],
    },
    {
      icon: Star,
      tag: "Kleinstgruppe",
      name: "Seepferdchen privat",
      text: "Höchstens drei Kinder je Trainer. Mehr Zeit für jedes Kind, mehr Ruhe und Hilfe genau dort, wo sie gebraucht wird.",
      details:
        "Der Seepferdchen-Kurs in der Kleinstgruppe: Maximal drei Kinder üben mit einem Trainer. Jedes Kind lernt im eigenen Tempo, der Trainer geht direkt auf Stärken und Unsicherheiten ein. Ziel ist das Seepferdchen-Abzeichen.",
      highlights: ["Maximal 3 Kinder je Trainer", "Ab 3,5 Jahren", "Ziel: Seepferdchen"],
    },
    {
      icon: Medal,
      tag: "Abzeichen",
      name: "Bronze",
      text: "Technik festigen, Ausdauer aufbauen, Sicherheit im Wasser weiter stärken – auf dem Weg zum Bronzeabzeichen.",
      details:
        "Im Bronze-Kurs wird die Schwimmtechnik gefestigt. Dein Kind lernt 200 m in max. 15 Minuten zu schwimmen, vom Beckenrand zu springen und 2 m tief zu tauchen.",
      highlights: ["Nach Seepferdchen", "200 m Schwimmen", "Sprung & Tauchen"],
    },
    {
      icon: Medal,
      tag: "Abzeichen",
      name: "Silber",
      text: "Für Kinder, die bereits sicher schwimmen und ihre Fähigkeiten weiter ausbauen wollen. Richtung Silberabzeichen.",
      details:
        "Im Silber-Kurs trainieren Kinder Ausdauer und erweiterte Techniken. 400 m Schwimmen in max. 25 Minuten, 10 m Streckentauchen und ein Sprung aus 3 m Höhe gehören dazu.",
      highlights: ["400 m Schwimmen", "10 m Streckentauchen", "Sprung aus 3 m Höhe"],
    },
    {
      icon: Trophy,
      tag: "Abzeichen",
      name: "Gold",
      text: "Das Goldabzeichen ist mehr als ein Abzeichen – es ist der Beweis, dass dein Kind wirklich sicher und ausdauernd schwimmen kann.",
      details:
        "Das Goldabzeichen ist die Königsdisziplin: 600 m in max. 24 Minuten, 25 m Streckentauchen und Transportschwimmen. Für Kinder, die echte Sicherheit im Wasser bewiesen haben.",
      highlights: ["600 m Schwimmen", "25 m Streckentauchen", "Transportschwimmen"],
    },
    {
      icon: Waves,
      tag: "12 bis 15 Jahre",
      name: "Jugendkurs",
      text: "Zu alt für den Kinderkurs, zu jung für den Erwachsenenkurs? Hier lernen und trainieren Jugendliche unter sich.",
      details:
        "Für Jugendliche von 12 bis 15 Jahren, vom Anfänger bis zum fortgeschrittenen Schwimmer. Die Trainer holen jeden dort ab, wo er steht: Wasserlage, Atmung, Koordination, Ausdauer und saubere Technik.",
      highlights: ["12 bis 15 Jahre", "Anfänger und Fortgeschrittene", "Kleine Gruppe"],
    },
    {
      icon: Sun,
      tag: "Ferien",
      name: "Ferienintensivkurse",
      text: "Intensiv, kompakt, effektiv: In den Schulferien täglich schwimmen – und in kurzer Zeit echte Fortschritte machen.",
      details:
        "Jeden Tag eine Stunde Schwimmunterricht – ideal für schnelle Fortschritte in den Ferien. Ob Seepferdchen oder Aufbaukurs, hier wird intensiv und mit viel Spaß trainiert.",
      highlights: ["Tägliche Einheiten", "Alle Level", "In den Schulferien"],
    },
  ],
  wassergewoehnung: [
    {
      icon: Baby,
      tag: "Ab 1,5 Monaten",
      name: "Babyschwimmen",
      text: "Dein Baby entdeckt das Wasser – in deiner Nähe, in warmem Wasser, in kleinen Gruppen. Gemeinsame Zeit, die Vertrauen schafft.",
      details:
        "Babyschwimmen fördert die motorische Entwicklung und stärkt die Bindung zwischen Eltern und Kind. In warmem Wasser entdecken Babys spielerisch das Element Wasser.",
      highlights: ["Ab 1,5 Monaten", "Mit Mama oder Papa", "Warmes Wasser"],
    },
    {
      icon: Users,
      tag: "1,5 bis 4 Jahre",
      name: "Eltern-Kind-Kurse",
      text: "Wasser erleben, Bindung stärken, erste Bewegungen üben – gemeinsam mit dir als Elternteil.",
      details:
        "Kleinkinder von 1,5 bis 4 Jahren erkunden gemeinsam mit einem Elternteil das Wasser. Mit altersgerechten Spielen und Übungen wird Vertrauen aufgebaut und erste Schwimmbewegungen geübt.",
      highlights: ["1,5 bis 4 Jahre", "Spielerisches Lernen", "Vertrauensaufbau im Wasser"],
    },
  ],
  erwachsene: [
    {
      icon: LifeBuoy,
      tag: "Für Anfänger",
      name: "Anfängerschwimmen",
      text: "Du hast nie richtig schwimmen gelernt – oder es liegt lange zurück. Wir begleiten dich von Grund auf, ohne Druck und ohne Zuschauer.",
      details:
        "Der perfekte Einstieg für Erwachsene, die noch nicht schwimmen können oder Angst vor dem Wasser haben. In kleinen Gruppen und ohne Zuschauer lernst du die Grundlagen sicher und entspannt.",
      highlights: ["Kleine Gruppen (max. 8)", "Ohne Zuschauer", "Behutsamer Aufbau"],
    },
    {
      icon: Timer,
      tag: "Für Fortgeschrittene",
      name: "Technik",
      text: "Du schwimmst bereits, willst aber effizienter und sicherer werden. Wir arbeiten gezielt an Technik, Wasserlage und Ausdauer.",
      details:
        "Verbessere deine Schwimmtechnik gezielt: Kraulschwimmen, Wasserlage, Atmung und Ausdauer. Unser Trainer gibt dir individuelles Feedback für spürbare Fortschritte.",
      highlights: ["Kraul- & Brusttechnik", "Individuelles Feedback", "Für alle Fitnesslevel"],
    },
    {
      icon: Heart,
      tag: "Nur für Frauen",
      name: "Woman Only",
      text: "Schwimmen lernen oder die Technik verbessern – in einer Gruppe nur für Frauen, in ruhiger Atmosphäre und in deinem Tempo.",
      details:
        "Schwimmkurse nur für Frauen, für Anfängerinnen und für Fortgeschrittene. Du lernst die Grundlagen oder arbeitest an Technik, Sicherheit und Ausdauer. Gut zu wissen: Die Kurse werden von Trainerinnen und Trainern geleitet.",
      highlights: ["Nur für Frauen ab 16 Jahren", "Anfängerinnen und Fortgeschrittene", "Kleine Gruppe"],
    },
    {
      icon: CalendarDays,
      tag: "Eine Woche",
      name: "Intensivkurs Erwachsene",
      text: "Fünf Einheiten in einer Woche: der Anfängerkurs kompakt, wenn im Alltag kein fester Wochentermin passt.",
      details:
        "Der Anfängerkurs für Erwachsene als Blockkurs: fünf Einheiten von Montag bis Freitag in einer festen, kleinen Gruppe. Vorkenntnisse brauchst du nicht. Im Buchungsportal stehen die Termine bei den Intensivkursen. Wie schnell du schwimmen lernst, ist bei jedem Menschen anders – eine Garantie nach einer Woche gibt es nicht.",
      highlights: ["5 Einheiten in einer Woche", "Ab 14 Jahren", "Ohne Vorkenntnisse"],
    },
  ],
  fitness: [
    {
      icon: Dumbbell,
      tag: "Alle Level",
      name: "Aquafitness",
      text: "Bewegung im Wasser, die dir guttut. Gelenkschonend, in kleiner Gruppe, mit Trainern, die dabei sind.",
      details:
        "Aquafitness bietet ein effektives Ganzkörper-Workout, das Gelenke schont und gleichzeitig Kraft, Ausdauer und Beweglichkeit trainiert. Ideal für alle, die Spaß an Bewegung im Wasser haben.",
      highlights: ["Gelenkschonend", "Max. 8 Teilnehmer", "Für jedes Fitnesslevel"],
    },
  ],
  reha: [
    {
      icon: HeartPulse,
      tag: "In Planung",
      name: "Aqua Reha",
      text: "Gezielte Bewegung im Wasser – nach Verletzungen, bei Gelenkbeschwerden oder auf ärztliche Empfehlung. Geplant für unsere neuen Standorte Berlin-Tempelhof und Köln-Vingst.",
      details:
        "Aqua Reha ist ein Bewegungstraining im warmen Wasser. Es hilft bei Gelenkbeschwerden, nach Operationen oder Verletzungen. Das Angebot ist für die neuen Standorte Berlin-Tempelhof und Köln-Vingst geplant (Start 2027). Über die Warteliste erfährst du, wann es losgeht.",
      highlights: ["In Planung", "Berlin und Köln", "Gelenkschonend"],
    },
  ],
};

export const gridClass: Record<CourseTab, string> = {
  kinderschwimmen: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto",
  wassergewoehnung: "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto",
  erwachsene: "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto",
  fitness: "grid-cols-1 max-w-lg mx-auto",
  reha: "grid-cols-1 max-w-lg mx-auto",
};

export const trustStats: Record<CourseTab, { value: string; label: string }[]> = {
  kinderschwimmen: [
    { value: "Ab 3,5 Jahren", label: "Kursstart" },
    { value: "Max. 6", label: "Kinder pro Gruppe" },
    { value: "28–32 °C", label: "Wasser je Standort" },
    { value: "Seepferdchen bis Gold", label: "Abzeichen" },
  ],
  wassergewoehnung: [
    { value: "Ab 1,5 Monaten", label: "Kursstart" },
    { value: "Mit Elternteil", label: "Begleitung" },
    { value: "28–32 °C", label: "Wasser je Standort" },
    { value: "Spielerisch", label: "Methodik" },
  ],
  erwachsene: [
    { value: "Kleine Gruppen", label: "Max. 8 Personen" },
    { value: "Diskretes Umfeld", label: "Ohne Zuschauer" },
    { value: "28–32 °C", label: "Wasser je Standort" },
    { value: "Jedes Level", label: "Anfänger bis Technik" },
  ],
  fitness: [
    { value: "Alle Level", label: "Für jeden" },
    { value: "Max. 8", label: "Teilnehmer" },
    { value: "28–32 °C", label: "Wasser je Standort" },
    { value: "Gelenkschonend", label: "Trainingsform" },
  ],
  reha: [
    { value: "In Planung", label: "Angebot" },
    { value: "Berlin · Köln", label: "Geplante Standorte" },
    { value: "Warmes Wasser", label: "Gelenkschonend" },
    { value: "Dein Tempo", label: "Ohne Druck" },
  ],
};
