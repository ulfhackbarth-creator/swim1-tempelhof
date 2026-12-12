import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUp, Check } from "lucide-react";
import HomeFooter from "@/components/home/HomeFooter";
import { PoolsHeader, PoolsHero } from "@/components/pools/PoolsBausteine";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  NACHFOLGE_KONTAKT,
  NACHFOLGE_START,
  nachfolgeAnsprechpartner as ansprechpartner,
  nachfolgeFragen,
  nachfolgeKopf as kopf,
  nachfolgeKontakt,
  nachfolgeSchritte,
  nachfolgeThemen,
} from "@/data/nachfolgeData";
import { GOOGLE_STAND, googleGesamt } from "@/data/testimonialData";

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

const TITEL = "text-3xl md:text-5xl font-bold tracking-tight";

/**
 * Sechs Boxen im Raster: eine Spalte, ab md zwei, ab lg drei. Die Antwort steht im Quelltext hinter den Boxen
 * und rückt über „order“ direkt unter die Zeile der gewählten Box. Boxen tragen ungerade Plätze (1, 3, … 11),
 * die Antwort den geraden Platz nach der letzten Box ihrer Zeile.
 */
const BOX_PLATZ = ["order-1", "order-3", "order-5", "order-7", "order-9", "order-11"];
const ANTWORT_PLATZ = [
  "order-2 md:order-4 lg:order-6",
  "order-4 md:order-4 lg:order-6",
  "order-6 md:order-8 lg:order-6",
  "order-8 md:order-8 lg:order-12",
  "order-10 md:order-12 lg:order-12",
  "order-12 md:order-12 lg:order-12",
];

/**
 * Landingpage für Inhaber von Schwimmschulen, die eine Nachfolge suchen.
 * Alle Texte stehen in src/data/nachfolgeData.ts, die Seite ist nur Gerüst.
 * Die gewählte Frage steht als Anker in der Adresse: /nachfolge#vertraulich öffnet die Antwort.
 * Alle Kontaktknöpfe öffnen eine Mail an den Ansprechpartner (NACHFOLGE_KONTAKT ist eine mailto-Adresse).
 */
const Nachfolge = () => {
  const { hash, key } = useLocation();
  const index = nachfolgeThemen.findIndex((t) => `#${t.slug}` === hash);
  const gewaehlt = index >= 0 ? nachfolgeThemen[index] : undefined;
  const boxen = useRef<(HTMLDivElement | null)[]>([]);

  // Nach der Auswahl die gewählte Box nach oben holen, die Antwort steht darunter.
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
        <title>{kopf.seitentitel}</title>
        <meta name="description" content={kopf.einleitung} />
        <link rel="canonical" href={`https://swim1.de${NACHFOLGE_START}`} />
        {/* Link-Vorschau (WhatsApp, LinkedIn, Mail): eigener Titel, Text und Bild statt der Angaben der Startseite. */}
        <meta property="og:title" content={kopf.vorschauTitel} />
        <meta property="og:description" content={kopf.einleitung} />
        <meta property="og:url" content={`https://swim1.de${NACHFOLGE_START}`} />
        <meta property="og:image" content={`https://swim1.de${kopf.bild.src}`} />
        <meta property="og:image:alt" content={kopf.bild.alt} />
        <meta name="twitter:title" content={kopf.vorschauTitel} />
        <meta name="twitter:description" content={kopf.einleitung} />
        <meta name="twitter:image" content={`https://swim1.de${kopf.bild.src}`} />
      </Helmet>
      <PoolsHeader schild="Nachfolge" start={NACHFOLGE_START} kontakt={NACHFOLGE_KONTAKT} mitLeiste={false} />

      <PoolsHero
        kicker={kopf.kicker}
        h1={kopf.h1}
        einleitung={kopf.einleitung}
        haken={kopf.haken}
        bild={kopf.bild}
        sprung={{ href: "#fragen-der-inhaber", label: kopf.sprung }}
        kontakt={NACHFOLGE_KONTAKT}
        knopf={kopf.knopf}
        ohneTrennung
      />

      {/* ─── FRAGEN DER INHABER ─── */}
      <section id="fragen-der-inhaber" className="py-16 md:py-24 bg-white scroll-mt-4">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-14">
            <h2 className={`${TITEL} text-slate-900 mb-4`}>{kopf.themenTitel}</h2>
            <p className="text-slate-600 text-lg leading-relaxed">{kopf.themenText}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-5">
            {nachfolgeThemen.map((t, i) => {
              const aktiv = i === index;
              return (
                <motion.div
                  key={t.slug}
                  ref={(el) => {
                    boxen.current[i] = el;
                  }}
                  {...einblenden}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: "easeOut" }}
                  className={`relative scroll-mt-8 ${BOX_PLATZ[i]}`}
                >
                  {/* Ein Klick öffnet die Antwort, ein zweiter Klick auf dieselbe Box schließt sie wieder. */}
                  <Link
                    to={aktiv ? NACHFOLGE_START : `${NACHFOLGE_START}#${t.slug}`}
                    replace
                    aria-expanded={aktiv}
                    aria-controls="nachfolge-antwort"
                    className={`group flex h-full flex-col hyphens-manual rounded-3xl border-2 border-[#0C2D48] p-6 transition-colors duration-200 xl:p-7 ${
                      aktiv ? "bg-[#0C2D48]" : "bg-white hover:bg-[#0C2D48] focus-visible:bg-[#0C2D48]"
                    }`}
                  >
                    <h3
                      className={`text-2xl font-bold leading-tight tracking-tight transition-colors ${
                        aktiv ? "text-white" : "text-[#0C2D48] group-hover:text-white group-focus-visible:text-white"
                      }`}
                    >
                      {t.titel}
                    </h3>
                    <span className="mb-4 mt-4 block h-1.5 w-12 rounded-full bg-[#C6FF00]" />
                    <p
                      className={`leading-relaxed transition-colors ${
                        aktiv ? "text-white/85" : "text-slate-700 group-hover:text-white/85 group-focus-visible:text-white/85"
                      }`}
                    >
                      {t.satz}
                    </p>
                    <span className="mt-auto block pt-7">
                      <span className="flex items-center justify-between rounded-full bg-[#C6FF00] px-5 py-3 text-sm font-semibold text-[#0C2D48]">
                        {aktiv ? "Schließen" : "Mehr dazu"}
                        {aktiv ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />}
                      </span>
                    </span>
                  </Link>
                  {aktiv && <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-[#0C2D48]" aria-hidden="true" />}
                </motion.div>
              );
            })}

            {gewaehlt && (
              <motion.div
                key={gewaehlt.slug}
                id="nachfolge-antwort"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`col-span-full overflow-hidden rounded-3xl border-2 border-[#0C2D48] bg-white hyphens-manual ${ANTWORT_PLATZ[index]}`}
              >
                <div className="bg-[#0C2D48] px-5 py-8 sm:px-8 md:px-10 md:py-10">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#C6FF00]">{gewaehlt.titel}</p>
                  <h3 className="max-w-3xl text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-white">
                    {gewaehlt.ueberschrift}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-white/85">{gewaehlt.einleitung}</p>
                </div>
                <div className="space-y-8 px-5 py-8 sm:px-8 md:px-10 md:py-10">
                  {gewaehlt.punkte && (
                    <ul className={`grid grid-cols-1 gap-4 lg:gap-5 ${gewaehlt.punkte.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                      {gewaehlt.punkte.map((p) => (
                        <li key={p} className="flex items-start gap-3 rounded-2xl bg-secondary/60 p-5 text-slate-800">
                          <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#19566B]" strokeWidth={2.5} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-col gap-5 rounded-2xl bg-[#0C2D48] px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
                    <div className="flex items-center gap-4">
                      <img
                        src={ansprechpartner.bild}
                        alt={ansprechpartner.name}
                        width={56}
                        height={56}
                        className="h-14 w-14 flex-shrink-0 rounded-full object-cover ring-2 ring-white/20"
                        loading="lazy"
                        decoding="async"
                      />
                      <div>
                        <p className="text-xl font-bold tracking-tight text-white">{nachfolgeKontakt.titel}</p>
                        <p className="mt-1 text-white/80">
                          {ansprechpartner.name} · {nachfolgeKontakt.kurz}
                        </p>
                      </div>
                    </div>
                    <a
                      href={NACHFOLGE_KONTAKT}
                      className="inline-flex flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C6FF00] px-5 py-3 font-semibold sm:px-6 text-[#0C2D48] transition-colors hover:bg-[#B0E000]"
                    >
                      {nachfolgeKontakt.knopf} <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ─── ABLAUF ─── */}
      <section className="py-16 md:py-24 bg-secondary/60">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-14">
            <h2 className={`${TITEL} text-slate-900 mb-4`}>{kopf.ablaufTitel}</h2>
            <p className="text-slate-600 text-lg leading-relaxed">{kopf.ablaufText}</p>
          </motion.div>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {nachfolgeSchritte.map((schritt, i) => (
              <motion.li
                key={schritt.titel}
                {...einblenden}
                transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
                className="flex items-start gap-4 lg:flex-col lg:gap-0"
              >
                <div className="flex items-center lg:mb-4 lg:w-full">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#0C2D48] font-bold text-[#C6FF00]">
                    {i + 1}
                  </span>
                  {i < nachfolgeSchritte.length - 1 && <span className="ml-4 hidden h-px flex-1 bg-slate-300 lg:block" />}
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-slate-900">{schritt.titel}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{schritt.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── WER ÜBERNIMMT ─── */}
      <section className="py-16 md:py-24 bg-[#0C2D48]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="max-w-2xl mb-10 md:mb-12">
            <h2 className={`${TITEL} text-white mb-4`}>{kopf.erfahrungTitel}</h2>
            <p className="text-white/80 text-lg leading-relaxed">{kopf.erfahrungText}</p>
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
            <Link to="/standorte" onClick={nachOben} className="inline-flex items-center gap-2 font-semibold text-white hover:underline">
              Alle Standorte ansehen <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── HÄUFIGE FRAGEN ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div {...einblenden} className="mb-8 md:mb-10">
            <h2 className={`${TITEL} text-slate-900`}>{kopf.fragenTitel}</h2>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-3">
            {nachfolgeFragen.map((f, i) => (
              <AccordionItem
                key={f.frage}
                value={`frage-${i}`}
                className="rounded-2xl border-2 border-slate-200 px-6 data-[state=open]:border-[#0C2D48]"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-slate-900 hover:no-underline py-5">{f.frage}</AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-slate-600">{f.antwort}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ─── ANSPRECHPARTNER ─── */}
      <section id="kontakt" className="pb-16 md:pb-24 bg-white scroll-mt-4">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...einblenden} className="rounded-[2rem] bg-gradient-water px-6 py-10 sm:px-10 md:px-14 md:py-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">{nachfolgeKontakt.titel}</h2>
                <p className="max-w-xl text-lg leading-relaxed text-white/85">{nachfolgeKontakt.text}</p>
                <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <img
                    src={ansprechpartner.bild}
                    alt={ansprechpartner.name}
                    width={112}
                    height={112}
                    className="h-24 w-24 flex-shrink-0 rounded-full object-cover ring-4 ring-white/15 md:h-28 md:w-28"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <p className="text-xl font-bold tracking-tight text-white">{ansprechpartner.name}</p>
                    <p className="text-white/75">{ansprechpartner.aufgabe}</p>
                    <a href={NACHFOLGE_KONTAKT} className="mt-1 inline-block break-words font-semibold text-[#C6FF00] hover:underline">
                      {ansprechpartner.mail}
                    </a>
                  </div>
                </div>
              </div>
              <a
                href={NACHFOLGE_KONTAKT}
                className="inline-flex flex-shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#C6FF00] px-7 py-3.5 text-base font-semibold text-[#0C2D48] transition-all hover:scale-105 hover:bg-[#B0E000] active:scale-[0.97] md:self-end"
                style={{ boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" }}
              >
                {nachfolgeKontakt.knopf} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
};

export default Nachfolge;
