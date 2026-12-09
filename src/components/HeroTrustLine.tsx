import { Star } from "lucide-react";
import { googleGesamt } from "@/data/testimonialData";

const HeroTrustLine = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-1.5 mt-5 ${className}`}>
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-current text-[#F59E0B]" />
      ))}
    </div>
    <span className="text-xs text-white/70 font-medium">
      {googleGesamt.note} von 5 Sternen bei {googleGesamt.anzahl} Google-Bewertungen
    </span>
  </div>
);

export default HeroTrustLine;
