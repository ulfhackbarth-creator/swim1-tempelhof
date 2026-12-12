import { Waves } from "lucide-react";
import { Link } from "react-router-dom";
import { standorte, markenLabel } from "@/data/standorteData";

/** Service-Angebote der WellenFlitzer-Standorte. Sie laufen über deren Website und das Buchungsportal. */
const serviceLinks = [
  { label: "Kunden-Login", href: "https://buchen.wellenflitzer.com/account/login/" },
  { label: "Gutscheine", href: "https://www.wellenflitzer.com/gutscheine/" },
  { label: "Rückrufservice", href: "https://www.wellenflitzer.com/rueckrufservice/" },
  { label: "Schwimmguide", href: "https://www.wellenflitzer.com/schwimmguide/" },
];

const scrollTop = () => window.scrollTo({ top: 0 });

const HomeFooter = () => (
  <footer className="bg-slate-900 py-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" onClick={scrollTop} className="flex items-center gap-2 mb-3 hover:opacity-80 transition-opacity">
            <Waves className="w-5 h-5 text-white" />
            <span className="font-bold text-white">SWIM1</span>
          </Link>
          <p className="text-sm text-slate-400 mb-2">Sicher schwimmen lernen.</p>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} SWIM1 Service GmbH</p>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Kurse</h4>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            <Link to="/kurse/wassergewoehnung" onClick={scrollTop} className="hover:text-white transition-colors">
              Baby und Kleinkinder
            </Link>
            <Link to="/kurse/kinderschwimmen" onClick={scrollTop} className="hover:text-white transition-colors">
              Kinderschwimmen
            </Link>
            <Link to="/kurse/erwachsene" onClick={scrollTop} className="hover:text-white transition-colors">
              Erwachsenenschwimmen
            </Link>
            <Link to="/kurse/aquafitness" onClick={scrollTop} className="hover:text-white transition-colors">
              Aquafitness
            </Link>
            <Link to="/kurse/reha" onClick={scrollTop} className="hover:text-white transition-colors">
              Aqua Reha
            </Link>
          </nav>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Standorte</h4>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            {standorte.map((s) => (
              <Link key={s.route} to={s.route} onClick={scrollTop} className="hover:text-white transition-colors">
                {s.name}
              </Link>
            ))}
            <Link to="/standorte" onClick={scrollTop} className="hover:text-white transition-colors font-medium">
              Alle Standorte
            </Link>
          </nav>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Service</h4>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            {serviceLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-slate-500 mt-4 leading-relaxed">
            Für alle {markenLabel("wellenflitzer")}-Standorte.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Unternehmen</h4>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            <Link to="/ueber-uns" onClick={scrollTop} className="hover:text-white transition-colors">
              Über uns
            </Link>
            <Link to="/pools" onClick={scrollTop} className="hover:text-white transition-colors">
              Für Bäder &amp; Immobilien
            </Link>
            <Link to="/pools/technik" onClick={scrollTop} className="hover:text-white transition-colors">
              Technik &amp; Engineering
            </Link>
            <Link to="/nachfolge" onClick={scrollTop} className="hover:text-white transition-colors">
              Nachfolge für Schwimmschulen
            </Link>
            <Link to="/faq" onClick={scrollTop} className="hover:text-white transition-colors">
              FAQ
            </Link>
            <Link to="/kontakt" onClick={scrollTop} className="hover:text-white transition-colors">
              Kontakt
            </Link>
            <Link to="/impressum" onClick={scrollTop} className="hover:text-white transition-colors">
              Impressum
            </Link>
            <Link to="/datenschutz" onClick={scrollTop} className="hover:text-white transition-colors">
              Datenschutz
            </Link>
            <Link to="/agb" onClick={scrollTop} className="hover:text-white transition-colors">
              AGB
            </Link>
          </nav>
        </div>
      </div>
    </div>
  </footer>
);

export default HomeFooter;
