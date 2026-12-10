import { MapPin, Train, CalendarDays, Car } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";
import { googleGesamt } from "@/data/testimonialData";
import { markenLabel } from "@/data/standorteData";
import { beckenFotos } from "@/data/standortFotos";

const config: LocationConfig = {
  slug: "berlin-tempelhof",
  mapIframeSrc: "https://www.google.com/maps?q=Tempelhofer%20Damm%20227%2C%2012099%20Berlin&z=15&output=embed",
  displayName: "Berlin-Tempelhof",
  heroHeadline: "SWIM1 kommt nach Berlin-Tempelhof! Eröffnung 2027.",
  heroBadge: "Bald in deiner Nähe!",
  heroSubline: "Kleine Gruppen · Warmes Wasser · Kurse für Kinder und Erwachsene",
  heroVideos: ["/videos/standort_desktop.mp4"],
  heroPoster: "/videos/standort_desktop_poster.jpg",
  address: {
    streetAddress: "Tempelhofer Damm 227",
    addressLocality: "Berlin",
    postalCode: "12099",
  },
  geoText:
    "Wir planen für dich: Ab 2027 findest du unseren neuen Standort im Tempelhofer Hafen – gut erreichbar für Familien aus Tempelhof, Neukölln, Kreuzberg und Mariendorf, mit direkter U6-Anbindung und Parkplätzen am Center.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro:
    "Trag dich unverbindlich ein. Wer auf der Warteliste steht, erfährt als Erstes, wann die Kurse starten.",
  beckenFoto: {
    src: beckenFotos["berlin-tempelhof"].src,
    alt: "Visualisierung des geplanten Schwimmbeckens am Standort Berlin-Tempelhof",
    caption: "Das geplante Becken in Tempelhof",
  },
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Tempelhofer Damm 227, 12099 Berlin" },
    { icon: Train, title: "ÖPNV", text: "Direkte Anbindung an die U6" },
    { icon: CalendarDays, title: "Eröffnung", text: "Geplant für 2027" },
    { icon: Car, title: "Parken", text: "Parkplätze am Tempelhofer Hafen" },
  ],
  faqs: [
    {
      q: "Wann genau eröffnet der Standort Berlin-Tempelhof?",
      a: "Wir planen die Eröffnung für das Jahr 2027. Sobald der genaue Termin feststeht, informieren wir alle Personen auf der Warteliste als Erstes.",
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
      a: "Unser Standort befindet sich im Tempelhofer Hafen, Tempelhofer Damm 227, 12099 Berlin.",
    },
  ],
  trustStats: [
    { value: "2027", label: "Eröffnung geplant" },
    { value: "U6", label: "Direkte Anbindung" },
    { value: "Max. 6", label: "Kinder je Gruppe" },
    { value: `${googleGesamt.note} ★`, label: `${markenLabel("wellenflitzer")} bei Google` },
  ],
  stickyLabel: "Eröffnung 2027",
  plzExample: "12099",
  metaTitle: "Schwimmschule Berlin-Tempelhof | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 eröffnet 2027 im Tempelhofer Hafen in Berlin-Tempelhof. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const BerlinTempelhof = () => <LocationPageTemplate config={config} />;

export default BerlinTempelhof;
