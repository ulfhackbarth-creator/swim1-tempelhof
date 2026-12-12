import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Kinderschwimmen from "./pages/kurse/Kinderschwimmen";
import Wassergewoehnung from "./pages/kurse/Wassergewoehnung";
import Erwachsene from "./pages/kurse/Erwachsene";
import Aquafitness from "./pages/kurse/Aquafitness";
import AquaReha from "./pages/kurse/AquaReha";
import BerlinTempelhof from "./pages/standorte/BerlinTempelhof";
import KoelnVingst from "./pages/standorte/KoelnVingst";
import Schwerin from "./pages/standorte/Schwerin";
import Wildau from "./pages/standorte/Wildau";
import Bremen from "./pages/standorte/Bremen";
import Erlangen from "./pages/standorte/Erlangen";
import WellenflitzerStandort from "./pages/standorte/WellenflitzerStandort";
import { alleStandorte } from "./data/standorteData";
import Standorte from "./pages/Standorte";
import Impressum from "./pages/legal/Impressum";
import Datenschutz from "./pages/legal/Datenschutz";
import AGB from "./pages/legal/AGB";
import UeberUns from "./pages/UeberUns";
import FAQ from "./pages/FAQ";
import Kontakt from "./pages/Kontakt";
import Baedertechnik from "./pages/Baedertechnik";
import PoolsUebersicht from "./pages/pools/PoolsUebersicht";
import { POOLS_START, POOLS_TECHNIK } from "./data/poolsData";
import Nachfolge from "./pages/Nachfolge";
import { NACHFOLGE_START } from "./data/nachfolgeData";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {/* Standard-Beschreibung und Link-Vorschau für Seiten ohne eigene. Gleiche Texte wie in index.html; Seiten mit eigenen Angaben überschreiben sie. */}
      <Helmet>
        <meta
          name="description"
          content="Premium Schwimmschule in Berlin. Vom Seepferdchen bis zur perfekten Kraultechnik. Kleine Gruppen, warmes Wasser."
        />
        <meta property="og:title" content="SWIM1 Schwimmschule | Schwimmkurse für Kinder & Erwachsene" />
        <meta
          property="og:description"
          content="Premium Schwimmschule in Berlin. Vom Seepferdchen bis zur perfekten Kraultechnik."
        />
        <meta property="og:image" content="https://swim1.de/videos/kinderschwimmen_desktop_poster.jpg" />
        <meta name="twitter:title" content="SWIM1 Schwimmschule | Schwimmkurse für Kinder & Erwachsene" />
        <meta
          name="twitter:description"
          content="Premium Schwimmschule in Berlin. Vom Seepferdchen bis zur perfekten Kraultechnik."
        />
        <meta name="twitter:image" content="https://swim1.de/videos/kinderschwimmen_desktop_poster.jpg" />
      </Helmet>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/kurse/kinderschwimmen" element={<Kinderschwimmen />} />
          <Route path="/kurse/wassergewoehnung" element={<Wassergewoehnung />} />
          <Route path="/kurse/erwachsene" element={<Erwachsene />} />
          <Route path="/kurse/aquafitness" element={<Aquafitness />} />
          <Route path="/kurse/reha" element={<AquaReha />} />
          <Route path="/standorte/berlin-tempelhof" element={<BerlinTempelhof />} />
          <Route path="/standorte/koeln-vingst" element={<KoelnVingst />} />
          <Route path="/standorte/schwerin" element={<Schwerin />} />
          <Route path="/standorte/wildau" element={<Wildau />} />
          <Route path="/standorte/bremen" element={<Bremen />} />
          <Route path="/standorte/erlangen" element={<Erlangen />} />
          {/* Standorte mit Direktbuchung (WellenFlitzer) – Liste in src/data/standorteData.ts */}
          {alleStandorte
            .filter((s) => s.modus === "buchung")
            .map((s) => (
              <Route key={s.slug} path={s.route} element={<WellenflitzerStandort slug={s.slug} />} />
            ))}
          <Route path="/standorte" element={<Standorte />} />
          {/* Legacy routes → permanent redirects */}
          <Route path="/schwerin" element={<Navigate to="/standorte/schwerin" replace />} />
          <Route path="/wildau" element={<Navigate to="/standorte/wildau" replace />} />
          <Route path="/bremen" element={<Navigate to="/standorte/bremen" replace />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/ueber-uns" element={<UeberUns />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/agb" element={<AGB />} />
          <Route path="/kontakt" element={<Kontakt />} />
          {/* Bereich „Für Bäder und Immobilien“: Übersicht mit den vier Zielgruppen (Anker, z. B. /pools#fonds) und Technik – Texte in src/data/poolsData.ts */}
          <Route path={POOLS_START} element={<PoolsUebersicht />} />
          <Route path={POOLS_TECHNIK} element={<Baedertechnik />} />
          {/* Landingpage für Inhaber von Schwimmschulen, die eine Nachfolge suchen – Texte in src/data/nachfolgeData.ts */}
          <Route path={NACHFOLGE_START} element={<Nachfolge />} />
          {/* Frühere Adresse der Technikseite */}
          <Route path="/baedertechnik" element={<Navigate to={POOLS_TECHNIK} replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
