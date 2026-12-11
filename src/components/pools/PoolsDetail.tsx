import { motion } from "framer-motion";
import { ArrowRight, Check, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import { POOLS_KONTAKT, poolsRollen, type PoolsSeite } from "@/data/poolsData";

const nachOben = () => window.scrollTo({ top: 0 });

const NUMMER =
  "inline-flex h-7 items-center rounded-full bg-[#C6FF00] px-2.5 text-xs font-bold text-[#0C2D48]";
const ZWISCHENTITEL = "text-xl md:text-2xl font-bold tracking-tight text-slate-900";

/**
 * Detailbereich unter den vier Boxen der Übersicht: zeigt, was zur gewählten Zielgruppe gehört.
 * Die Übersicht setzt je Auswahl einen neuen key, dadurch blendet der Bereich beim Wechsel neu ein.
 */
const PoolsDetail = ({ seite: s }: { seite: PoolsSeite }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
    className="overflow-hidden rounded-3xl border-2 border-[#0C2D48] bg-white hyphens-manual"
  >
    {/* ─── KOPF ─── */}
    <div className="bg-[#0C2D48] px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-center lg:gap-10">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#C6FF00]">
          Für {s.zielgruppe} · {s.stichwort}
        </p>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-white">{s.ueberschrift}</h3>
        <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-white/85">{s.einleitung}</p>
      </div>
      <figure className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-white/5 lg:block">
        <img src={s.bild.src} alt={s.bild.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
        <figcaption className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl bg-[#0C2D48]/85 px-3 py-1.5 text-[11px] font-semibold leading-snug text-white backdrop-blur-sm">
          <Waves className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2} />
          {s.bild.unterschrift}
        </figcaption>
      </figure>
    </div>

    <div className="space-y-12 px-5 py-9 sm:px-8 md:space-y-14 md:px-10 md:py-12">
      {/* ─── ECKWERTE ─── */}
      {s.eckwerte && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {s.eckwerte.map((e) => (
            <div key={e.wert} className="rounded-2xl bg-secondary px-6 py-5">
              <p className="mb-1 whitespace-nowrap text-3xl font-bold tracking-tight text-[#0C2D48]">{e.wert}</p>
              <p className="leading-snug text-slate-600">{e.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* ─── ANGEBOT ─── */}
      <div>
        <h4 className={ZWISCHENTITEL}>Was wir anbieten.</h4>
        <p className="mt-1 text-slate-600">{s.angeboteText}</p>
        <div className={`mt-6 grid grid-cols-1 gap-4 lg:gap-5 ${s.angebote.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {s.angebote.map((a, i) => (
            <div key={a.titel} className="flex flex-col rounded-2xl border border-slate-200 p-6">
              <span className={`${NUMMER} mb-4 self-start`}>0{i + 1}</span>
              <h5 className="mb-2 text-lg font-bold text-slate-900">{a.titel}</h5>
              <p className="leading-relaxed text-slate-600">{a.text}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-slate-700">
                {a.punkte.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#19566B]" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
              {a.link && (
                <Link
                  to={a.link.to}
                  onClick={nachOben}
                  className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-[#0C2D48] hover:underline"
                >
                  {a.link.label} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ─── ROLLEN ─── */}
      {s.rollen && (
        <div>
          <h4 className={ZWISCHENTITEL}>Wer macht was.</h4>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            <div className="rounded-2xl bg-secondary/60 p-6">
              <h5 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">{poolsRollen.eigentuemer.titel}</h5>
              <ul className="space-y-2 text-slate-700">
                {poolsRollen.eigentuemer.punkte.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-400" strokeWidth={2} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[#0C2D48] p-6">
              <h5 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#0C2D48]">{poolsRollen.swim1.titel}</h5>
              <ul className="space-y-2 text-slate-700">
                {poolsRollen.swim1.punkte.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#19566B]" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ─── VORTEILE ─── */}
      <div>
        <h4 className={ZWISCHENTITEL}>{s.vorteileTitel}</h4>
        <p className="mt-1 text-slate-600">{s.vorteileText}</p>
        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.vorteile.map((v) => (
            <div key={v.titel} className="border-t-4 border-[#C6FF00] pt-4">
              <h5 className="mb-1 font-bold text-slate-900">{v.titel}</h5>
              <p className="text-[15px] leading-relaxed text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── ABLAUF ─── */}
      <div>
        <h4 className={ZWISCHENTITEL}>So läuft es ab.</h4>
        {/* Nebeneinander erst ab 1024 px: Darunter sind fünf Spalten zu schmal für „Bestandsaufnahme“. */}
        <ol className={`mt-6 grid grid-cols-1 gap-5 ${s.schritte.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {s.schritte.map((schritt, i) => (
            <li key={schritt.titel} className="flex items-start gap-4 lg:flex-col lg:gap-0">
              <div className="flex items-center lg:mb-4 lg:w-full">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#0C2D48] font-bold text-[#C6FF00]">
                  {i + 1}
                </span>
                {i < s.schritte.length - 1 && <span className="ml-4 hidden h-px flex-1 bg-slate-200 lg:block" />}
              </div>
              <div>
                <h5 className="mb-1 font-bold text-slate-900">{schritt.titel}</h5>
                <p className="text-[15px] leading-relaxed text-slate-600">{schritt.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {s.hinweis && <p className="mt-8 max-w-3xl leading-relaxed text-slate-600">{s.hinweis}</p>}
      </div>

      {/* ─── KONTAKT ─── */}
      <div className="flex flex-col gap-5 rounded-2xl bg-[#0C2D48] px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="text-xl font-bold tracking-tight text-white">{s.kontaktTitel}</p>
          <p className="mt-1 text-white/80">{s.kontaktText}</p>
        </div>
        <Link
          to={POOLS_KONTAKT}
          onClick={nachOben}
          className="inline-flex flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C6FF00] px-5 py-3 font-semibold sm:px-6 text-[#0C2D48] transition-colors hover:bg-[#B0E000]"
        >
          Gespräch vereinbaren <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </motion.div>
);

export default PoolsDetail;
