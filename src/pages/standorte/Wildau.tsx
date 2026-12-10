import { MapPin, Train, Clock, Car } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";

const config: LocationConfig = {
  slug: "wildau",
  mapIframeSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2439.432867825026!2d13.605720976670836!3d52.31395695927572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a83f1cc671c271%3A0xeded9fea5e352c8b!2sA10%20Center!5e0!3m2!1sde!2sde!4v1711999999999!5m2!1sde!2sde",
  displayName: "Wildau",
  heroVideos: ["/videos/standort_wildau_desktop.mp4"],
  heroPoster: "/videos/standort_wildau_desktop_poster.jpg",
  heroHeadline: "SWIM1 plant einen Standort in Wildau.",
  heroBadge: "In Planung",
  heroSubline: "Kleine Gruppen · Warmes Wasser · Kurse für Kinder und Erwachsene",
  address: {
    streetAddress: "Chausseestr. 1",
    addressLocality: "Wildau",
    postalCode: "15745",
  },
  geoText:
    "Wir planen einen Standort im A10 Center – gut erreichbar für Familien aus Wildau, Königs Wusterhausen, Zeuthen und Schulzendorf, direkt an der A10 gelegen.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro: "Trag dich unverbindlich ein. Sobald der Standort feststeht, erfährst du es als Erstes.",
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Chausseestr. 1, 15745 Wildau" },
    { icon: Train, title: "ÖPNV", text: "Gute Anbindung · Direkt an der A10" },
    { icon: Clock, title: "Status", text: "In Planung – ein Eröffnungstermin steht noch nicht fest" },
    { icon: Car, title: "Parken", text: "Parkplätze am A10 Center" },
  ],
  faqs: [
    {
      q: "Wann eröffnet der Standort Wildau?",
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
      a: "Geplant ist der Standort im A10 Center, Chausseestr. 1, 15745 Wildau.",
    },
  ],
  stickyLabel: "In Planung",
  plzExample: "15745",
  metaTitle: "Schwimmschule Wildau | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 plant einen Standort in Wildau. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const WildauPage = () => <LocationPageTemplate config={config} />;

export default WildauPage;
