import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { markenLabel, wellenflitzerHinweis } from "@/data/standorteData";
import type { Standort } from "@/data/standorteData";

/* ─── Einzelne Standortkarte ─── */

export const StandortKarte = ({ s, className = "" }: { s: Standort; className?: string }) => {
  const istBuchung = s.modus === "buchung";
  return (
    <Link
      to={s.route}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`group relative rounded-[2rem] p-6 bg-white border-2 border-slate-200 shadow-lg shadow-slate-300/50 flex flex-col text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-[#0C2D48] ${className}`}
    >
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {s.marke === "wellenflitzer" && (
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0C2D48] text-white">
            {markenLabel(s.marke)}
          </span>
        )}
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-green-100 text-green-800">
          {istBuchung ? "✓ Jetzt buchbar" : "✓ Warteliste"}
        </span>
        {s.hinweis && (
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-600">
            {s.hinweis}
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-0.5">{s.name}</h3>
      <p className="text-sm font-medium text-[#0C2D48]/80 mb-2">{s.center}</p>
      <p className="text-sm text-slate-500 mb-4 flex items-start gap-1.5">
        <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
        <span>{s.address}</span>
      </p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {s.features.map((f) => (
          <span key={f} className="text-[11px] font-medium px-2.5 py-0.5 rounded-full text-[#0C2D48] bg-secondary">
            {f}
          </span>
        ))}
      </div>
      <span className="w-full mt-auto rounded-full py-3 text-sm text-center font-semibold transition-colors bg-[#C6FF00] group-hover:bg-[#B0E000] text-[#0C2D48]">
        {istBuchung ? "Kurse & Buchung" : "Zur Warteliste"}
      </span>
    </Link>
  );
};

/* ─── Hinweissatz zu den WellenFlitzer-Standorten ─── */

export const WellenflitzerHinweis = ({ liste, className = "" }: { liste: Standort[]; className?: string }) => {
  if (!wellenflitzerHinweis || !liste.some((s) => s.marke === "wellenflitzer")) return null;
  return <p className={`text-sm md:text-base text-slate-600 max-w-2xl mx-auto ${className}`}>{wellenflitzerHinweis}</p>;
};

/* ─── Kartenreihe: Desktop als Slider, mobil als Liste ─── */

export const StandortSlider = ({ liste }: { liste: Standort[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [alleMobil, setAlleMobil] = useState(false);

  const aktualisiere = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    aktualisiere();
    window.addEventListener("resize", aktualisiere);
    return () => window.removeEventListener("resize", aktualisiere);
  }, [aktualisiere, liste.length]);

  useEffect(() => {
    setAlleMobil(false);
  }, [liste.length]);

  const scrolle = (amount: number) => scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });

  const pfeil =
    "absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors z-10";

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block relative">
        <div
          ref={scrollRef}
          onScroll={aktualisiere}
          className={`flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth pt-2 pb-3 ${liste.length <= 4 ? "justify-center" : ""}`}
          style={{ scrollSnapType: "x mandatory" }}
        >
          {liste.map((s) => (
            <div key={s.slug} className="flex-shrink-0 w-[280px] flex" style={{ scrollSnapAlign: "start" }}>
              <StandortKarte s={s} className="w-full" />
            </div>
          ))}
        </div>
        {canLeft && (
          <button
            onClick={() => scrolle(-300)}
            aria-label="Vorherige Standorte"
            className={`${pfeil} left-0 -translate-x-4`}
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
        )}
        {canRight && (
          <button
            onClick={() => scrolle(300)}
            aria-label="Weitere Standorte"
            className={`${pfeil} right-0 translate-x-4`}
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        )}
      </div>

      {/* Mobil */}
      <div className="md:hidden">
        <div className="grid grid-cols-1 gap-5">
          {liste.slice(0, alleMobil ? liste.length : 3).map((s) => (
            <StandortKarte key={s.slug} s={s} />
          ))}
        </div>
        {!alleMobil && liste.length > 3 && (
          <button
            onClick={() => setAlleMobil(true)}
            className="mt-6 mx-auto flex items-center gap-2 text-sm font-semibold text-[#0C2D48] hover:text-[#0C2D48]/80 transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
            Alle {liste.length} Standorte anzeigen
          </button>
        )}
      </div>
    </>
  );
};
