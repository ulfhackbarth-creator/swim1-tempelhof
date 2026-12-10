import { MapPin, Train, Clock, Car } from "lucide-react";
import LocationPageTemplate from "@/components/standorte/LocationPageTemplate";
import type { LocationConfig } from "@/components/standorte/LocationPageTemplate";

const config: LocationConfig = {
  slug: "bremen",
  mapIframeSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2393.448550244171!2d8.738576776702522!3d53.04713090001797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b0d647711a6469%3A0x4c1e21cb16629592!2sRoland-Center%20Bremen!5e0!3m2!1sde!2sde!4v1711999999999!5m2!1sde!2sde",
  displayName: "Bremen",
  heroVideos: ["/videos/standort_bremen_desktop.mp4"],
  heroPoster: "/videos/standort_bremen_desktop_poster.jpg",
  heroHeadline: "SWIM1 plant einen Standort in Bremen.",
  heroBadge: "In Planung",
  heroSubline: "Kleine Gruppen · Warmes Wasser · Kurse für Kinder und Erwachsene",
  address: {
    streetAddress: "Alter Dorfweg 30-50",
    addressLocality: "Bremen",
    postalCode: "28259",
  },
  geoText:
    "Wir planen einen Standort im Roland Center – gut erreichbar für Familien aus Huchting, Obervieland, Neustadt und der Bremer Südseite.",
  courseHeading: "Unser Kursangebot",
  courseSubline: "Wähle eine Kategorie und trag dich in die Warteliste ein.",
  courseAppendText: "Trag dich in die Warteliste ein, um als Erstes über den Kursstart informiert zu werden.",
  waitlistHeading: "Sei von Anfang an dabei – trag dich unverbindlich ein!",
  waitlistIntro: "Trag dich unverbindlich ein. Sobald der Standort feststeht, erfährst du es als Erstes.",
  locationInfo: [
    { icon: MapPin, title: "Adresse", text: "Roland Center, Alter Dorfweg 30-50, 28259 Bremen" },
    { icon: Train, title: "ÖPNV", text: "Gute ÖPNV-Anbindung, Haltestelle Roland Center" },
    { icon: Clock, title: "Status", text: "In Planung – ein Eröffnungstermin steht noch nicht fest" },
    { icon: Car, title: "Parken", text: "Parkplätze am Roland Center" },
  ],
  faqs: [
    {
      q: "Wann eröffnet der Standort Bremen?",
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
      a: "Geplant ist der Standort im Roland Center, Alter Dorfweg 30-50, 28259 Bremen.",
    },
  ],
  stickyLabel: "In Planung",
  plzExample: "28259",
  metaTitle: "Schwimmschule Bremen | Kurse & Warteliste | SWIM1",
  metaDescription:
    "SWIM1 plant einen Standort in Bremen. Jetzt unverbindlich auf die Warteliste für Babyschwimmen, Kinderschwimmen und Erwachsenenkurse eintragen.",
};

const BremenPage = () => <LocationPageTemplate config={config} />;

export default BremenPage;
