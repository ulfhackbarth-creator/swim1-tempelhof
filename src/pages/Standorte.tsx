import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ShieldCheck, Building2, Thermometer } from "lucide-react";
import GlobalHeader from "@/components/home/GlobalHeader";
import HomeFooter from "@/components/home/HomeFooter";
import { standorte, markenLabel } from "@/data/standorteData";
import { googleGesamt } from "@/data/testimonialData";
import { StandortKarte, WellenflitzerHinweis } from "@/components/standorte/StandortKarten";

const swim1Standorte = standorte.filter((s) => s.marke === "swim1");
const wellenflitzerStandorte = standorte.filter((s) => s.marke === "wellenflitzer");
const namen = standorte.map((s) => s.name).join(", ");

const stats = [
  { value: "32 °C", label: "WASSERTEMPERATUR" },
  { value: "5:1", label: "BETREUUNGSVERHÄLTNIS" },
  { value: "100 %", label: "EIGENE BECKEN" },
  { value: `${googleGesamt.note} ★`, label: `GOOGLE · ${googleGesamt.anzahl} BEWERTUNGEN` },
];

const features = [
  {
    Icon: ShieldCheck,
    title: "Sicherheit zuerst",
    text: "Unsere Trainer sind zertifiziert und pädagogisch geschult. Kleine Gruppen bedeuten echte Aufmerksamkeit für jedes Kind.",
  },
  {
    Icon: Building2,
    title: "Eigene Becken",
    text: "Kein öffentlicher Badebetrieb. Unsere eigenen Becken bieten eine ruhige, geschützte Atmosphäre – damit du dich voll auf das Lernen konzentrieren kannst.",
  },
  {
    Icon: Thermometer,
    title: "32 °C warmes Wasser",
    text: "Angenehm temperiertes Wasser für Babys, Kinder und Erwachsene. Wohlfühlen ist die Grundlage für erfolgreiches Schwimmenlernen.",
  },
];

const Standorte = () => (
  <>
    <Helmet>
      <title>SWIM1 Standorte – Alle Schwimmschulen im Überblick</title>
      <meta
        name="description"
        content={`Alle Standorte auf einen Blick: ${namen}. Kurse direkt online buchen oder für die Neueröffnung eintragen.`}
      />
      <link rel="canonical" href="https://swim1.de/standorte" />
    </Helmet>
    <GlobalHeader />

    {/* Hero */}
    <section className="bg-[#F9FAFB] py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full mb-5">
          Wir wachsen!
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">Finde deinen Standort</h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          {standorte.length} Standorte in deiner Nähe. Buche deinen Kurs direkt online – oder trag dich für unsere
          Neueröffnung im Tempelhofer Hafen ein.
        </p>
      </div>
    </section>

    {/* Location Cards */}
    <section id="standorte-grid" className="bg-[#F9FAFB] pb-10 md:pb-16 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {wellenflitzerStandorte.length > 0 && (
          <div className="mb-14 md:mb-20">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                {markenLabel("wellenflitzer")}: jetzt buchbar
              </h2>
              <WellenflitzerHinweis liste={wellenflitzerStandorte} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {wellenflitzerStandorte.map((s) => (
                <StandortKarte key={s.slug} s={s} />
              ))}
            </div>
          </div>
        )}

        {swim1Standorte.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">SWIM1: bald für dich da</h2>
              <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
                Trag dich unverbindlich in die Warteliste ein und erfahre als Erstes, wann es losgeht.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {swim1Standorte.map((s, i) => (
                <StandortKarte
                  key={s.slug}
                  s={s}
                  className={swim1Standorte.length === 1 && i === 0 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>

    {/* Stats Bar */}
    <section
      className="py-12"
      style={{ background: "linear-gradient(135deg, hsl(203,72%,16%) 0%, hsl(195,60%,25%) 100%)" }}
    >
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={s.label} className="text-center relative">
            <p className="text-3xl md:text-4xl font-bold text-white">{s.value}</p>
            <p className="text-[11px] tracking-widest uppercase text-white/80 mt-1">{s.label}</p>
            {i < stats.length - 1 && (
              <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/20" />
            )}
          </div>
        ))}
      </div>
    </section>

    {/* Why SWIM1 */}
    <section className="bg-[#F9FAFB] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-2">Warum SWIM1?</h2>
        <p className="text-muted-foreground text-center mb-10">Wir sind mehr als eine Schwimmschule.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <f.Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-primary text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="bg-primary py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Noch keinen Standort in deiner Nähe?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Wir wachsen weiter. Buche deinen Kurs an einem unserer Standorte oder trag dich für die Neueröffnung ein und
          sei als Erstes dabei.
        </p>
        <a
          href="#standorte-grid"
          className="inline-block bg-accent text-accent-foreground font-bold py-4 px-10 rounded-full hover:brightness-95 active:scale-[0.97] transition-all"
        >
          Zu den Standorten →
        </a>
      </div>
    </section>

    <HomeFooter />
  </>
);

export default Standorte;
