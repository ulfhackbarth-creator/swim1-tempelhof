import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import HomeFooter from "@/components/home/HomeFooter";
import { PoolsHeader, PoolsHero, PoolsKontakt } from "@/components/pools/PoolsBausteine";
import PoolsDetail from "@/components/pools/PoolsDetail";
import { POOLS_START, POOLS_TECHNIK, poolsSeiten } from "@/data/poolsData";
import { GOOGLE_STAND, googleGesamt } from "@/data/testimonialData";
import schwimmkursKinder from "@/assets/pools/schwimmkurs-kinder.jpg";

/** Satz unter der Überschrift, zugleich Beschreibung für Suchmaschinen und Link-Vorschau. */
const EINLEITUNG =
  "SWIM1 mietet Wasserzeiten und ganze Bäder, bringt stillgelegte Becken zurück in Betrieb und zieht als Ankermieter in neue Objekte und Schwimmhallen ein.";

/** Zahlen, die schon auf der Seite der Schwimmschule stehen. Die Google-Angabe kommt aus derselben Quelle wie dort. */
const erfahrung = [
  { wert: "5", text: "Schwimmschul-Standorte in Berlin unter der Marke WellenFlitzer" },
  {
    wert: googleGesamt.note,
    text: `Sterne bei Google aus ${googleGesamt.anzahl} Bewertungen der fünf Standorte, Stand ${GOOGLE_STAND}`,
  },
  { wert: "2027", text: "Berlin-Tempelhof und Köln-Vingst sind in Planung" },
];

const einblenden = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const nachOben = () => window.scrollTo({ top: 0 });

/**
 * Reihenfolge im Raster. Die Details stehen im Quelltext hinter den vier Boxen und rücken über „order“
 * an ihren Platz: schmal direkt unter die gewählte Box, mittel unter deren Zeile, breit unter alle vier.
 */
const BOX_PLATZ = ["order-1", "order-2", "order-3", "order-4"];
const DETAIL_PLATZ = ["order-1 sm:order-2 lg:order-4", "order-2 lg:order-4", "order-3 sm:order-4", "order-4"];

const PoolsUebersicht = () => {
  // Die Auswahl steht als Anker in der Adresse: /pools#fonds öffnet die Details für Fonds.
  const { hash, key } = useLocation();
  const index = poolsSeiten.findIndex((s) => `#${s.slug}` === hash);
  const gewaehlt = index >= 0 ? poolsSeiten[index] : undefined;
  const boxen = useRef<(HTMLDivElement | null)[]>([]);

  // Nach der Auswahl die gewählte Box nach oben holen, die Details stehen direkt darunter.
  useEffect(() => {
    if (index < 0) return;
    const warten = window.setTimeout(() => {
      const box = boxen.current[index];
      if (!box) return;
      const weit = Math.abs(box.getBoundingClientRect().top) > window.innerHeight * 1.5;
      const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollIntoView({ behavior: weit || ruhig ? "auto" : "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(warten);
  }, [index, key]);

  return (
    <div className="min-h-screen md:hyphens-manual">
      <Helmet>
        <title>Für Bäder und Immobilien: Betrieb, Kurse und Technik | SWIM1</title>
        <meta name="description" content={EINLEITUNG} />
        <link rel="canonical" href="https://swim1.de/pools" />
        {/* Link-Vorschau (WhatsApp, LinkedIn, Mail): eigener Titel, Text und Bild statt der Angaben der Startseite. */}
        <meta property="og:title" content="Für Bäder und Immobilien | SWIM1" />
        <meta property="og:description" content={EINLEITUNG} />
        <meta property="og:url" content="https://swim1.de/pools" />
        <meta property="og:image" content={`https://swim1.de${schwimmkursKinder}`} />
        <meta property="og:image:alt" content="Trainerin im Wasser mit einem Kind an einer gelben Schwimmnudel" />
        <meta name="twitter:title" content="Für Bäder und Immobilien | SWIM1" />
        <meta name="twitter:description" content={EINLEITUNG} />
        <meta name="twitter:image" content={`https://swim1.de${schwimmkursKinder}`} />
      </Helmet>
      <PoolsHeader />

      <PoolsHero
        kicker="Für Bäder und Immobilien"
        h1="Ein Betreiber für Ihr Becken, Ihre Fläche, Ihre Halle."
        einleitung={EINLEITUNG}
        haken={[
          "Kurse vom Babyschwimmen bis zum Reha-Sport",
          "Ein fester Ansprechpartner",
          "Fünf Schwimmschul-Standorte in Berlin (WellenFlitzer)",
        ]}
        bild={{
          src: schwimmkursKinder,
          alt: "Trainerin im Wasser mit einem Kind, das sich an einer gelben Schwimmnudel festhält",
          unterschrift: "Schwimmkurs für Kinder",
        }}
        sprung={{ href: "#zielgruppen", label: "Was passt zu Ihnen" }}
      />

      {/* ─── ZIELGRUPPEN ─── */}
      <section id="zielgruppen" className="py-16 md:py-24 bg-white scroll-mt-4">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Die passende Lösung für Sie.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Wählen Sie, was auf Sie zutrifft. Ein Klick zeigt die Details direkt darunter.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
            {poolsSeiten.map((s, i) => {
              const aktiv = i === index;
              return (
                <motion.div
                  key={s.slug}
                  ref={(el) => {
                    boxen.current[i] = el;
                  }}
                  {...einblenden}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
                  className={`relative scroll-mt-32 ${BOX_PLATZ[i]}`}
                >
                  {/* Ein Klick öffnet die Details, ein zweiter Klick auf dieselbe Box schließt sie wieder. */}
                  <Link
                    to={aktiv ? POOLS_START : s.pfad}
                    replace
                    aria-expanded={aktiv}
                    aria-controls="pools-details"
                    className={`group flex h-full flex-col hyphens-manual rounded-3xl border-2 border-[#0C2D48] p-6 transition-colors duration-200 lg:p-5 xl:p-6 ${
                      aktiv ? "bg-[#0C2D48]" : "bg-white hover:bg-[#0C2D48] focus-visible:bg-[#0C2D48]"
                    }`}
                  >
                    <h3
                      className={`text-2xl font-bold leading-tight tracking-tight transition-colors lg:min-h-[3.75rem] ${
                        aktiv ? "text-white" : "text-[#0C2D48] group-hover:text-white group-focus-visible:text-white"
                      }`}
                    >
                      {s.zielgruppe}
                    </h3>
                    <span className="mb-4 mt-4 block h-1.5 w-12 rounded-full bg-[#C6FF00]" />
                    <p
                      className={`mb-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        aktiv
                          ? "text-[#C6FF00]"
                          : "text-[#19566B] group-hover:text-[#C6FF00] group-focus-visible:text-[#C6FF00]"
                      }`}
                    >
                      {s.stichwort}
                    </p>
                    <p
                      className={`leading-relaxed transition-colors ${
                        aktiv
                          ? "text-white/85"
                          : "text-slate-700 group-hover:text-white/85 group-focus-visible:text-white/85"
                      }`}
                    >
                      {s.satz}
                    </p>
                    <span className="mt-auto block pt-7">
                      <span className="flex items-center justify-between rounded-full bg-[#C6FF00] px-5 py-3 text-sm font-semibold text-[#0C2D48]">
                        {aktiv ? "Details schließen" : "Details ansehen"}
                        {aktiv ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : (
                          <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                        )}
                      </span>
                    </span>
                  </Link>
                  {/* Kleine Spitze: verbindet die gewählte Box mit den Details darunter. */}
                  {aktiv && (
                    <span
                      className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-[#0C2D48]"
                      aria-hidden="true"
                    />
                  )}
                </motion.div>
              );
            })}

            {gewaehlt && (
              <div id="pools-details" className={`col-span-full ${DETAIL_PLATZ[index]}`}>
                <PoolsDetail key={gewaehlt.slug} seite={gewaehlt} />
              </div>
            )}
          </div>

          <motion.div {...einblenden} className="mt-8 md:mt-10">
            <Link
              to={POOLS_TECHNIK}
              onClick={nachOben}
              className="font-semibold text-[#0C2D48] hyphens-manual hover:underline"
            >
              Dazu: Technik & Engineering für Lehr- und Therapiebäder
              <ArrowRight className="ml-2 inline-block h-4 w-4 align-[-2px]" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── ERFAHRUNG ─── */}
      <section className="py-16 md:py-24 bg-[#0C2D48]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Erfahrung aus dem laufenden Betrieb.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Unsere Kurse laufen heute an fünf Standorten in Berlin. Die ersten Standorte unter der Marke SWIM1 sind in
              Planung.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {erfahrung.map((e, i) => (
              <motion.div
                key={e.text}
                {...einblenden}
                transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7"
              >
                <p className="text-4xl md:text-5xl font-bold tracking-tight text-[#C6FF00] mb-2">{e.wert}</p>
                <p className="text-white/85 leading-relaxed">{e.text}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...einblenden} className="mt-8">
            <Link
              to="/standorte"
              onClick={nachOben}
              className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
            >
              Alle Standorte ansehen <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="pt-16 md:pt-24 bg-white" />
      <PoolsKontakt
        titel="Becken, Fläche oder Projekt?"
        text="Im ersten Gespräch klären wir, welcher Weg zu Ihnen passt."
      />

      <HomeFooter />
    </div>
  );
};

export default PoolsUebersicht;
