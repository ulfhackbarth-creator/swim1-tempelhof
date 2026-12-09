import { MapPin, Train, Car, Waves } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";
import NotFound from "@/pages/NotFound";
import { standortVonSlug, markenLabel, wellenflitzerHinweis } from "@/data/standorteData";
import type { KursKey } from "@/data/standorteData";

/**
 * Standortseiten der WellenFlitzer-Standorte (Direktbuchung).
 *
 * Name, Adresse, Buchungs-IDs und Kursliste stehen in `src/data/standorteData.ts`.
 * Hier stehen nur die Angaben zu Becken, Anfahrt und Umkleiden.
 * Quelle der Angaben: wellenflitzer.com/standorte, Stand 09.12.2026.
 */
interface StandortFakten {
  /** Kurzname für Überschriften, z. B. "Grunewald" */
  ort: string;
  /** Lagebeschreibung für den Fließtext */
  lage: string;
  einzugsgebiet: string;
  wasser: string;
  luft: string;
  becken: string;
  tiefe: string;
  oepnv: string;
  parken: string;
  weg: string;
  umkleiden: string;
}

const fakten: Record<string, StandortFakten> = {
  "berlin-grunewald": {
    ort: "Grunewald",
    lage: "in der Gustav-Freytag-Straße",
    einzugsgebiet: "Grunewald, Schmargendorf, Dahlem, Wilmersdorf und Zehlendorf",
    wasser: "32 °C",
    luft: "31 °C",
    becken: "12 × 3 m",
    tiefe: "1,40 m",
    oepnv:
      "S7 bis Grunewald, dann etwa 7 Minuten zu Fuß. Bus M19 und 186 bis Hagenplatz, von dort etwa 4 Minuten zu Fuß.",
    parken:
      "In der Gustav-Freytag-Straße gibt es nur wenige Parkplätze. Bitte in den umliegenden Straßen parken und auf die Anwohner Rücksicht nehmen.",
    weg: "Am Eingangstor bei „WellenFlitzer“ klingeln und durch das Tor geradeaus zum Haupteingang mit der dunklen Tür gehen. Dort bei „Schwimmbad“ klingeln, rechts abbiegen, am Aufzug vorbei und die Treppe hinunter. Unten geht es geradeaus ins Schwimmbad.",
    umkleiden: "Die Umkleiden liegen direkt im Schwimmbad. Eltern dürfen beim Umziehen helfen.",
  },
  "berlin-weissensee": {
    ort: "Weißensee",
    lage: "im Therapiezentrum der Park-Klinik Weißensee",
    einzugsgebiet: "Weißensee, Prenzlauer Berg, Pankow und dem Norden von Lichtenberg",
    wasser: "30 °C",
    luft: "31 °C",
    becken: "12 × 5 m",
    tiefe: "1,30 m",
    oepnv:
      "Bus 158 und 255 bis Mirbachplatz oder Woelckpromenade, von dort etwa 5 Minuten zu Fuß. Die Haltestellen der Tram M4, M13, 12 und 27 liegen rund 10 Gehminuten entfernt.",
    parken: "Parkplätze gibt es direkt vor der Klinik (kostenpflichtig) oder in den umliegenden Straßen.",
    weg: "Durch den Haupteingang der Klinik, an der Information vorbei und nach etwa 30 Metern links das Treppenhaus hinunter. Eine Etage tiefer liegt links das Therapiezentrum, dort empfängt dich das Team.",
    umkleiden: "Es gibt getrennte Umkleiden für Männer und Frauen und Schließfächer für Wertsachen.",
  },
  "berlin-heiligensee": {
    ort: "Heiligensee",
    lage: "auf dem Gelände des Diakoniezentrums Heiligensee",
    einzugsgebiet: "Heiligensee, Tegel, Frohnau, Konradshöhe und Hennigsdorf",
    wasser: "28 °C",
    luft: "30 °C",
    becken: "8 × 4 m",
    tiefe: "1,35 m",
    oepnv:
      "S25 bis Schulzendorf, von dort etwa 7 Minuten zu Fuß. Die Bushaltestelle „Diakoniezentrum Heiligensee“ liegt etwa 5 Gehminuten entfernt, in der Umgebung fahren die Linien 124 und 133.",
    parken: "Es gibt ausreichend Parkplätze direkt vor Ort und in den umliegenden Straßen.",
    weg: "Der Eingang ist die rote Tür an der Hausnummer 70. Das Team zeigt dir die Umkleiden und den Ablauf.",
    umkleiden:
      "Es gibt zwei getrennte Umkleiden. Abschließbare Spinde gibt es nicht – Wertsachen bitte zu Hause lassen oder mit in den Schwimmbereich nehmen.",
  },
  "berlin-rahnsdorf": {
    ort: "Rahnsdorf",
    lage: "im Studio fit & feminin an der Fürstenwalder Allee",
    einzugsgebiet: "Rahnsdorf, Friedrichshagen, Köpenick, Schöneiche und Erkner",
    wasser: "29 °C",
    luft: "30 °C",
    becken: "8 × 4 m",
    tiefe: "1,30 m",
    oepnv:
      "Bus 161 bis Lagunenweg, die Haltestelle liegt direkt vor dem Studio. S3 bis Wilhelmshagen, von dort etwa 12 Minuten zu Fuß oder eine Station mit dem Bus 161.",
    parken: "Kostenfreie Parkplätze gibt es direkt vor dem Studio und in den Nebenstraßen.",
    weg: "Durch den Haupteingang des Studios zum Empfangstresen. Dort empfängt dich das Team und zeigt dir die Umkleide.",
    umkleiden: "Die Umkleide hat abschließbare Spinde, den Schlüssel gibt es am Empfang.",
  },
  "berlin-karlshorst": {
    ort: "Karlshorst",
    lage: "in unserer eigenen Schwimmhalle in der Rheinpfalzallee",
    einzugsgebiet: "Karlshorst und Lichtenberg",
    wasser: "32 °C",
    luft: "32 °C",
    becken: "8 × 4 m",
    tiefe: "1,35 m",
    oepnv:
      "Tram M17, 27 und 37 bis Treskowallee/HTW, von dort etwa 4 Minuten zu Fuß. Bus 296 hält direkt an der Rheinpfalzallee. S3 bis Karlshorst, dann etwa 15 Minuten zu Fuß oder zwei Stationen mit der Tram.",
    parken:
      "Kostenfreie Parkplätze gibt es in der Regel in der Rheinpfalzallee, im Römerweg und in der Johannes-Zoschke-Straße. In Stoßzeiten bitte ein paar Minuten einplanen.",
    weg: "Über die Treskowallee in die Rheinpfalzallee, die Schwimmhalle liegt auf der rechten Seite.",
    umkleiden:
      "Es gibt getrennte Umkleiden für Mädchen und Jungen mit abschließbaren Spinden. Duschen und Föhne sind kostenfrei.",
  },
};

const kursNamen: Record<KursKey, string> = {
  babyschwimmen: "Babyschwimmen",
  "eltern-kind-kurse": "Eltern-Kind-Kurse",
  seepferdchen: "Seepferdchen",
  bronze: "Bronze",
  silber: "Silber",
  gold: "Gold",
  ferienintensivkurse: "Ferienintensivkurse",
  anfaengerschwimmen: "Anfängerschwimmen für Erwachsene",
  technik: "Technikkurse für Erwachsene",
  aquafitness: "Aquafitness",
  aquareha: "Aqua Reha",
};

const aufzaehlung = (teile: string[]): string =>
  teile.length <= 1 ? teile.join("") : `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}`;

const baueConfig = (slug: string): LocationConfig | null => {
  const s = standortVonSlug(slug);
  const f = fakten[slug];
  if (!s || !f) return null;

  const marke = markenLabel(s.marke);
  const [strasse, plzOrt] = s.address.split(", ");
  const [plz, ...ortTeile] = plzOrt.split(" ");
  const kursListe = aufzaehlung((s.kurse ?? []).map((k) => kursNamen[k]));

  return {
    slug,
    displayName: s.name,
    heroBadge: `${marke} · Jetzt buchbar`,
    heroHeadline: `Schwimmkurse in ${f.ort}`,
    heroSubline: `Kleine Gruppen · ${f.wasser} warmes Wasser · Direkt online buchen`,
    heroVideos: ["/videos/kinderschwimmen_desktop.mp4"],
    heroPoster: "/videos/kinderschwimmen_desktop_poster.jpg",
    address: {
      streetAddress: strasse,
      addressLocality: ortTeile.join(" "),
      postalCode: plz,
    },
    mapIframeSrc: `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&z=15&output=embed`,
    locationInfo: [
      { icon: MapPin, title: "Adresse", text: s.address },
      { icon: Train, title: "ÖPNV", text: f.oepnv },
      { icon: Car, title: "Parken", text: f.parken },
      { icon: Waves, title: "Becken", text: `${f.becken}, ${f.tiefe} tief. Wasser ${f.wasser}, Luft ${f.luft}.` },
    ],
    trustStats: [
      { value: f.wasser, label: "Wassertemperatur" },
      { value: f.luft, label: "Lufttemperatur" },
      { value: f.becken, label: "Beckenmaße" },
      { value: f.tiefe, label: "Wassertiefe" },
    ],
    geoText: `Du findest uns ${f.lage}, ${s.address} – gut erreichbar für Familien aus ${f.einzugsgebiet}.`,
    courseHeading: `Kurse in ${f.ort}`,
    courseSubline:
      "Diese Kurse kannst du hier direkt online buchen. Wähle deinen Kurs – du siehst sofort alle Termine.",
    testimonials: [],
    faqs: [
      {
        q: `Wie buche ich einen Kurs in ${f.ort}?`,
        a: `Wähle oben deinen Kurs und klicke auf „Jetzt buchen“. Du kommst direkt ins Buchungsportal von ${marke} und siehst dort alle Termine, freie Plätze und Preise für diesen Standort.`,
      },
      ...(wellenflitzerHinweis && s.marke === "wellenflitzer"
        ? [{ q: `Was ist ${marke}?`, a: wellenflitzerHinweis }]
        : []),
      { q: "Wie komme ich mit Bus und Bahn hin?", a: f.oepnv },
      { q: "Wo kann ich parken?", a: f.parken },
      { q: "Wie finde ich das Becken?", a: f.weg },
      {
        q: "Wie warm ist das Wasser?",
        a: `Das Wasser hat ${f.wasser}, die Luft ${f.luft}. Das Becken ist ${f.becken} groß und ${f.tiefe} tief.`,
      },
      { q: "Gibt es Umkleiden?", a: f.umkleiden },
    ],
    waitlistCount: "",
    metaTitle: `Schwimmkurse ${s.name} | Direkt online buchen | ${marke}`,
    metaDescription: `Schwimmkurse in ${s.name}: ${kursListe}. ${f.wasser} warmes Wasser, kleine Gruppen. Termine direkt online buchen.`,
  };
};

const WellenflitzerStandort = ({ slug }: { slug: string }) => {
  const config = baueConfig(slug);
  return config ? <LocationPageTemplate config={config} /> : <NotFound />;
};

export default WellenflitzerStandort;
