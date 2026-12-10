import { useId, useState } from "react";
import { ChevronDown, ExternalLink, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

interface GoogleMapConsentProps {
  iframeSrc: string;
  /** Adresse für den Link „Route planen“. Ohne Adresse entfällt der Link. */
  address?: string;
  className?: string;
}

/**
 * Karte zum Aufklappen. Zugeklappt ist nur eine schmale Leiste zu sehen.
 * Erst der Klick auf „Karte anzeigen“ lädt Google Maps: Der Klick ist die Einwilligung,
 * der Hinweis dazu steht in der Leiste. Einmal geladen bleibt die Karte beim Zuklappen erhalten.
 */
const GoogleMapConsent = ({ iframeSrc, address, className = "" }: GoogleMapConsentProps) => {
  const [geladen, setGeladen] = useState(false);
  const [offen, setOffen] = useState(false);
  const kartenId = useId();

  const umschalten = () => {
    setGeladen(true);
    setOffen((vorher) => !vorher);
  };

  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-secondary ${className}`}>
      <div className="flex flex-col gap-4 p-4 sm:px-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white">
            <MapPin className="h-5 w-5 text-primary" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <p className="font-bold leading-tight text-slate-900">Karte &amp; Anfahrt</p>
            <p className="mt-1 text-xs leading-snug text-slate-500">
              Karte von Google Maps: Beim Anzeigen werden Daten an Google übertragen.{" "}
              <Link to="/datenschutz" className="whitespace-nowrap underline underline-offset-2 hover:text-slate-700">
                Datenschutz
              </Link>
            </p>
          </div>
        </div>

        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={umschalten}
            aria-expanded={offen}
            aria-controls={kartenId}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#0C2D48] bg-white px-5 py-2.5 text-sm font-semibold text-[#0C2D48] transition-colors hover:bg-[#0C2D48] hover:text-white active:scale-[0.98] sm:flex-none"
          >
            {offen ? "Karte ausblenden" : "Karte anzeigen"}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${offen ? "rotate-180" : ""}`} />
          </button>
          {address && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold text-[#0C2D48] underline-offset-4 hover:underline sm:flex-none"
            >
              Route planen
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div
        id={kartenId}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
          offen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          {geladen && (
            <iframe
              src={iframeSrc}
              className="block h-[320px] w-full border-0 md:h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              title="Google Maps Standortkarte"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default GoogleMapConsent;
