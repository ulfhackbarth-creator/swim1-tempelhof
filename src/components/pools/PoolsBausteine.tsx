import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Waves } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { POOLS_KONTAKT, POOLS_START, poolsNavigation } from "@/data/poolsData";

const nachOben = () => window.scrollTo({ top: 0 });

/** Kontaktziel: Seiten der Website über den Router, eine Mailadresse (mailto:) als normaler Link. */
const ZielLink = ({
  ziel,
  className,
  style,
  children,
}: {
  ziel: string;
  className: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) =>
  ziel.startsWith("mailto:") ? (
    <a href={ziel} className={className} style={style}>
      {children}
    </a>
  ) : (
    <Link to={ziel} onClick={nachOben} className={className} style={style}>
      {children}
    </Link>
  );

const KNOPF_LIME =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-[#0C2D48] transition-all bg-[#C6FF00] hover:bg-[#B0E000] hover:scale-105 active:scale-[0.97]";
const SCHATTEN_LIME = { boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" };

interface HeaderProps {
  /** Schild neben „SWIM1“, z. B. „Pools“ oder „Nachfolge“. */
  schild?: string;
  /** Ziel des Logos. */
  start?: string;
  kontakt?: string;
  /** Zweite Zeile mit den Seiten des Bereichs „Für Bäder und Immobilien“. */
  mitLeiste?: boolean;
}

/**
 * Kopf des Bereichs „Für Bäder und Immobilien“.
 * Statt der Kurs-Leiste der Schwimmschule zeigt die zweite Zeile die Seiten des Bereichs.
 * Eigenständige Seiten wie /nachfolge nutzen denselben Kopf mit eigenem Schild und ohne Leiste.
 */
export const PoolsHeader = ({
  schild = "Pools",
  start = POOLS_START,
  kontakt = POOLS_KONTAKT,
  mitLeiste = true,
}: HeaderProps = {}) => {
  // Die vier Zielgruppen sind Anker auf der Übersicht (/pools#fonds), deshalb zählt der Anker mit.
  const { pathname, hash } = useLocation();
  const ort = poolsNavigation.some((n) => n.pfad === pathname + hash) ? pathname + hash : pathname;
  const leiste = useRef<HTMLElement>(null);
  const aktiverLink = useRef<HTMLAnchorElement | null>(null);

  // Beim Herunterscrollen ausblenden, beim Hochscrollen wieder zeigen (wie im Kopf der Schwimmschule).
  const [sichtbar, setSichtbar] = useState(true);
  const letzteY = useRef(0);
  const beimScrollen = useCallback(() => {
    const y = window.scrollY;
    const delta = y - letzteY.current;
    if (y < 50) setSichtbar(true);
    else if (delta > 0) setSichtbar(false);
    else if (delta < -5) setSichtbar(true);
    letzteY.current = y;
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", beimScrollen, { passive: true });
    return () => window.removeEventListener("scroll", beimScrollen);
  }, [beimScrollen]);

  // Auf schmalen Bildschirmen den aktiven Eintrag in die Mitte der Leiste holen.
  useEffect(() => {
    const l = leiste.current;
    const a = aktiverLink.current;
    if (l && a) l.scrollLeft = a.offsetLeft - l.offsetWidth / 2 + a.offsetWidth / 2;
  }, [ort]);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-[#0C2D48] transition-transform duration-300 ${sichtbar ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <Link
          to={start}
          onClick={nachOben}
          className="flex items-center gap-2.5"
          aria-label={`SWIM1 ${schild}, zum Anfang`}
        >
          <Waves className="w-5 h-5 text-white" />
          <span className="font-bold text-lg text-white tracking-tight">SWIM1</span>
          <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6FF00]">
            {schild}
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            onClick={nachOben}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium text-white/75 hover:text-white hover:bg-white/10 transition-colors"
          >
            Zur Schwimmschule <ArrowUpRight className="w-4 h-4" />
          </Link>
          <ZielLink
            ziel={kontakt}
            className="inline-flex items-center rounded-full bg-[#C6FF00] px-4 py-2 text-sm font-semibold text-[#0C2D48] hover:bg-[#B0E000] transition-colors"
          >
            Kontakt
          </ZielLink>
        </div>
      </div>

      {mitLeiste && (
        <nav
          ref={leiste}
          aria-label="Für Bäder und Immobilien"
          className="max-w-6xl mx-auto px-4 md:px-6 pb-3 pt-1 flex flex-row gap-2 overflow-x-auto scrollbar-hide border-t border-white/10"
        >
          {poolsNavigation.map((n) => {
            const aktiv = ort === n.pfad;
            return (
              <Link
                key={n.pfad}
                to={n.pfad}
                ref={aktiv ? aktiverLink : undefined}
                // Bei einem Anker holt die Übersicht die gewählte Box selbst ins Bild.
                onClick={n.pfad.includes("#") ? undefined : nachOben}
                aria-current={aktiv ? "page" : undefined}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-all duration-200 ${
                  aktiv
                    ? "bg-white/15 border border-accent text-white font-bold"
                    : "bg-transparent border border-transparent text-white/70 font-medium hover:text-white hover:bg-white/5"
                }`}
              >
                <n.Icon className="w-4 h-4" />
                <span className="hidden xl:inline">{n.label}</span>
                <span className="xl:hidden">{n.kurz}</span>
              </Link>
            );
          })}
          <Link
            to="/"
            onClick={nachOben}
            className="sm:hidden flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-white/70 hover:text-white"
          >
            Zur Schwimmschule <ArrowUpRight className="w-4 h-4" />
          </Link>
        </nav>
      )}
    </header>
  );
};

interface HeroProps {
  kicker: string;
  h1: string;
  einleitung: string;
  haken: string[];
  bild: { src: string; alt: string; unterschrift: string };
  /** Zweiter Knopf: Sprung zu einem Abschnitt der Seite. */
  sprung: { href: string; label: string };
  /** Erster Knopf: Ziel (Seite oder mailto:) und Beschriftung, Standard ist das Kontaktformular mit Thema „Bäder & Immobilien“. */
  kontakt?: string;
  knopf?: string;
  /** Überschrift nur an Leerzeichen umbrechen, ohne Silbentrennung (lange Wörter wie „Schwimmschule“). */
  ohneTrennung?: boolean;
}

export const PoolsHero = ({
  kicker,
  h1,
  einleitung,
  haken,
  bild,
  sprung,
  kontakt = POOLS_KONTAKT,
  knopf = "Gespräch vereinbaren",
  ohneTrennung = false,
}: HeroProps) => (
  <section className="bg-gradient-water">
    <div className="max-w-6xl mx-auto px-6 py-14 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 mb-6">
          <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#C6FF00]" />
          {kicker}
        </p>
        <h1
          className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight lg:leading-[1.08] mb-6${ohneTrennung ? " hyphens-manual" : ""}`}
        >
          {h1}
        </h1>
        <p className="text-lg text-white/85 leading-relaxed max-w-xl">{einleitung}</p>
        <ul className="mt-7 space-y-2.5 text-white/90">
          {haken.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#C6FF00] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <ZielLink ziel={kontakt} className={`${KNOPF_LIME} px-6 py-3 text-base`} style={SCHATTEN_LIME}>
            {knopf} <ArrowRight className="w-4 h-4" />
          </ZielLink>
          <a
            href={sprung.href}
            // Ohne die Adresse zu ändern: Der Anker der Adresse gehört der Auswahl der Zielgruppe.
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(sprung.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-base text-white border border-white/30 hover:bg-white/10 transition-colors"
          >
            {sprung.label} <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#0C2D48] shadow-2xl shadow-black/30"
      >
        <img src={bild.src} alt={bild.alt} className="absolute inset-0 w-full h-full object-cover" decoding="async" />
        <figcaption className="absolute left-4 bottom-4 max-w-[calc(100%-2rem)] inline-flex items-center gap-2 rounded-2xl bg-[#0C2D48]/85 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-white">
          <Waves className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
          {bild.unterschrift}
        </figcaption>
      </motion.figure>
    </div>
  </section>
);

/** Abschlussblock mit dem Weg zum Kontaktformular (oder zu einer Mailadresse). */
export const PoolsKontakt = ({
  titel,
  text,
  kontakt = POOLS_KONTAKT,
  knopf = "Kontakt aufnehmen",
}: {
  titel: string;
  text: string;
  kontakt?: string;
  knopf?: string;
}) => (
  <section className="pb-16 md:pb-24 bg-white">
    <div className="max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-[2rem] bg-gradient-water px-7 py-12 md:px-14 md:py-16"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">{titel}</h2>
            <p className="text-white/85 text-lg leading-relaxed">{text}</p>
          </div>
          <ZielLink
            ziel={kontakt}
            className={`${KNOPF_LIME} px-7 py-3.5 text-base flex-shrink-0`}
            style={SCHATTEN_LIME}
          >
            {knopf} <ArrowRight className="w-4 h-4" />
          </ZielLink>
        </div>
      </motion.div>
    </div>
  </section>
);
