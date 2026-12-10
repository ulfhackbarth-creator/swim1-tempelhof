import type { CourseTab } from "@/types/course";

type FaqItem = { q: string; a: string };

export const faqsByTab: Record<CourseTab, { title: string; items: FaqItem[] }> = {
  kinderschwimmen: {
    title: "Häufige Fragen zum Schwimmenlernen",
    items: [
      {
        q: "Ab welchem Alter kann mein Kind starten?",
        a: "Für das Seepferdchen empfehlen wir ein Alter ab 3,5 Jahren.",
      },
      {
        q: "Wie lange dauert es bis zum Seepferdchen?",
        a: "Das ist individuell sehr verschieden, meist zwischen 10 und 15 Einheiten.",
      },
      {
        q: "Dürfen Eltern beim Kurs zuschauen?",
        a: "Um die Konzentration der Kinder bei den Trainern zu halten, bitten wir Eltern, außerhalb des Bades zu warten.",
      },
    ],
  },
  wassergewoehnung: {
    title: "Häufige Fragen zur Wassergewöhnung",
    items: [
      {
        q: "Ab welchem Alter kann mein Baby teilnehmen?",
        a: "Babyschwimmen ist ab 1,5 Monaten möglich. Eltern-Kind-Kurse sind für Kinder von 1,5 bis 4 Jahren.",
      },
      {
        q: "Muss mein Baby bereits geimpft sein?",
        a: "Wir empfehlen, die Grundimmunisierung abgeschlossen zu haben. Sprich am besten mit eurem Kinderarzt.",
      },
      {
        q: "Wie warm ist das Wasser?",
        a: "Je nach Standort hat das Wasser 28 bis 32 °C. Die genaue Temperatur steht auf der Seite des Standorts.",
      },
    ],
  },
  erwachsene: {
    title: "Häufige Fragen zum Erwachsenenschwimmen",
    items: [
      {
        q: "Ich habe große Angst vor Wasser. Ist der Kurs für mich geeignet?",
        a: "Ja, absolut. Unsere Anfängerkurse sind genau dafür konzipiert. Wir starten im flachen Wasser und gehen komplett auf dein Tempo ein.",
      },
      {
        q: "Brauche ich Vorkenntnisse für den Technikkurs?",
        a: "Du solltest dich sicher im tiefen Wasser bewegen können und mindestens eine Schwimmart (meist Brustschwimmen) grundlegend beherrschen.",
      },
      {
        q: "Sind Zuschauer beim Kurs erlaubt?",
        a: "Nein. Wir legen großen Wert auf eine diskrete und geschützte Atmosphäre, in der sich alle Teilnehmer wohlfühlen.",
      },
    ],
  },
  fitness: {
    title: "Häufige Fragen zum Training",
    items: [
      {
        q: "Muss ich schwimmen können?",
        a: "Nein, unsere Kurse finden im stehtiefen Wasser statt. Du solltest dich aber im Wasser wohlfühlen.",
      },
      {
        q: "Welche Ausrüstung brauche ich?",
        a: "Bequeme Badekleidung reicht völlig aus. Alle Trainingsgeräte (Nudeln, Hanteln) stellen wir.",
      },
      {
        q: "Für welches Fitnesslevel ist der Kurs?",
        a: "Für jedes! Durch die Geschwindigkeit deiner Bewegungen steuerst du die Intensität selbst.",
      },
    ],
  },
  reha: {
    title: "Häufige Fragen zu Aqua Reha",
    items: [
      {
        q: "Ab wann gibt es Aqua Reha bei SWIM1?",
        a: "Aqua Reha ist für unsere neuen Standorte Berlin-Tempelhof und Köln-Vingst geplant, die 2027 starten. Einen Starttermin für Aqua Reha gibt es noch nicht.",
      },
      {
        q: "Wie erfahre ich, wann es losgeht?",
        a: "Trag dich auf der Seite des Standorts Berlin-Tempelhof oder Köln-Vingst in die Warteliste ein und wähle Aqua Reha. Wir melden uns, sobald das Angebot feststeht.",
      },
      {
        q: "Übernimmt die Krankenkasse die Kosten?",
        a: "Das steht noch nicht fest. Wir informieren darüber, sobald Angebot und Abrechnung geklärt sind.",
      },
    ],
  },
};
