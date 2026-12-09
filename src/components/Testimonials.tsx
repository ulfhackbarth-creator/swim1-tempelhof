import { Star, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import TestimonialCard from "@/components/TestimonialCard";
import { GOOGLE_STAND, googleBewertungen, googleGesamt, googleNoten } from "@/data/testimonialData";
import { markenLabel, standortVonSlug } from "@/data/standorteData";

/** Sterne-Reihe mit anteilig gefülltem letzten Stern, z. B. 4,6 von 5. */
const Sterne = ({ note }: { note: string }) => {
  const wert = Math.max(0, Math.min(5, parseFloat(note.replace(",", "."))));
  const reihe = (farbe: string) => (
    <div className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`w-6 h-6 shrink-0 fill-current ${farbe}`} />
      ))}
    </div>
  );
  return (
    <div className="relative inline-block" role="img" aria-label={`${note} von 5 Sternen`}>
      {reihe("text-white/20")}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${(wert / 5) * 100}%` }}>
        {reihe("text-[#F59E0B]")}
      </div>
    </div>
  );
};

/**
 * Bewertungsblock mit echten Google-Bewertungen.
 *
 * Mit `standortSlug` zeigt er Note, Anzahl und Google-Link dieses Standorts,
 * ohne Angabe den Schnitt aller Standorte. Die Daten stehen in `src/data/testimonialData.ts`.
 */
const GoogleBewertungen = ({ standortSlug }: { standortSlug?: string }) => {
  const standort = standortSlug ? standortVonSlug(standortSlug) : undefined;
  const eigene = standortSlug ? googleNoten[standortSlug] : undefined;
  const marke = markenLabel("wellenflitzer");
  const note = eigene?.note ?? googleGesamt.note;
  const anzahl = eigene?.anzahl ?? googleGesamt.anzahl;
  const wo = eigene && standort ? `${marke} ${standort.name}` : `die ${marke}-Standorte in Berlin`;

  return (
    <section className="pb-16 pt-4 md:pb-32 md:pt-8 bg-[#0C2D48]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-8">
            {eigene ? "Das sagen Eltern & Schwimmer bei Google" : "So bewerten Eltern & Schwimmer unsere Standorte"}
          </h2>

          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 rounded-[2rem] bg-white/[0.07] border border-white/10 px-6 py-5 md:px-8">
            <span className="text-5xl font-bold tracking-tight text-white leading-none">{note}</span>
            <div className="flex flex-col items-center sm:items-start gap-1.5">
              <Sterne note={note} />
              <p className="text-white/80 text-sm font-medium text-center sm:text-left">
                {anzahl} Google-Bewertungen für {wo}
              </p>
              <p className="text-white/50 text-xs">Stand {GOOGLE_STAND}</p>
            </div>
          </div>

          {eigene && (
            <div className="mt-5">
              <a
                href={eigene.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline underline-offset-4 decoration-2 decoration-[#C6FF00] hover:decoration-white transition-colors"
              >
                Alle Bewertungen bei Google lesen <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {googleBewertungen.map((b, i) => (
            <TestimonialCard
              key={b.name}
              text={b.text}
              name={b.name}
              location="Google-Bewertung"
              stars={b.sterne}
              index={i}
              variant="dark"
            />
          ))}
        </div>

        <p className="text-center text-white/50 text-xs mt-8 max-w-2xl mx-auto leading-relaxed">
          Ausgewählte Google-Bewertungen zu {marke} Berlin, über alle Standorte hinweg. „…“ kennzeichnet eine gekürzte
          Bewertung.
        </p>
      </div>
    </section>
  );
};

export default GoogleBewertungen;
