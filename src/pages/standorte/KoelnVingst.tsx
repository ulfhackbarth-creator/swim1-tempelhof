import { MapPin, Train, CalendarDays, Waves } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";
import { googleGesamt } from "@/data/testimonialData";
import { markenLabel } from "@/data/standorteData";
import { beckenFotos } from "@/data/standortFotos";

const config: LocationConfig = {
  slug: "koeln-vingst",
  mapIframeSrc: "https://www.google.com/maps?q=Burgstra%C3%9Fe%2074%2C%2051103%20K%C3%B6ln&z=15&output=embed",
  displayName: "Köln-Vingst",
  heroHeadline: "SWIM1 kommt nach Köln-Vingst! Start April 2027.",
  heroBadge: "Bald in deiner Nähe!",
  heroSubline: "Kleine Gruppen · Kurse für Babys, Kinder und Erwachsene · Warteliste offen",
  heroVideos: ["/videos/standort_desktop.mp4"],
  heroPoster: "/videos/standort_desktop_poster.jpg",
  address: {
    streetAddress: "Burgstraße 74",
    addressLocality: "Köln",
    postalCode: "51103",
  },
  geoText:
    "Wir planen für dich: Ab April 2027 findest du uns in der Burgstraße 74 in Köln-Vingst – für Familien aus Vingst, Höhenberg, Ostheim und Kalk, mit Stadtbahn und Bus in wenigen Gehminuten.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro:
    "Trag dich unverbindlich ein. Wer auf der Warteliste steht, erfährt als Erstes, wann die Kurse starten.",
  beckenFoto: {
    src: beckenFotos["koeln-vingst"].src,
    alt: "Schwimmbecken am Standort Köln-Vingst",
    caption: "Das Becken in Köln-Vingst",
  },
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Burgstraße 74, 51103 Köln" },
    { icon: Train, title: "ÖPNV", text: "Stadtbahn 9 und Bus 153/179 in wenigen Gehminuten" },
    { icon: CalendarDays, title: "Start", text: "Geplant für April 2027" },
    { icon: Waves, title: "Kurse", text: "Für Babys, Kinder und Erwachsene, dazu Aquafitness und Aqua Reha" },
  ],
  faqs: [
    {
      q: "Wann startet der Standort Köln-Vingst?",
      a: "Wir planen den Start für April 2027. Sobald der genaue Termin feststeht, informieren wir alle Personen auf der Warteliste als Erstes.",
    },
    {
      q: "Welche Kurse wird es geben?",
      a: "Geplant sind Kurse für Babys und Kleinkinder, Kinderschwimmen, Erwachsenenkurse, Aquafitness und Aqua Reha. Das genaue Programm steht zum Start fest.",
    },
    {
      q: "Was muss ich zum ersten Termin mitbringen?",
      a: "Badekleidung, Handtuch, Badelatschen und für Kinder ggf. eine Schwimmwindel.",
    },
    {
      q: "Ist die Eintragung verbindlich?",
      a: "Nein, die Warteliste ist zu 100 % unverbindlich und kostenlos. Du gehst keinerlei Verpflichtung ein.",
    },
    {
      q: "Werden die Kosten von der Krankenkasse übernommen?",
      a: "Aqua Reha ist für den Standort geplant. Ob und wie die Krankenkassen die Kosten übernehmen, teilen wir mit, sobald das Angebot feststeht.",
    },
    {
      q: "Wo genau befindet sich der Standort?",
      a: "In der Burgstraße 74, 51103 Köln, im Stadtteil Vingst.",
    },
  ],
  trustStats: [
    { value: "April 2027", label: "Start geplant" },
    { value: "5", label: "Kursbereiche" },
    { value: "Max. 6", label: "Kinder je Gruppe" },
    { value: `${googleGesamt.note} ★`, label: `${markenLabel("wellenflitzer")} bei Google` },
  ],
  stickyLabel: "Start April 2027",
  plzExample: "51103",
  metaTitle: "Schwimmschule Köln-Vingst | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 startet im April 2027 in Köln-Vingst. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const KoelnVingst = () => <LocationPageTemplate config={config} />;

export default KoelnVingst;
