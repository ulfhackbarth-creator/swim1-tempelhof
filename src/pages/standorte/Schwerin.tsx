import { MapPin, Train, Clock, Car } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";

const config: LocationConfig = {
  slug: "schwerin",
  mapIframeSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2371.748643884323!2d11.407122176717524!3d53.62819375262334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47adda1fd263952f%3A0xa3b60da8fb8f122!2sSchlo%C3%9Fpark-Center%20Schwerin!5e0!3m2!1sde!2sde!4v1711999999999!5m2!1sde!2sde",
  displayName: "Schwerin",
  heroVideos: ["/videos/standort_schwerin_desktop.mp4"],
  heroPoster: "/videos/standort_schwerin_desktop_poster.jpg",
  heroHeadline: "SWIM1 plant einen Standort in Schwerin.",
  heroBadge: "In Planung",
  heroSubline: "Kleine Gruppen · Warmes Wasser · Kurse für Kinder und Erwachsene",
  address: {
    streetAddress: "Marienplatz 5–6",
    addressLocality: "Schwerin",
    postalCode: "19053",
  },
  geoText:
    "Wir planen einen Standort im Schlosspark-Center – gut erreichbar für Familien aus Schwerin, Lankow, Weststadt und Görries, zentral am Marienplatz gelegen.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro: "Trag dich unverbindlich ein. Sobald der Standort feststeht, erfährst du es als Erstes.",
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Marienplatz 5–6, 19053 Schwerin" },
    { icon: Train, title: "ÖPNV", text: "Zentral am Marienplatz · Gute ÖPNV-Anbindung" },
    { icon: Clock, title: "Status", text: "In Planung – ein Eröffnungstermin steht noch nicht fest" },
    { icon: Car, title: "Parken", text: "Parkmöglichkeiten im Center" },
  ],
  faqs: [
    {
      q: "Wann eröffnet der Standort Schwerin?",
      a: "Der Standort ist in Planung, ein Eröffnungstermin steht noch nicht fest. Sobald es Neuigkeiten gibt, informieren wir alle Personen auf der Warteliste als Erstes.",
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
      q: "Wo genau befindet sich der Standort?",
      a: "Geplant ist der Standort im Schlosspark-Center, Marienplatz 5–6, 19053 Schwerin.",
    },
  ],
  stickyLabel: "In Planung",
  plzExample: "19053",
  metaTitle: "Schwimmschule Schwerin | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 plant einen Standort in Schwerin. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const SchwerinPage = () => <LocationPageTemplate config={config} />;

export default SchwerinPage;
