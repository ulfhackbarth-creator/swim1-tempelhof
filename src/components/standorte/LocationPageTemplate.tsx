import { useRef, useMemo, useState, useCallback, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  MapPin,
  Car,
  Train,
  Clock,
  ArrowDown,
  ChevronRight,
  Star,
  Users,
  Baby,
  Fish,
  LifeBuoy,
  Dumbbell,
  HeartPulse,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import GoogleBewertungen from "@/components/Testimonials";
import { googleGesamt } from "@/data/testimonialData";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import GlobalHeader from "@/components/home/GlobalHeader";
import HomeFooter from "@/components/home/HomeFooter";
import HeroVideoBackground from "@/components/HeroVideoBackground";
import heroImage from "@/assets/hero-pool.jpg";
import { HeroWave } from "@/components/HeroWave";
import SectionDivider from "@/components/SectionDivider";
import GoogleMapConsent from "@/components/GoogleMapConsent";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import {
  standortVonSlug,
  bietetKurs,
  nurBuchbareKurse,
  buchungsLink,
  standortBuchungsLink,
  meldeBuchungsKlick,
  markenLabel,
} from "@/data/standorteData";
import type { KursKey } from "@/data/standorteData";

/* ─── SHARED DATA ─── */

const courses = [
  {
    id: "wassergewoehnung",
    icon: Baby,
    title: "Baby und Kleinkinder",
    description: "Babyschwimmen & Eltern-Kind-Kurse. Wasser gemeinsam erleben, Bindung stärken.",
    subCourses: [
      {
        name: "Babyschwimmen",
        key: "babyschwimmen",
        interest: "baby",
        desc: "Ab 3 Monaten – spielerisch das Wasser entdecken.",
        descBuchung: "Ab 1,5 Monaten – mit einem Elternteil im Wasser.",
      },
      {
        name: "Eltern-Kind-Kurse",
        key: "eltern-kind-kurse",
        interest: "baby",
        desc: "Ab 1 Jahr – gemeinsam mit Mama oder Papa.",
        descBuchung: "1,5 bis 4 Jahre – gemeinsam mit Mama oder Papa.",
      },
    ],
    courseKeys: ["babyschwimmen", "eltern-kind", "wassergewoehnung", "wassergewöhnung"],
  },
  {
    id: "kinderschwimmen",
    icon: Fish,
    title: "Kinderschwimmen",
    description: "Schwimmen von Grund auf lernen. Kleine Gruppen, klarer Weg, echte Sicherheit im Wasser.",
    subCourses: [
      {
        name: "Seepferdchen",
        key: "seepferdchen",
        interest: "seepferdchen",
        desc: "Ab 3,5 Jahren – der erste Schritt zum sicheren Schwimmer.",
      },
      {
        name: "Seepferdchen privat",
        key: "seepferdchen-privat",
        interest: "seepferdchen",
        desc: "Ab 3,5 Jahren – höchstens 3 Kinder je Trainer.",
      },
      { name: "Bronze", key: "bronze", interest: "fortgeschrittene", desc: "Aufbaukurs nach dem Seepferdchen." },
      {
        name: "Silber",
        key: "silber",
        interest: "fortgeschrittene",
        desc: "Für sichere Schwimmer – Ausdauer & Technik.",
      },
      { name: "Gold", key: "gold", interest: "fortgeschrittene", desc: "Das höchste Jugendschwimmabzeichen." },
      {
        name: "Jugendkurs",
        key: "jugendkurs",
        interest: "fortgeschrittene",
        desc: "12 bis 15 Jahre – für Anfänger und Fortgeschrittene.",
      },
      {
        name: "Ferienintensivkurse",
        key: "ferienintensivkurse",
        interest: "seepferdchen",
        desc: "Tägliche Einheiten in den Schulferien.",
      },
    ],
    courseKeys: [
      "seepferdchen",
      "seepferdchen-privat",
      "bronze",
      "silber",
      "gold",
      "jugendkurs",
      "ferienintensivkurse",
      "kinderschwimmen",
    ],
  },
  {
    id: "erwachsene",
    icon: LifeBuoy,
    title: "Erwachsenenschwimmen",
    description: "Anfängerschwimmen & Technik. Sicherer Rahmen, erfahrene Trainer, dein Tempo.",
    subCourses: [
      {
        name: "Anfängerschwimmen",
        key: "anfaengerschwimmen",
        interest: "erwachsene",
        desc: "Schwimmen lernen – behutsam und ohne Zuschauer.",
      },
      { name: "Technik", key: "technik", interest: "erwachsene", desc: "Kraulen lernen und Technik verbessern." },
      {
        name: "Woman Only",
        key: "woman-only",
        interest: "erwachsene",
        desc: "Nur für Frauen ab 16 Jahren – Anfängerinnen und Fortgeschrittene.",
      },
      {
        name: "Intensivkurs Erwachsene",
        key: "intensivkurs-erwachsene",
        interest: "erwachsene",
        desc: "Ab 14 Jahren – fünf Einheiten in einer Woche.",
      },
    ],
    courseKeys: [
      "anfängerschwimmen",
      "anfaengerschwimmen",
      "technik",
      "woman-only",
      "intensivkurs-erwachsene",
      "erwachsene",
      "erwachsenenschwimmen",
    ],
  },
  {
    id: "aquafitness",
    icon: Dumbbell,
    title: "Aquafitness",
    description: "Bewegung im Wasser – gelenkschonend, in Gemeinschaft, mit Spaß.",
    subCourses: [],
    courseKeys: ["aquafitness"],
    interest: "aquafitness",
  },
  {
    id: "aquareha",
    icon: HeartPulse,
    title: "Aqua Reha",
    description: "Zurück zu alter Stärke. Auf Rezept, von Krankenkassen anerkannt.",
    subCourses: [],
    courseKeys: ["aquareha", "aqua-reha", "reha"],
    interest: "aquareha",
  },
];

const formSchema = z.object({
  name: z.string().trim().min(2, "Bitte gib deinen Namen ein").max(100),
  email: z.string().trim().email("Bitte gib eine gültige E-Mail ein").max(255),
  plz: z.string().trim().min(3, "Bitte gib deine PLZ ein").max(50),
  interests: z.array(z.string()).min(1, "Bitte wähle mindestens ein Interesse"),
});

const interestOptions = [
  { id: "baby", label: "Wassergewöhnung / Babyschwimmen" },
  { id: "seepferdchen", label: "Seepferdchen (ab 3,5 Jahren)" },
  { id: "fortgeschrittene", label: "Fortgeschrittene (Bronze / Silber / Gold)" },
  { id: "erwachsene", label: "Erwachsenenkurse" },
  { id: "aquafitness", label: "Aquafitness" },
  { id: "aquareha", label: "Aqua Reha" },
];

const trustStats = [
  { value: "32 °C", label: "Wassertemperatur" },
  { value: "5:1", label: "Betreuungsverhältnis" },
  { value: "100 %", label: "Eigene Becken" },
  { value: `${googleGesamt.note} ★`, label: `${markenLabel("wellenflitzer")} bei Google` },
];

/* ─── TYPES ─── */

export interface LocationConfig {
  slug: string;
  heroHeadline: string;
  heroVideos?: string[];
  heroPoster?: string;
  heroBadge?: string;
  heroSubline?: string;
  locationInfo: { icon: LucideIcon; title: string; text: string }[];
  /** Nicht mehr angezeigt: Die Seite zeigt nur noch echte Google-Bewertungen (src/data/testimonialData.ts). */
  testimonials?: { name: string; location: string; text: string; course: string; stars: number }[];
  /** Preisübersicht unter der Kursliste (nur Standorte mit Direktbuchung). */
  preise?: { stand: string; zeilen: { label: string; preis: string }[]; hinweise: string[] };
  faqs: { q: string; a: string }[];
  waitlistCount: string;
  /** Eigene Kennzahlen für die blaue Leiste; ohne Angabe gelten die Standardwerte. */
  trustStats?: { value: string; label: string }[];
  /** Kurzer Hinweis in der mobilen Leiste am unteren Rand, z. B. "Eröffnung 2027". */
  stickyLabel?: string;
  mapIframeSrc?: string;
  metaTitle: string;
  metaDescription: string;
  displayName: string;
  geoText: string;
  courseHeading?: string;
  courseSubline?: string;
  courseAppendText?: string;
  waitlistHeading?: string;
  waitlistIntro?: string;
  plzExample?: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
  };
}

/* ─── COMPONENT ─── */

const LocationPageTemplate = ({ config }: { config: LocationConfig }) => {
  const formRef = useRef<HTMLDivElement>(null);
  const accordionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const courseCardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [searchParams] = useSearchParams();
  const courseParam = searchParams.get("course") || "";
  const { toast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Standort-Stammdaten: steuern Direktbuchung, sichtbare Kurse und Suchmaschinen-Freigabe
  const standort = standortVonSlug(config.slug);
  const istBuchung = standort?.modus === "buchung";
  const marke = markenLabel(standort?.marke ?? "swim1");
  const alleKurseLink = standort ? standortBuchungsLink(standort) : null;

  const sichtbareKurse = useMemo(() => {
    // Ohne Stammdaten und an Wartelisten-Standorten: Grundprogramm ohne die nur buchbaren Kurse.
    if (!standort || !istBuchung) {
      return courses.map((c) => ({
        ...c,
        subCourses: c.subCourses.filter((sub) => !nurBuchbareKurse.includes(sub.key as KursKey)),
      }));
    }
    return courses
      .map((c) => ({
        ...c,
        ohneUnterkurse: c.subCourses.length === 0,
        subCourses: c.subCourses
          .filter((sub) => bietetKurs(standort, sub.key as KursKey))
          .map((sub) => ({ ...sub, desc: ("descBuchung" in sub && sub.descBuchung) || sub.desc })),
      }))
      .filter((c) => (c.ohneUnterkurse ? bietetKurs(standort, c.id as KursKey) : c.subCourses.length > 0));
  }, [standort, istBuchung]);

  // Ausgeblendete Standorte bleiben per Direktlink erreichbar, sollen aber nicht in Suchmaschinen stehen.
  const gesperrtFuerSuche = !!standort && !standort.aktiv;
  useEffect(() => {
    if (!gesperrtFuerSuche) return;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) return;
    const vorher = meta.content;
    meta.content = "noindex, follow";
    return () => {
      meta.content = vorher;
    };
  }, [gesperrtFuerSuche]);

  const scrollToKurse = useCallback(() => {
    document.getElementById("kurse")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /** Aktion je Kurszeile: Direktbuchung im Buchungsportal oder Sprung zur Warteliste. */
  const kursAktion = (kursKey: string, interest: string) => {
    const link = standort && istBuchung ? buchungsLink(standort, kursKey as KursKey) : null;
    const klassen =
      "shrink-0 ml-3 md:ml-4 inline-flex items-center gap-1.5 rounded-full px-4 md:px-5 py-2.5 text-sm font-bold transition-colors text-[#0C2D48] bg-[#C6FF00] hover:bg-[#B0E000] whitespace-nowrap";
    if (link && standort) {
      return (
        <a
          href={link}
          onClick={(e) => {
            e.stopPropagation();
            meldeBuchungsKlick(standort, kursKey as KursKey, "standortseite");
          }}
          className={klassen}
        >
          Jetzt buchen <ChevronRight className="w-3.5 h-3.5" />
        </a>
      );
    }
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          scrollToForm(interest);
        }}
        className={klassen}
      >
        Warteliste <ChevronRight className="w-3.5 h-3.5" />
      </button>
    );
  };

  const initialInterest = useMemo(() => {
    if (!courseParam) return "";
    const normalized = decodeURIComponent(courseParam).toLowerCase();
    for (const c of courses) {
      const sub = c.subCourses.find((s) => normalized.includes(s.key));
      if (sub) return sub.interest;
      if (c.courseKeys.some((k) => normalized.includes(k))) {
        return (c as any).interest || (c.subCourses[0]?.interest ?? "");
      }
    }
    return "";
  }, [courseParam]);

  const initialAccordion = useMemo(() => {
    if (!courseParam) return "";
    const normalized = decodeURIComponent(courseParam).toLowerCase();
    for (const c of courses) {
      if (c.subCourses.find((s) => normalized.includes(s.key))) return c.id;
      if (c.courseKeys.some((k) => normalized.includes(k))) return c.id;
    }
    return "";
  }, [courseParam]);

  const initialSelectedCourse = useMemo(() => {
    if (!courseParam) return null;
    const normalized = decodeURIComponent(courseParam).toLowerCase();
    for (const c of courses) {
      const sub = c.subCourses.find((s) => normalized.includes(s.key));
      if (sub) return sub.key;
      // For courses without subCourses (e.g. Aquafitness, Aqua Reha)
      if (c.subCourses.length === 0 && c.courseKeys.some((k) => normalized.includes(k))) return c.id;
    }
    return null;
  }, [courseParam]);

  const [activeAccordion, setActiveAccordion] = useState(
    initialAccordion || (istBuchung ? (sichtbareKurse[0]?.id ?? "") : ""),
  );

  // Scroll to the selected accordion category when it changes (user interaction only)
  const isInitialMount = useRef(true);
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (!activeAccordion) return;
    const el = accordionRefs.current[activeAccordion];
    if (el) {
      window.dispatchEvent(new CustomEvent("suppress-header", { detail: { duration: 800 } }));
      setTimeout(() => {
        const top = el.getBoundingClientRect().top + window.scrollY - 12;
        window.scrollTo({ top, behavior: "smooth" });
      }, 300);
    }
  }, [activeAccordion]);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(initialSelectedCourse);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    plz: "",
    interests: initialInterest ? [initialInterest] : ([] as string[]),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const scrollToForm = useCallback((preSelectInterest?: string) => {
    if (preSelectInterest) {
      setFormData((prev) => ({
        ...prev,
        interests: prev.interests.includes(preSelectInterest) ? prev.interests : [...prev.interests, preSelectInterest],
      }));
    }
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, []);

  const handleInterestChange = (id: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, id] : prev.interests.filter((i) => i !== id),
    }));
    setErrors((prev) => ({ ...prev, interests: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = formSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-waitlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          plz: result.data.plz,
          interests: result.data.interests,
          city: config.slug,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.code === "DUPLICATE_EMAIL") {
          setErrors({ email: "Diese E-Mail ist an diesem Standort bereits eingetragen." });
          setIsLoading(false);
          return;
        }
        throw new Error(data.error || "Unbekannter Fehler");
      }
      setIsSubmitted(true);
      toast({ title: "Erfolgreich eingetragen!", description: "Du erhältst alle Neuigkeiten zuerst." });
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    } catch {
      toast({ title: "Fehler", description: "Bitte versuche es später erneut.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const canonicalUrl = `https://swim1.de/standorte/${config.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    name: `${marke} Schwimmschule ${config.displayName}`,
    image: "https://swim1.de/logo.png",
    url: canonicalUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address.streetAddress,
      addressLocality: config.address.addressLocality,
      postalCode: config.address.postalCode,
      addressCountry: "DE",
    },
    priceRange: "$$",
  };

  const hasVideo = config.heroVideos && config.heroVideos.length > 0;

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{config.metaTitle}</title>
        <meta name="description" content={config.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Startseite", item: "https://swim1.de/" },
              { "@type": "ListItem", position: 2, name: config.displayName, item: canonicalUrl },
            ],
          })}
        </script>
      </Helmet>
      <GlobalHeader />

      {/* Breadcrumb strip */}
      <nav aria-label="breadcrumb" className="sr-only">
        <ol className="flex items-center gap-1.5 text-xs text-gray-400 max-w-6xl mx-auto">
          <li>
            <Link to="/" className="hover:text-gray-600 transition-colors">
              Startseite
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">
            <span className="text-gray-500 font-medium">{config.displayName}</span>
          </li>
        </ol>
      </nav>

      {/* ═══════════ 1. HERO ═══════════ */}
      <section id="hero" className="relative min-h-[85vh] md:min-h-[90vh]">
        <div className="absolute inset-0 overflow-hidden">
          {hasVideo ? (
            <HeroVideoBackground videos={config.heroVideos!} poster={config.heroPoster} />
          ) : (
            <img src={heroImage} alt={config.heroHeadline} className="absolute inset-0 w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-[#0C2D48]/45" />
        </div>

        <div
          className="relative z-10 flex flex-col items-center justify-center text-center px-4 md:px-6 min-h-[85vh] md:min-h-[90vh] pt-32 md:pt-[120px] pb-8 md:pb-0"
          style={{ paddingBottom: "120px" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            {config.heroBadge && (
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold bg-[#C6FF00] text-[#0C2D48] rounded-full">
                {config.heroBadge}
              </span>
            )}
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white tracking-tight leading-tight md:leading-[1.1] mb-4 md:mb-6">
              {config.heroHeadline}
            </h1>
            <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto">
              {config.heroSubline || "Kleine Gruppen · Zertifizierte Trainer · 32 °C warmes Wasser"}
            </p>
          </motion.div>

          <button
            onClick={() => (istBuchung ? scrollToKurse() : scrollToForm())}
            className="mt-8 md:mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-base text-[#0C2D48] transition-all shadow-lg bg-[#C6FF00] hover:bg-[#B0E000] hover:scale-105 active:scale-[0.97]"
            style={{ boxShadow: "0 8px 24px -4px rgba(198,255,0,0.3)" }}
          >
            {istBuchung ? "Kurse ansehen & buchen" : "Jetzt eintragen für mehr Infos"} <ArrowDown className="w-4 h-4" />
          </button>
        </div>
        <HeroWave fillColor="#ffffff" />
      </section>

      {/* ═══════════ 2. STANDORT & AUSSTATTUNG ═══════════ */}
      <section className="py-16 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-12 md:mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Standort & Ausstattung
            </h2>
            <p className="text-slate-500">Alles, was du brauchst – an einem Ort.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
            {config.locationInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                className="flex items-start gap-5"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
            className="mt-10 md:mt-14"
          >
            {config.mapIframeSrc ? (
              <GoogleMapConsent iframeSrc={config.mapIframeSrc} />
            ) : (
              <div className="w-full h-[200px] md:h-[250px] rounded-2xl bg-slate-100 flex items-center justify-center">
                <p className="text-slate-400 text-sm font-medium">Kartenansicht folgt in Kürze</p>
              </div>
            )}
          </motion.div>

          {/* Geo-Targeting Text */}
          <p className="text-sm text-slate-400 leading-relaxed mt-10 md:mt-14 text-center max-w-2xl mx-auto">
            {config.geoText}
          </p>
        </div>
      </section>

      {/* ═══════════ TRUST STATS BAR ═══════════ */}
      <section className="bg-[#0C2D48] py-12 md:py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
          {(config.trustStats ?? trustStats).map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="text-center"
            >
              <span className="block text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">{s.value}</span>
              <span className="block text-xs font-semibold text-white/50 uppercase tracking-wider">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <SectionDivider fromColor="#0C2D48" toColor="#f2f6f8" />

      {/* ═══════════ 3. KURSANGEBOT AKKORDEON ═══════════ */}
      <section id="kurse" className="pt-8 pb-16 md:pt-12 md:pb-32 bg-secondary/50 px-4 md:px-6 scroll-mt-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              {config.courseHeading || "Unser Kursangebot"}
            </h2>
            <p className="text-slate-500">
              {config.courseSubline ||
                "Wähle eine Kategorie und sichere dir deinen Platz. Keine versteckten Kosten – transparente Preise."}
            </p>
          </motion.div>

          <Accordion
            type="single"
            collapsible
            value={activeAccordion}
            onValueChange={setActiveAccordion}
            className="space-y-3"
          >
            {sichtbareKurse.map((course) => (
              <AccordionItem
                key={course.id}
                value={course.id}
                ref={(el: HTMLDivElement | null) => {
                  accordionRefs.current[course.id] = el;
                }}
                className={`bg-white rounded-[2rem] border-2 shadow-xl shadow-slate-200/40 px-6 md:px-8 transition-all hover:shadow-2xl ${
                  activeAccordion === course.id ? "border-[#0C2D48]" : "border-slate-100 hover:border-slate-200"
                }`}
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <span className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center shrink-0">
                      <course.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <span>
                      <span className="text-lg font-bold text-slate-900 block">{course.title}</span>
                      <span className="text-sm text-slate-500">{course.description}</span>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  {course.subCourses.length > 0 ? (
                    <div className="space-y-3">
                      {course.subCourses.map((sub) => {
                        const isActive = selectedCourse === sub.key;
                        return (
                          <div
                            key={sub.key}
                            ref={(el) => {
                              courseCardRefs.current[sub.key] = el;
                            }}
                            onClick={() => {
                              const wasActive = selectedCourse === sub.key;
                              setSelectedCourse(wasActive ? null : sub.key);
                              if (!wasActive) {
                                setTimeout(() => {
                                  const card = courseCardRefs.current[sub.key];
                                  if (card) {
                                    window.dispatchEvent(
                                      new CustomEvent("suppress-header", { detail: { duration: 800 } }),
                                    );
                                    const y = card.getBoundingClientRect().top + window.scrollY - 12;
                                    window.scrollTo({ top: y, behavior: "smooth" });
                                  }
                                }, 350);
                              }
                            }}
                            className={`flex items-center justify-between rounded-2xl p-4 md:p-5 cursor-pointer transition-all duration-200 ${
                              isActive
                                ? "bg-[#0C2D48] border-2 border-[#0C2D48] ring-2 ring-[#0C2D48]/20"
                                : "bg-secondary/60 border-2 border-transparent hover:border-slate-200"
                            }`}
                          >
                            <div className="min-w-0 flex-1 flex items-center gap-3">
                              {isActive && <CheckCircle2 className="w-5 h-5 text-white shrink-0" />}
                              <div>
                                <p className={`font-bold ${isActive ? "text-white" : "text-slate-900"}`}>{sub.name}</p>
                                <p className={`text-sm ${isActive ? "text-white/70" : "text-slate-500"}`}>{sub.desc}</p>
                              </div>
                            </div>
                            {kursAktion(sub.key, sub.interest)}
                          </div>
                        );
                      })}
                      {config.courseAppendText && (
                        <p className="text-sm text-slate-500 italic pt-2">{config.courseAppendText}</p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {(() => {
                        const isActive = selectedCourse === course.id;
                        return (
                          <div
                            ref={(el) => {
                              courseCardRefs.current[course.id] = el;
                            }}
                            onClick={() => {
                              const wasActive = selectedCourse === course.id;
                              setSelectedCourse(wasActive ? null : course.id);
                              if (!wasActive) {
                                setTimeout(() => {
                                  const card = courseCardRefs.current[course.id];
                                  if (card) {
                                    window.dispatchEvent(
                                      new CustomEvent("suppress-header", { detail: { duration: 800 } }),
                                    );
                                    const y = card.getBoundingClientRect().top + window.scrollY - 12;
                                    window.scrollTo({ top: y, behavior: "smooth" });
                                  }
                                }, 350);
                              }
                            }}
                            className={`flex items-center justify-between rounded-2xl p-4 md:p-5 cursor-pointer transition-all duration-200 ${
                              isActive
                                ? "bg-[#0C2D48] border-2 border-[#0C2D48] ring-2 ring-[#0C2D48]/20"
                                : "bg-secondary/60 border-2 border-transparent hover:border-slate-200"
                            }`}
                          >
                            <div className="min-w-0 flex-1 flex items-center gap-3">
                              {isActive && <CheckCircle2 className="w-5 h-5 text-white shrink-0" />}
                              <div>
                                <p className={`font-bold ${isActive ? "text-white" : "text-slate-900"}`}>
                                  {course.title}
                                </p>
                                <p className={`text-sm ${isActive ? "text-white/70" : "text-slate-500"}`}>
                                  {course.description}
                                </p>
                              </div>
                            </div>
                            {kursAktion(course.id, (course as any).interest)}
                          </div>
                        );
                      })()}
                      {config.courseAppendText && (
                        <p className="text-sm text-slate-500 italic pt-2">{config.courseAppendText}</p>
                      )}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {istBuchung && standort && alleKurseLink && (
            <div className="text-center mt-10">
              <a
                href={alleKurseLink}
                onClick={() => meldeBuchungsKlick(standort, "alle-kurse", "standortseite")}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0C2D48] underline underline-offset-4 decoration-2 decoration-[#C6FF00] hover:decoration-[#0C2D48] transition-colors"
              >
                Alle Kurse an diesem Standort <ChevronRight className="w-4 h-4" />
              </a>
              <p className="text-sm text-slate-500 mt-3">
                Die Buchung läuft über das Buchungsportal von {marke}. Dort siehst du freie Termine und Preise.
              </p>
            </div>
          )}

          {istBuchung && config.preise && (
            <div className="mt-10 bg-white rounded-[2rem] border-2 border-slate-200 shadow-xl shadow-slate-200/40 p-6 md:p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Preise</h3>
              <p className="text-sm text-slate-500 mb-5">Stand {config.preise.stand}</p>
              <dl className="divide-y divide-slate-100">
                {config.preise.zeilen.map((z) => (
                  <div key={z.label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-700">{z.label}</dt>
                    <dd className="font-bold text-slate-900 whitespace-nowrap">{z.preis}</dd>
                  </div>
                ))}
              </dl>
              {config.preise.hinweise.map((h) => (
                <p key={h} className="text-sm text-slate-500 mt-3 leading-relaxed">
                  {h}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Wave Divider → Testimonials */}
      <div
        className="w-full bg-[#0C2D48]"
        style={{ transform: "translateY(-2px)", marginBottom: "-2px", willChange: "transform" }}
      >
        <svg
          width="100%"
          height="40"
          viewBox="0 -4 1440 44"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block"
          style={{ display: "block" }}
        >
          <path d="M0,20 C240,0 360,40 720,20 C1080,0 1200,40 1440,20 L1440,-4 L0,-4 Z" fill="#f2f6f8" />
          <path d="M0,20 C240,0 360,40 720,20 C1080,0 1200,40 1440,20" fill="none" stroke="#0C2D48" strokeWidth="2" />
        </svg>
      </div>

      {/* ═══════════ 4. TESTIMONIALS ═══════════ */}
      <GoogleBewertungen standortSlug={standort?.marke === "wellenflitzer" ? config.slug : undefined} />

      {/* ═══════════ 5. WARTELISTEN-FORMULAR ═══════════ */}
      {!istBuchung && (
        <section ref={formRef} id="warteliste" className="py-16 md:py-32 bg-secondary/50 px-4 scroll-mt-24">
          <div className="max-w-lg mx-auto">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Danke für dein Interesse!</h3>
                <p className="text-slate-600">
                  Du bist jetzt auf der Warteliste. Wir melden uns mit Startinfo und Kursplätzen zuerst bei dir.
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
                    {config.waitlistHeading || "Sichere dir jetzt deinen Platz!"}
                  </h2>
                  <p className="text-slate-500">
                    {config.waitlistIntro ||
                      `Bereits über ${config.waitlistCount} Kursteilnehmer stehen auf der Liste. Trag dich jetzt unverbindlich ein, bevor die Warteliste schließt.`}
                  </p>

                  <div className="flex items-center justify-center gap-3 mt-5">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-secondary border-2 border-white flex items-center justify-center">
                        <Users className="w-4 h-4 text-[#0C2D48]" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-secondary border-2 border-white flex items-center justify-center text-xs font-bold text-[#0C2D48]">
                        S
                      </div>
                      <div className="w-8 h-8 rounded-full bg-secondary/70 border-2 border-white flex items-center justify-center text-xs font-bold text-[#0C2D48]">
                        T
                      </div>
                      <div className="w-8 h-8 rounded-full bg-blue-200/60 border-2 border-white flex items-center justify-center text-xs font-bold text-[#0C2D48]">
                        J
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#0C2D48]">
                      {config.waitlistCount} Kursteilnehmer warten bereits
                    </span>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="bg-white p-6 md:p-10 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 space-y-5"
                >
                  <div className="space-y-2">
                    <Label htmlFor="wl-name" className="text-slate-900 font-semibold">
                      Name
                    </Label>
                    <Input
                      id="wl-name"
                      placeholder="Dein Vorname"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        setErrors((p) => ({ ...p, name: "" }));
                      }}
                      className={`bg-slate-50 border-slate-200 ${errors.name ? "border-destructive" : ""}`}
                    />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="wl-email" className="text-slate-900 font-semibold">
                      E-Mail
                    </Label>
                    <Input
                      id="wl-email"
                      type="email"
                      placeholder="deine.email@adresse.de"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        setErrors((p) => ({ ...p, email: "" }));
                      }}
                      className={`bg-slate-50 border-slate-200 ${errors.email ? "border-destructive" : ""}`}
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="wl-plz" className="text-slate-900 font-semibold">
                      PLZ / Stadtteil
                    </Label>
                    <Input
                      id="wl-plz"
                      placeholder={`z.B. ${config.plzExample || "12099"}`}
                      value={formData.plz}
                      onChange={(e) => {
                        setFormData({ ...formData, plz: e.target.value });
                        setErrors((p) => ({ ...p, plz: "" }));
                      }}
                      className={`bg-slate-50 border-slate-200 ${errors.plz ? "border-destructive" : ""}`}
                    />
                    {errors.plz && <p className="text-sm text-destructive">{errors.plz}</p>}
                  </div>

                  <div className="space-y-3">
                    <Label className="text-slate-900 font-semibold">Interesse an</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {interestOptions.map((option) => {
                        const isActive = formData.interests.includes(option.id);
                        return (
                          <label
                            key={option.id}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${isActive ? "bg-[#0C2D48] border-[#0C2D48] text-white" : "bg-slate-50 border-slate-200 hover:border-[#0C2D48]/30 text-slate-700"}`}
                          >
                            <Checkbox
                              checked={isActive}
                              onCheckedChange={(checked) => handleInterestChange(option.id, checked as boolean)}
                              className={
                                isActive
                                  ? "border-white data-[state=checked]:bg-white data-[state=checked]:text-[#0C2D48]"
                                  : ""
                              }
                            />
                            <span className={`text-sm font-medium ${isActive ? "text-white" : "text-slate-700"}`}>
                              {option.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.interests && <p className="text-sm text-destructive">{errors.interests}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-full py-4 font-bold text-lg text-[#0C2D48] bg-[#C6FF00] hover:bg-[#B0E000] transition-colors disabled:opacity-50 shadow-lg"
                    style={{ boxShadow: "0 10px 30px -5px rgba(198,255,0,0.3)" }}
                  >
                    {isLoading ? "Wird eingetragen..." : "Jetzt eintragen für mehr Infos"}
                  </button>

                  <p className="text-xs text-center text-slate-400">
                    Deine Daten werden vertraulich behandelt und nur für die Kontaktaufnahme verwendet.
                  </p>
                </form>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* ═══════════ 6. FAQ ═══════════ */}
      <section className={`${istBuchung ? "pt-8 pb-16 md:pt-12 md:pb-32" : "py-16 md:py-32"} bg-[#0C2D48]`}>
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center mb-12 md:mb-20">
            Häufige Fragen
          </h2>
          {config.faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/10 py-6">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="text-base md:text-lg font-semibold text-white pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-white/40 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && <p className="text-white/70 leading-relaxed pt-4">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <SectionDivider fromColor="#0C2D48" />

      <HomeFooter />
      {istBuchung ? (
        <MobileStickyCTA label="Jetzt buchbar" buttonText="Kurse & Buchung" targetId="kurse" />
      ) : (
        <MobileStickyCTA label={config.stickyLabel} />
      )}
    </div>
  );
};

export default LocationPageTemplate;
