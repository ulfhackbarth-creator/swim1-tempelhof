import { MapPin, Train, Clock, Car } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";

const config: LocationConfig = {
  slug: "erlangen",
  mapIframeSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2586.666710433244!2d10.98567427656911!3d49.56183695587932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a1ff2399b210cd%3A0xa79c44182f8be3d9!2sWeidenweg%201%2C%2091058%20Erlangen!5e0!3m2!1sde!2sde!4v1711999999999!5m2!1sde!2sde",
  displayName: "Erlangen",
  heroHeadline: "SWIM1 plant einen Standort in Erlangen.",
  heroVideos: ["/videos/standort_desktop.mp4"],
  heroPoster: "/videos/standort_desktop_poster.jpg",
  heroBadge: "In Planung",
  heroSubline: "Kleine Gruppen · Warmes Wasser · Kurse für Kinder und Erwachsene",
  address: {
    streetAddress: "Weidenweg 1",
    addressLocality: "Erlangen",
    postalCode: "91058",
  },
  geoText:
    "Wir planen einen Standort im Weidenweg – gut erreichbar für Familien aus Erlangen, Büchenbach, Bruck und dem gesamten Stadtgebiet.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro: "Trag dich unverbindlich ein. Sobald der Standort feststeht, erfährst du es als Erstes.",
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Weidenweg 1, 91058 Erlangen" },
    { icon: Train, title: "ÖPNV", text: "Gut erreichbar im Erlanger Stadtgebiet" },
    { icon: Clock, title: "Status", text: "In Planung – ein Eröffnungstermin steht noch nicht fest" },
    { icon: Car, title: "Parken", text: "Parkmöglichkeiten vor Ort" },
  ],
  faqs: [
    {
      q: "Wann eröffnet der Standort Erlangen?",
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
    { q: "Wo genau befindet sich der Standort?", a: "Geplant ist der Standort im Weidenweg 1, 91058 Erlangen." },
  ],
  stickyLabel: "In Planung",
  plzExample: "91058",
  metaTitle: "Schwimmschule Erlangen | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 plant einen Standort in Erlangen. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const Erlangen = () => <LocationPageTemplate config={config} />;

export default Erlangen;
