import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GlobalHeader from "@/components/home/GlobalHeader";
import HomeFooter from "@/components/home/HomeFooter";
import SectionDivider from "@/components/SectionDivider";

const scrollTop = () => window.scrollTo({ top: 0 });

const NotFound = () => {
  // Unbekannte Adressen sollen nicht in Suchmaschinen stehen.
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) return;
    const vorher = meta.content;
    meta.content = "noindex, follow";
    return () => {
      meta.content = vorher;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Helmet>
        <title>Seite nicht gefunden | SWIM1 Schwimmschule</title>
      </Helmet>
      <GlobalHeader />

      <main className="flex-1 flex items-center justify-center px-6 py-24 md:py-32">
        <div className="text-center max-w-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#19566B] mb-4">Fehler 404</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Diese Seite gibt es nicht.
          </h1>
          <p className="text-slate-600 text-lg mb-10">
            Vielleicht hat sich die Adresse geändert. Über die Startseite findest du alle Kurse und Standorte.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              onClick={scrollTop}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-base text-[#0C2D48] bg-[#C6FF00] hover:bg-[#B0E000] shadow-lg transition-all active:scale-[0.97]"
              style={{ boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" }}
            >
              Zur Startseite <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/standorte"
              onClick={scrollTop}
              className="inline-flex items-center rounded-full px-6 py-3 font-semibold text-base text-[#0C2D48] border-2 border-[#0C2D48] hover:bg-[#0C2D48] hover:text-white transition-colors"
            >
              Alle Standorte
            </Link>
          </div>
        </div>
      </main>

      <SectionDivider fromColor="#ffffff" />
      <HomeFooter />
    </div>
  );
};

export default NotFound;
