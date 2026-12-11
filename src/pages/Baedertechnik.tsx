import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  Droplets,
  Fan,
  Flame,
  Gauge,
  GraduationCap,
  Recycle,
  Stethoscope,
  Waves,
} from "lucide-react";
import HomeFooter from "@/components/home/HomeFooter";
import { PoolsHeader } from "@/components/pools/PoolsBausteine";
import { PrinzipschemaGrafik, PrinzipschemaLegende, PrinzipschemaListe } from "@/components/technik/Prinzipschema";
import tempelhofBecken from "@/assets/standorte/becken-berlin-tempelhof.jpg";
import tempelhofUebersicht from "@/assets/technik/tempelhof-uebersicht.jpg";
import technikraum from "@/assets/technik/technikraum.jpg";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

/** Stand der Angaben auf dieser Seite. Bei Änderungen an der Planung mitziehen. */
const STAND = "Dezember 2026";

const bausteine = [
  {
    Icon: Waves,
    titel: "Becken",
    text: "Aufgestelltes Becken mit Überlaufrinne und Plattformen. Größe und Wassertiefe richten sich nach Raum und Nutzung.",
  },
  {
    Icon: Droplets,
    titel: "Wasseraufbereitung",
    text: "Umwälzung, Filtration und Desinfektion nach DIN 19643. Messtechnik überwacht Chlor, pH-Wert, Redox und Temperatur.",
  },
  {
    Icon: Flame,
    titel: "Heizung",
    text: "Ein Wärmetauscher bringt das Beckenwasser auf Temperatur. Angeschlossen wird an die Wärmeversorgung des Gebäudes.",
  },
  {
    Icon: Recycle,
    titel: "Wärmerückgewinnung",
    text: "Das Lüftungsgerät holt die Wärme aus der Abluft zurück und gibt sie an die Zuluft weiter.",
  },
  {
    Icon: Fan,
    titel: "Lüftung",
    text: "Zu- und Abluft mit Entfeuchtung, ausgelegt auf Wasserfläche und Temperatur. Hält das Raumklima der Halle stabil.",
  },
];

/** Was die Steuerung tut. Dieselben Angaben stehen im Schema darunter. */
const steuerung = [
  { titel: "Messen", text: "Chlor, pH-Wert, Redox, Temperatur" },
  { titel: "Regeln", text: "Pumpe, Dosierung, Heizung, Lüftung" },
];

/**
 * Kurzes Stück Signallinie zwischen zwei Karten, gepunktet wie im Schema.
 * Schmal: nach oben zur Karte darüber. Breit: nach links zur Steuerung oder zur Nachbarkarte.
 */
const SIGNAL =
  "pointer-events-none absolute left-1/2 bottom-full h-5 border-l-2 border-dotted border-[#0C2D48]/40 " +
  "lg:left-auto lg:right-full lg:bottom-auto lg:top-1/2 lg:h-0 lg:w-6 lg:border-l-0 lg:border-t-2";

const schritte = [
  { titel: "Auslegung", text: "Raum, Nutzung und Anschlüsse aufnehmen. Becken und Technik berechnen." },
  { titel: "Engineering", text: "Module zusammenstellen. Schnittstellen zum Gebäude festlegen." },
  { titel: "Vorfertigung", text: "Technikmodule in Berlin zusammensetzen, verdrahten, programmieren und prüfen." },
  { titel: "Aufbau", text: "Module vor Ort anschließen. Anlage in Betrieb nehmen und einweisen." },
  { titel: "Betrieb", text: "Übergabe mit Dokumentation und Wartungsplan." },
];

const gebaeude = [
  "Fläche mit passender Traglast und Raumhöhe",
  "Strom, Wasser und Abwasser",
  "Wärmeanschluss",
  "Wege für Außenluft und Fortluft",
];
const system = [
  "Becken mit Plattformen",
  "Wasseraufbereitung mit Messtechnik",
  "Wärmeübergabe und Wärmerückgewinnung",
  "Lüftung mit Entfeuchtung",
  "Steuerung, Dokumentation, Einweisung",
];

const zielgruppen = [
  {
    Icon: GraduationCap,
    titel: "Kommunen und Schulträger",
    text: "Lehrschwimmbecken für den Schwimmunterricht, auch im Bestand.",
  },
  { Icon: Stethoscope, titel: "Kliniken, Reha und Pflege", text: "Therapie- und Bewegungsbäder mit warmem Wasser." },
  { Icon: Waves, titel: "Schwimmschulen und Vereine", text: "Kursbäder für kleine Gruppen." },
  {
    Icon: Building2,
    titel: "Eigentümer und Entwickler",
    text: "Bestandsflächen umnutzen, zum Beispiel frühere Handelsflächen.",
  },
];

const referenz = [
  "Lehrschwimmbecken mit Überlaufrinne",
  "Umnutzung einer Bestandsfläche im Tempelhofer Hafen",
  "Wasseraufbereitung nach DIN 19643 mit Mess- und Regeltechnik",
  "Lüftung mit Wärmerückgewinnung",
  "Technikraum als Vorführanlage",
];

const einblenden = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

/** Bilder im Kopf der Seite: Becken und Technik zum Umschalten. Beide sind Visualisierungen. */
const kopfBilder = [
  {
    label: "Becken",
    Icon: Waves,
    src: tempelhofBecken,
    alt: "Visualisierung eines aufgestellten Schwimmbeckens mit Treppe und Lüftungskanal an der Decke",
    unterschrift: "Visualisierung: geplantes Becken in Tempelhof",
  },
  {
    label: "Technik",
    Icon: Gauge,
    src: technikraum,
    alt: "Visualisierung eines Technikraums: zwei Filterbehälter und Pumpen auf vorgefertigten Rahmen, Dosierwand, Kanister und Lüftungskanal",
    unterschrift: "Visualisierung: Technikmodule, System in Entwicklung",
  },
];

const KopfBilder = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [aktiv, setAktiv] = useState(0);

  useEffect(() => {
    if (!api) return;
    const beiAuswahl = () => setAktiv(api.selectedScrollSnap());
    beiAuswahl();
    api.on("select", beiAuswahl);
    return () => {
      api.off("select", beiAuswahl);
    };
  }, [api]);

  const { Icon: UnterschriftIcon, unterschrift } = kopfBilder[aktiv];

  return (
    <motion.figure
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[2rem] bg-[#0C2D48] shadow-2xl shadow-black/30"
    >
      <Carousel setApi={setApi} aria-label="Bilder: Becken und Technik">
        <CarouselContent className="ml-0">
          {kopfBilder.map((b, i) => (
            <CarouselItem
              key={b.label}
              className="pl-0"
              aria-label={`Bild ${i + 1} von ${kopfBilder.length}: ${b.label}`}
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={b.src}
                  alt={b.alt}
                  className="absolute inset-0 w-full h-full object-cover"
                  decoding="async"
                  loading={i === 0 ? "eager" : "lazy"}
                  draggable={false}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div
        role="group"
        aria-label="Bild wählen"
        className="absolute left-4 top-4 inline-flex gap-1 rounded-full bg-[#0C2D48]/85 backdrop-blur-sm p-1"
      >
        {kopfBilder.map((b, i) => (
          <button
            key={b.label}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-pressed={aktiv === i}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              aktiv === i ? "bg-[#C6FF00] text-[#0C2D48]" : "text-white hover:bg-white/10"
            }`}
          >
            <b.Icon className="w-3.5 h-3.5" strokeWidth={2} />
            {b.label}
          </button>
        ))}
      </div>
      <figcaption
        aria-live="polite"
        className="absolute left-4 bottom-4 max-w-[calc(100%-2rem)] inline-flex items-center gap-2 rounded-2xl bg-[#0C2D48]/85 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-white"
      >
        <UnterschriftIcon className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
        {unterschrift}
      </figcaption>
    </motion.figure>
  );
};

/** Beschreibung für Suchmaschinen und Link-Vorschau. */
const BESCHREIBUNG =
  "SWIM1 Berlin entwickelt modulare Bädertechnik für Lehr- und Therapiebäder: Becken, Wasseraufbereitung, Heizung, Wärmerückgewinnung und Lüftung als ein System.";

const Baedertechnik = () => (
  <div className="min-h-screen md:hyphens-manual">
    <Helmet>
      <title>Technik &amp; Engineering für Lehr- und Therapiebäder | SWIM1</title>
      <meta name="description" content={BESCHREIBUNG} />
      <link rel="canonical" href="https://swim1.de/pools/technik" />
      {/* Link-Vorschau (WhatsApp, LinkedIn, Mail): eigener Titel, Text und Bild statt der Angaben der Startseite. */}
      <meta property="og:title" content="Technik & Engineering für Lehr- und Therapiebäder | SWIM1" />
      <meta property="og:description" content={BESCHREIBUNG} />
      <meta property="og:url" content="https://swim1.de/pools/technik" />
      <meta property="og:image" content={`https://swim1.de${technikraum}`} />
      <meta
        property="og:image:alt"
        content="Visualisierung eines Technikraums mit Filterkesseln, Pumpen und Dosiertechnik"
      />
      <meta name="twitter:title" content="Technik & Engineering für Lehr- und Therapiebäder | SWIM1" />
      <meta name="twitter:description" content={BESCHREIBUNG} />
      <meta name="twitter:image" content={`https://swim1.de${technikraum}`} />
    </Helmet>
    <PoolsHeader />

    {/* ─── HERO ─── */}
    <section className="bg-gradient-water">
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00]" />
            Technik &amp; Engineering · SWIM1 Berlin
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight lg:leading-[1.08] mb-6">
            Modulare Technik für Lehr- und Therapiebäder.
          </h1>
          <p className="text-lg text-white/85 leading-relaxed max-w-xl">
            SWIM1 Berlin entwickelt Becken, Wasseraufbereitung, Heizung, Wärmerückgewinnung und Lüftung als ein
            abgestimmtes System. Für Träger und Betreiber im öffentlichen Bereich.
          </p>
          <ul className="mt-7 space-y-2.5 text-white/90">
            {["Vorgefertigt in Modulen", "Aufgestellt in Bestandsflächen", "Rückbaubar geplant"].map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#C6FF00] flex-shrink-0" strokeWidth={2.5} />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/kontakt?thema=technik"
              onClick={() => window.scrollTo({ top: 0 })}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-base text-[#0C2D48] transition-all bg-[#C6FF00] hover:bg-[#B0E000] hover:scale-105 active:scale-[0.97]"
              style={{ boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" }}
            >
              Projekt besprechen <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#system"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-base text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              So funktioniert es <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        <KopfBilder />
      </div>
    </section>

    {/* ─── MODULE ─── */}
    <section id="system" className="py-16 md:py-24 bg-white scroll-mt-4">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...einblenden} className="max-w-2xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Ein System, fünf Module.
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Jedes Modul ist auf die anderen abgestimmt. Die Steuerung verbindet sie zu einer Anlage.
          </p>
        </motion.div>

        {/* Ein Rahmen für das ganze System: die Steuerung links (schmal: oben), daneben die fünf Module. */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 rounded-[2rem] bg-secondary p-3 sm:p-5 lg:p-6">
          <motion.div {...einblenden} className="flex flex-col rounded-3xl bg-[#0C2D48] p-7 text-white">
            <div className="flex items-center justify-between mb-5">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <Gauge className="w-7 h-7 text-[#C6FF00]" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-white/50">verbindet alles</span>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold mb-2">Steuerung</h3>
            <p className="text-white/80 leading-relaxed">
              Mess-, Steuer- und Regeltechnik führt Wasser, Wärme und Luft in einem System zusammen.
            </p>
            <dl className="mt-6 lg:mt-auto grid grid-cols-2 lg:grid-cols-1 gap-x-5 gap-y-5 border-t border-white/15 pt-6">
              {steuerung.map((p) => (
                <div key={p.titel}>
                  <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">{p.titel}</dt>
                  <dd className="text-[15px] leading-snug text-white/85">{p.text}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            {bausteine.map((m, i) => (
              <motion.div
                key={m.titel}
                {...einblenden}
                transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
                className={`relative rounded-3xl border border-slate-200 bg-white p-7 shadow-soft ${i === 0 ? "sm:col-span-2" : ""}`}
              >
                <span aria-hidden="true" className={SIGNAL} />
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                    <m.Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{m.titel}</h3>
                <p className="text-slate-600 leading-relaxed">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ─── PRINZIPSCHEMA ─── */}
    <section className="py-16 md:py-24 bg-[#0C2D48]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">So greift alles ineinander.</h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Wasser, Luft und Wärme laufen in Kreisläufen. Die Wärme der Abluft bleibt in der Anlage.
          </p>
        </motion.div>
        <motion.div {...einblenden}>
          <div className="hidden lg:block rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <PrinzipschemaGrafik />
          </div>
          <div className="lg:hidden">
            <PrinzipschemaListe />
          </div>
          <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="hidden lg:block">
              <PrinzipschemaLegende />
            </div>
            <p className="text-sm text-white/55">Prinzipschema, vereinfachte Darstellung.</p>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ─── ABLAUF ─── */}
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...einblenden} className="max-w-2xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">So entsteht ein Bad.</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Von der ersten Berechnung bis zur Übergabe aus einer Hand.
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-5">
          {schritte.map((s, i) => (
            <motion.li
              key={s.titel}
              {...einblenden}
              transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
              className="flex md:flex-col items-start gap-4 md:gap-0"
            >
              <div className="flex items-center md:w-full md:mb-5">
                <span className="flex-shrink-0 w-11 h-11 rounded-full bg-[#0C2D48] text-[#C6FF00] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                {i < schritte.length - 1 && <span className="hidden md:block flex-1 h-px bg-slate-200 ml-4" />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{s.titel}</h3>
                <p className="text-slate-600 leading-relaxed text-[15px]">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div {...einblenden} className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="rounded-3xl bg-secondary/60 p-7 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Das Gebäude stellt</h3>
            <ul className="space-y-2.5 text-slate-700">
              {gebaeude.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-[#0C2D48] p-7 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0C2D48] mb-4">
              Das System bringt mit
            </h3>
            <ul className="space-y-2.5 text-slate-700">
              {system.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#19566B] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ─── FÜR WEN ─── */}
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...einblenden} className="max-w-2xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Für wen.</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Für alle, die Wasserfläche schaffen wollen, ohne ein Hallenbad zu bauen.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {zielgruppen.map((z, i) => (
            <motion.div key={z.titel} {...einblenden} transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}>
              <div className="w-14 h-14 rounded-2xl bg-white text-[#0C2D48] flex items-center justify-center shadow-soft border border-slate-200 mb-4">
                <z.Icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{z.titel}</h3>
              <p className="text-slate-600 leading-relaxed">{z.text}</p>
            </motion.div>
          ))}
        </div>
        <motion.p {...einblenden} className="mt-12 md:mt-14 max-w-3xl text-slate-600 leading-relaxed">
          Zuerst setzen wir das System an eigenen Standorten der SWIM1-Gruppe ein. Den Anfang macht Berlin-Tempelhof.
          Weitere Standorte sind in Planung, auch außerhalb Berlins.
        </motion.p>
      </div>
    </section>

    {/* ─── REFERENZANLAGE ─── */}
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.figure
          {...einblenden}
          className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#0b1f33] shadow-xl shadow-slate-300/40"
        >
          <img
            src={tempelhofUebersicht}
            alt="Visualisierung der geplanten Anlage in Berlin-Tempelhof von oben: Becken, Umkleiden und Technikraum mit Filtern"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute left-[60%] top-[30%] rounded-full bg-[#0C2D48]/90 px-3 py-1 text-xs font-semibold text-white">
            Becken
          </span>
          <span className="absolute left-[9%] top-[86%] rounded-full bg-[#C6FF00] px-3 py-1 text-xs font-semibold text-[#0C2D48]">
            Technikraum mit Filtern
          </span>
          <figcaption className="absolute right-4 top-4 rounded-full bg-[#0C2D48]/85 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-white">
            Visualisierung, Planungsstand
          </figcaption>
        </motion.figure>

        <motion.div {...einblenden}>
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0C2D48] mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#19566B]" />
            In Planung · Eröffnung 2027
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-5">
            Referenzanlage Berlin-Tempelhof.
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            Im Tempelhofer Hafen entsteht die erste Anlage. Sie ist zugleich Schwimmschule und Vorführanlage: Hier
            zeigen wir Auslegung, Technik und Betrieb im Alltag.
          </p>
          <ul className="space-y-2.5 text-slate-700">
            {referenz.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#19566B] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-500">Planungsstand {STAND}. Änderungen vorbehalten.</p>
          <Link
            to="/standorte/berlin-tempelhof"
            onClick={() => window.scrollTo({ top: 0 })}
            className="mt-5 inline-flex items-center gap-2 font-semibold text-[#0C2D48] hover:underline"
          >
            Zum Standort Berlin-Tempelhof <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>

    {/* ─── KONTAKT ─── */}
    <section className="pb-16 md:pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...einblenden} className="rounded-[2rem] bg-gradient-water px-7 py-12 md:px-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Fläche vorhanden, Bad gesucht?
              </h2>
              <p className="text-white/85 text-lg leading-relaxed">
                Im ersten Gespräch klären wir Fläche, Nutzung und Anschlüsse.
              </p>
            </div>
            <Link
              to="/kontakt?thema=technik"
              onClick={() => window.scrollTo({ top: 0 })}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-base text-[#0C2D48] transition-all bg-[#C6FF00] hover:bg-[#B0E000] hover:scale-105 active:scale-[0.97] flex-shrink-0"
              style={{ boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" }}
            >
              Kontakt aufnehmen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
        <p className="mt-8 text-sm text-slate-500 leading-relaxed">
          Ein Angebot der SWIM1 Berlin GmbH. Standort: Tempelhofer Hafen, Tempelhofer Damm 227, 12099 Berlin (im Aufbau,
          Eröffnung 2027). Stand {STAND}: Das System ist in Entwicklung.
        </p>
      </div>
    </section>

    <HomeFooter />
  </div>
);

export default Baedertechnik;
