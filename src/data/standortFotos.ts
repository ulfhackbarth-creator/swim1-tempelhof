/**
 * Beckenfotos je Standort.
 *
 * Ein Foto je Standort, überall gleich gezeigt: im Abschnitt „Standort & Ausstattung“ links
 * neben den Angaben, Seitenverhältnis 4:3, runde Ecken, Bildunterschrift unten links.
 * Fehlt ein Foto, zeigt die Seite den Abschnitt wie bisher ohne Bild.
 *
 * Quellen (Stand 10.12.2026): Grunewald, Weißensee, Heiligensee, Karlshorst von den
 * Standortseiten auf wellenflitzer.com; Rahnsdorf Ausschnitt aus dem Rundumbild des Beckens;
 * Köln-Vingst und Tempelhofer Hafen Bilder von Ulf. Das Tempelhof-Bild ist eine Visualisierung,
 * das Becken ist noch nicht gebaut: Bildunterschrift dort mit „geplant“.
 */
import grunewald from "@/assets/standorte/becken-berlin-grunewald.jpg";
import weissensee from "@/assets/standorte/becken-berlin-weissensee.jpg";
import heiligensee from "@/assets/standorte/becken-berlin-heiligensee.jpg";
import rahnsdorf from "@/assets/standorte/becken-berlin-rahnsdorf.jpg";
import karlshorst from "@/assets/standorte/becken-berlin-karlshorst.jpg";
import koelnVingst from "@/assets/standorte/becken-koeln-vingst.jpg";
import tempelhof from "@/assets/standorte/becken-berlin-tempelhof.jpg";

export interface StandortFoto {
  src: string;
  /** Bildausschnitt, falls die Mitte nicht passt (CSS object-position) */
  position?: string;
}

export const beckenFotos: Record<string, StandortFoto> = {
  "berlin-grunewald": { src: grunewald },
  "berlin-weissensee": { src: weissensee, position: "100% 50%" },
  "berlin-heiligensee": { src: heiligensee },
  "berlin-rahnsdorf": { src: rahnsdorf },
  "berlin-karlshorst": { src: karlshorst },
  "koeln-vingst": { src: koelnVingst },
  "berlin-tempelhof": { src: tempelhof },
};
