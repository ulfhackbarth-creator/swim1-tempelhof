import { Link } from "react-router-dom";
import { MapPin, ChevronDown, ArrowUpRight } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { standorte, standorteMitKurs, buchungsLink, markenLabel, meldeBuchungsKlick } from "@/data/standorteData";
import type { KursKey, Standort } from "@/data/standorteData";

interface StandortDropdownProps {
  queryParams?: string;
  variant?: "orange" | "orange-large" | "ghost-header";
  label?: string;
  align?: "start" | "end" | "center";
  isActive?: boolean;
  /**
   * Wenn gesetzt: Es erscheinen nur Standorte mit diesem Kurs.
   * Standorte mit Direktbuchung springen dann sofort auf die Buchungsseite des Kurses.
   */
  kursKey?: KursKey | null;
}

const zeileKlassen = "flex items-center gap-3 w-full";

const StandortZeile = ({ s, extern }: { s: Standort; extern: boolean }) => (
  <>
    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
      <MapPin className="w-4 h-4 text-[#0C2D48]" />
    </div>
    <div className="flex flex-col min-w-0 flex-1">
      <span className="font-semibold text-sm">{s.name}</span>
      {/* Kurzer Zusatz, damit die Zeile in die Auswahl passt. Ohne `truncate`: ein längerer Markenname bricht um, statt abgeschnitten zu werden. */}
      <span className="text-xs text-muted-foreground">
        {s.marke === "wellenflitzer" ? `${markenLabel(s.marke)} · ` : ""}
        {s.modus === "buchung"
          ? extern
            ? "Jetzt buchen"
            : "Kurse & Buchung"
          : s.hinweis
            ? `${s.hinweis} · Warteliste`
            : s.center}
      </span>
    </div>
    {extern && <ArrowUpRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
  </>
);

const StandortDropdown = ({
  queryParams = "",
  variant = "orange",
  label = "Standorte",
  align = "end",
  kursKey = null,
}: StandortDropdownProps) => {
  const isLarge = variant === "orange-large";
  const isGhostHeader = variant === "ghost-header";
  // Bei gewähltem Kurs stehen die Standorte mit Direktbuchung oben
  const liste = kursKey
    ? [...standorteMitKurs(kursKey)].sort((a, b) => Number(b.modus === "buchung") - Number(a.modus === "buchung"))
    : standorte;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={`inline-flex items-center gap-2 rounded-full transition-all active:scale-[0.97] ${
            isGhostHeader
              ? "px-4 py-2 text-sm font-bold transition-colors duration-200 rounded-lg bg-accent text-accent-foreground hover:brightness-95"
              : isLarge
                ? "px-6 py-3.5 text-base shadow-lg font-bold text-[#0C2D48] bg-[#C6FF00] hover:bg-[#B0E000]"
                : "px-5 py-2 text-sm font-bold text-[#0C2D48] bg-[#C6FF00] hover:bg-[#B0E000]"
          }`}
          style={isLarge ? { boxShadow: "0 8px 24px -4px rgba(198,255,0,0.35)" } : undefined}
        >
          {isGhostHeader && <MapPin className="w-4 h-4" />}
          {label}
          {isLarge ? <MapPin className="w-4 h-4" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        sideOffset={10}
        className="w-72 max-h-[70vh] overflow-y-auto rounded-2xl border-border/50 bg-card p-1.5 shadow-2xl"
      >
        <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider px-3 py-2">
          {kursKey ? "Standorte mit diesem Kurs" : "Unsere Standorte"}
        </DropdownMenuLabel>
        {liste.map((s) => {
          const direktLink = kursKey ? buchungsLink(s, kursKey) : null;
          return (
            <DropdownMenuItem
              key={s.route}
              asChild
              className="cursor-pointer rounded-xl px-3 py-3 focus:bg-primary/5 focus:text-primary"
            >
              {direktLink && kursKey ? (
                <a
                  href={direktLink}
                  onClick={() => meldeBuchungsKlick(s, kursKey, "kursseite")}
                  className={zeileKlassen}
                >
                  <StandortZeile s={s} extern />
                </a>
              ) : (
                <Link
                  to={`${s.route}${queryParams}`}
                  onClick={() => window.scrollTo({ top: 0 })}
                  className={zeileKlassen}
                >
                  <StandortZeile s={s} extern={false} />
                </Link>
              )}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuItem
          asChild
          className="cursor-pointer rounded-xl px-3 py-3 focus:bg-primary/5 focus:text-primary mt-1 border-t border-border/30"
        >
          <Link to="/standorte" onClick={() => window.scrollTo({ top: 0 })} className="flex items-center gap-3 w-full">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <span className="font-semibold text-sm">Alle Standorte →</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default StandortDropdown;
