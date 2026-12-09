import { useEffect, useState } from "react";
import { Star, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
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

  const [api, setApi] = useState<CarouselApi>();
  const [aktiv, setAktiv] = useState(0);
  const [schritte, setSchritte] = useState(googleBewertungen.length);

  useEffect(() => {
    if (!api) return;
    const abgleich = () => {
      setSchritte(api.scrollSnapList().length);
      setAktiv(api.selectedScrollSnap());
    };
    abgleich();
    api.on("select", abgleich);
    api.on("reInit", abgleich);
    return () => {
      api.off("select", abgleich);
      api.off("reInit", abgleich);
    };
  }, [api]);

  const pfeil =
    "w-11 h-11 rounded-full border border-white/20 bg-white/[0.07] text-white flex items-center justify-center transition-colors active:bg-[#C6FF00] active:text-[#0C2D48] active:border-[#C6FF00] [@media(hover:hover)]:hover:bg-[#C6FF00] [@media(hover:hover)]:hover:text-[#0C2D48] [@media(hover:hover)]:hover:border-[#C6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF00]";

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

        <Carousel setApi={setApi} opts={{ align: "start", loop: true }} aria-label="Google-Bewertungen">
          <CarouselContent className="-ml-4 md:-ml-6">
            {googleBewertungen.map((b, i) => (
              <CarouselItem key={b.name} className="pl-4 md:pl-6 basis-[86%] sm:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  text={b.text}
                  name={b.name}
                  location="Google-Bewertung"
                  stars={b.sterne}
                  index={i}
                  variant="dark"
                  sofort
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex items-center justify-center gap-5 mt-8">
          <button type="button" onClick={() => api?.scrollPrev()} className={pfeil} aria-label="Vorherige Bewertung">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: schritte }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Bewertung ${i + 1} von ${schritte}`}
                aria-current={i === aktiv ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  i === aktiv ? "w-6 bg-[#C6FF00]" : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button type="button" onClick={() => api?.scrollNext()} className={pfeil} aria-label="Nächste Bewertung">
            <ChevronRight className="w-5 h-5" />
          </button>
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
