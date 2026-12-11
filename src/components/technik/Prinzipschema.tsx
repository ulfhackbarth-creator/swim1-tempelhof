/**
 * Prinzipschema des SWIM1-Systems: Wasser-, Luft- und Wärmeführung in einem Bild.
 * Ab 1024 px als Grafik, darunter als Liste (die Grafik wäre auf dem Handy nicht lesbar).
 * Farben: Wasser = Aqua, Luft = Weiß gestrichelt, Wärme = Lime, Steuersignal = gepunktet.
 * Der Lime-Rahmen mit dem Schild „SWIM1 System“ ist die Systemgrenze: innen die Module
 * (Nummern wie im Abschnitt „Ein System, fünf Module“), außen die Anschlüsse des Gebäudes.
 * Die Halle ist bewusst nicht gezeichnet: Ein Rahmen um alles ist leichter zu verstehen.
 * Bewegung: Luft, Wasser und Wärme laufen in Flussrichtung, Signale langsam. Wer im System
 * „Bewegung reduzieren“ eingestellt hat, sieht das stehende Bild.
 */
import { Waves } from "lucide-react";

const AQUA = "#9FDCEA";
const LIME = "#C6FF00";
const WEISS = "#FFFFFF";
const BLAU = "#0C2D48";

/** Wellen der Wortmarke (wie im Kopf der Seite und im Favicon), 24 × 24. */
const WELLEN = [
  "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
  "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
  "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
];

const Kasten = ({
  x,
  y,
  w,
  h,
  zeilen,
  farbe = WEISS,
  fett = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  zeilen: string[];
  farbe?: string;
  fett?: boolean;
}) => {
  const mitte = y + h / 2;
  const start = mitte - ((zeilen.length - 1) * 17) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={farbe} fillOpacity={0.08} stroke={farbe} strokeWidth={1.5} />
      {zeilen.map((z, i) => (
        <text
          key={z}
          x={x + w / 2}
          y={start + i * 17}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={WEISS}
          fontSize={i === 0 && fett ? 16 : 13.5}
          fontWeight={i === 0 && fett ? 700 : 500}
          fillOpacity={i === 0 || !fett ? 1 : 0.75}
        >
          {z}
        </text>
      ))}
    </g>
  );
};

/** Modulnummer, gleiche Zählung wie die Karten im Abschnitt „Ein System, fünf Module“. */
const Nummer = ({ x, y, n }: { x: number; y: number; n: string }) => (
  <g>
    <rect x={x} y={y} width={26} height={18} rx={6} fill={BLAU} stroke={LIME} strokeWidth={1.5} />
    <text
      x={x + 13}
      y={y + 9.5}
      textAnchor="middle"
      dominantBaseline="middle"
      fill={LIME}
      fontSize={11}
      fontWeight={700}
    >
      {n}
    </text>
  </g>
);

/** Anschlusspunkt auf der Systemgrenze. */
const Anschluss = ({ y, farbe = WEISS }: { y: number; farbe?: string }) => (
  <circle cx={892} cy={y} r={5.5} fill={BLAU} stroke={farbe} strokeWidth={2} />
);

/** Bewegung der Linien. Die Klassen gelten nur in dieser Grafik (Präfix ps-). */
const BEWEGUNG = `
@keyframes ps-luft { to { stroke-dashoffset: -13; } }
@keyframes ps-fluss { to { stroke-dashoffset: -22; } }
@keyframes ps-signal { to { stroke-dashoffset: -7; } }
@keyframes ps-puls { 50% { opacity: 0.35; } }
.ps-luft { animation: ps-luft 1s linear infinite; }
.ps-fluss { stroke-dasharray: 12 10; animation: ps-fluss 1.5s linear infinite; }
.ps-signal { animation: ps-signal 1.4s linear infinite; }
.ps-signal-zurueck { animation: ps-signal 1.4s linear infinite reverse; }
.ps-puls { animation: ps-puls 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .ps-luft, .ps-signal, .ps-signal-zurueck, .ps-puls { animation: none; }
  .ps-fluss { stroke-dasharray: none; animation: none; }
}
`;

/** Leitung mit Fluss: gedimmte Grundlinie, darauf helle Abschnitte, die in Richtung des Pfads laufen. */
const Fluss = ({
  d,
  farbe,
  pfeil,
  breite = 3,
}: {
  d: string;
  farbe: string;
  pfeil?: "aqua" | "lime";
  breite?: number;
}) => (
  <>
    <path
      d={d}
      fill="none"
      stroke={farbe}
      strokeOpacity={0.35}
      strokeWidth={breite}
      markerEnd={pfeil ? `url(#pfeil-${pfeil})` : undefined}
    />
    <path d={d} fill="none" stroke={farbe} strokeWidth={breite} className="ps-fluss" />
  </>
);

export const PrinzipschemaGrafik = () => (
  <svg
    viewBox="0 22 1040 630"
    role="img"
    aria-labelledby="schema-titel schema-text"
    className="w-full h-auto"
    style={{ fontFamily: "inherit" }}
  >
    <title id="schema-titel">Prinzipschema des SWIM1-Systems</title>
    <desc id="schema-text">
      Das SWIM1-System umfasst Becken, Wasseraufbereitung, Heizung, Wärmerückgewinnung, Lüftung und Steuerung. Das
      Beckenwasser läuft über Schwallwasserbehälter, Pumpe, Filter und Wärmetauscher zurück ins Becken und wird dabei
      desinfiziert. Das Lüftungsgerät führt feuchte Abluft ab, gewinnt deren Wärme zurück und gibt trockene Zuluft in
      die Halle. Die Heizung versorgt den Wärmetauscher. Die Steuerung misst die Wasserwerte und regelt Pumpe, Heizung
      und Lüftung. Das Gebäude stellt die Halle sowie die Anschlüsse für Außenluft, Fortluft, Wärme, Strom, Wasser und
      Abwasser.
    </desc>
    <defs>
      {[
        ["aqua", AQUA],
        ["weiss", WEISS],
        ["lime", LIME],
      ].map(([id, farbe]) => (
        <marker
          key={id}
          id={`pfeil-${id}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill={farbe} />
        </marker>
      ))}
    </defs>
    <style>{BEWEGUNG}</style>

    {/* Systemgrenze: ein Rahmen um Becken und Technikmodule */}
    <rect
      x={40}
      y={56}
      width={852}
      height={582}
      rx={18}
      fill={LIME}
      fillOpacity={0.05}
      stroke={LIME}
      strokeWidth={1.75}
    />

    {/* Schild mit Wortmarke */}
    <g transform="translate(62 36)">
      <rect width={200} height={40} rx={20} fill={LIME} />
      <g
        transform="translate(15 8)"
        fill="none"
        stroke={BLAU}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {WELLEN.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <text x={47} y={21} dominantBaseline="middle" fill={BLAU} fontSize={18} fontWeight={800} letterSpacing={-0.3}>
        SWIM1
      </text>
      <text x={117} y={21.5} dominantBaseline="middle" fill={BLAU} fontSize={12} fontWeight={700} letterSpacing={2.2}>
        SYSTEM
      </text>
    </g>

    {/* 01 Becken, aufgestellt */}
    <rect
      x={90}
      y={384}
      width={300}
      height={150}
      rx={6}
      fill={WEISS}
      fillOpacity={0.1}
      stroke={WEISS}
      strokeOpacity={0.7}
      strokeWidth={1.5}
    />
    <rect x={98} y={394} width={284} height={132} rx={3} fill={AQUA} />
    <text x={240} y={462} textAnchor="middle" dominantBaseline="middle" fill={BLAU} fontSize={18} fontWeight={700}>
      Becken
    </text>
    <Nummer x={108} y={404} n="01" />

    {/* Luft: Zuluft und Abluft */}
    <path
      d="M540 150 H100 V376"
      fill="none"
      stroke={WEISS}
      strokeWidth={2.5}
      strokeDasharray="7 6"
      markerEnd="url(#pfeil-weiss)"
      className="ps-luft"
    />
    <path
      d="M144 378 V194 H534"
      fill="none"
      stroke={WEISS}
      strokeWidth={2.5}
      strokeDasharray="7 6"
      markerEnd="url(#pfeil-weiss)"
      className="ps-luft"
    />
    <text x={116} y={140} fill={WEISS} fontSize={13.5} fontWeight={500}>
      Zuluft, trocken und vorgewärmt
    </text>
    <text x={160} y={217} fill={WEISS} fontSize={13.5} fontWeight={500}>
      Abluft, warm und feucht
    </text>

    {/* Lüftungsgerät: 04 Wärmerückgewinnung und 05 Lüftung */}
    <rect x={540} y={120} width={280} height={104} rx={12} fill={BLAU} stroke={WEISS} strokeWidth={1.5} />
    <path d="M820 150 H540" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" className="ps-luft" />
    <path d="M540 194 H820" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" className="ps-luft" />
    <rect x={650} y={134} width={60} height={76} rx={8} fill={BLAU} stroke={LIME} strokeWidth={2} />
    <Fluss d="M668 196 V154" farbe={LIME} pfeil="lime" breite={2.5} />
    <Fluss d="M692 196 V154" farbe={LIME} pfeil="lime" breite={2.5} />
    <Nummer x={540} y={91} n="04" />
    <text x={573} y={105} fill={LIME} fontSize={15} fontWeight={600}>
      Wärmerückgewinnung
    </text>
    <Nummer x={748} y={91} n="05" />
    <text x={781} y={105} fill={WEISS} fontSize={15} fontWeight={700}>
      Lüftung
    </text>

    {/* 02 Wasseraufbereitung */}
    <Fluss d="M390 449 H450" farbe={AQUA} pfeil="aqua" />
    <Fluss d="M542 449 H572" farbe={AQUA} />
    <Fluss d="M612 449 H640" farbe={AQUA} pfeil="aqua" />
    <Fluss d="M720 449 H750" farbe={AQUA} pfeil="aqua" />
    <Fluss d="M860 449 H874 V594 H240 V538" farbe={AQUA} pfeil="aqua" />
    <Kasten x={450} y={414} w={92} h={70} zeilen={["Schwall-", "wasser"]} farbe={AQUA} />
    <circle cx={592} cy={449} r={20} fill={BLAU} stroke={AQUA} strokeWidth={1.5} />
    <path d="M585 439 L602 449 L585 459 Z" fill={AQUA} />
    <text x={592} y={490} textAnchor="middle" fill={WEISS} fontSize={13.5} fontWeight={500}>
      Pumpe
    </text>
    <Kasten x={640} y={414} w={80} h={70} zeilen={["Filter"]} farbe={AQUA} />
    <Kasten x={750} y={414} w={110} h={70} zeilen={["Wärme-", "tauscher"]} farbe={AQUA} />
    <rect x={560} y={572} width={230} height={44} rx={12} fill={BLAU} stroke={AQUA} strokeWidth={1.5} />
    <text x={675} y={595} textAnchor="middle" dominantBaseline="middle" fill={WEISS} fontSize={13.5} fontWeight={500}>
      Desinfektion und pH-Dosierung
    </text>
    <text x={260} y={584} fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Reinwasser zurück ins Becken
    </text>
    <Nummer x={450} y={518} n="02" />
    <text x={483} y={532} fill={WEISS} fontSize={15} fontWeight={700}>
      Wasseraufbereitung
    </text>

    {/* 03 Heizung */}
    <Fluss d="M800 369 V412" farbe={LIME} pfeil="lime" />
    <Kasten x={735} y={299} w={130} h={70} zeilen={["Heizung", "Wärmeübergabe"]} farbe={LIME} fett />
    <Nummer x={747} y={290} n="03" />

    {/* Steuerung und Signale */}
    <g fill="none" stroke={WEISS} strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round">
      <path d="M450 334 H360 V396" className="ps-signal-zurueck" />
      <path d="M620 299 V226" className="ps-signal" />
      <path d="M592 369 V427" className="ps-signal" />
      <path d="M700 334 H733" className="ps-signal" />
    </g>
    <circle cx={360} cy={402} r={5} fill={WEISS} className="ps-puls" />
    <text x={350} y={325} textAnchor="end" fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Chlor · pH · Redox · Temperatur
    </text>
    <Kasten x={450} y={299} w={250} h={70} zeilen={["Steuerung", "Messen · Regeln · Überwachen"]} fett />

    {/* Anschlüsse des Gebäudes */}
    <text x={904} y={104} fill={WEISS} fillOpacity={0.6} fontSize={12} fontWeight={600} letterSpacing={1.5}>
      GEBÄUDE
    </text>
    <path
      d="M1000 150 H826"
      fill="none"
      stroke={WEISS}
      strokeWidth={2.5}
      strokeDasharray="7 6"
      markerEnd="url(#pfeil-weiss)"
      className="ps-luft"
    />
    <path
      d="M820 194 H998"
      fill="none"
      stroke={WEISS}
      strokeWidth={2.5}
      strokeDasharray="7 6"
      markerEnd="url(#pfeil-weiss)"
      className="ps-luft"
    />
    <Fluss d="M1000 334 H871" farbe={LIME} pfeil="lime" />
    <path d="M1000 520 H898" fill="none" stroke={WEISS} strokeOpacity={0.7} strokeWidth={2} />
    <Anschluss y={150} />
    <Anschluss y={194} />
    <Anschluss y={334} farbe={LIME} />
    <Anschluss y={520} />
    <text x={904} y={139} fill={WEISS} fillOpacity={0.85} fontSize={13}>
      Außenluft
    </text>
    <text x={904} y={215} fill={WEISS} fillOpacity={0.85} fontSize={13}>
      Fortluft
    </text>
    <text x={904} y={323} fill={WEISS} fillOpacity={0.85} fontSize={13}>
      Wärmeanschluss
    </text>
    <text x={904} y={509} fill={WEISS} fillOpacity={0.85} fontSize={13}>
      Strom · Wasser
    </text>
    <text x={904} y={541} fill={WEISS} fillOpacity={0.85} fontSize={13}>
      Abwasser
    </text>
  </svg>
);

/** Schild „SWIM1 System“ für die Listenfassung an Handy und Tablet. */
const SystemSchild = () => (
  <span className="inline-flex items-center gap-2 rounded-full bg-[#C6FF00] px-4 py-2 text-[#0C2D48]">
    <Waves className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
    <span className="text-lg font-extrabold leading-none tracking-tight">SWIM1</span>
    <span className="text-xs font-bold uppercase leading-none tracking-[0.18em]">System</span>
  </span>
);

const Kette = ({ farbe, titel, schritte }: { farbe: string; titel: string; schritte: string[] }) => (
  <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
    <div className="flex items-center gap-2.5 mb-3">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: farbe }} />
      <h3 className="text-white font-bold">{titel}</h3>
    </div>
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-white/85">
      {schritte.map((s, i) => (
        <li key={`${i}-${s}`} className="flex items-center gap-2">
          {i > 0 && (
            <span aria-hidden="true" style={{ color: farbe }}>
              →
            </span>
          )}
          <span className="rounded-full border border-white/20 px-3 py-1">{s}</span>
        </li>
      ))}
    </ol>
  </div>
);

export const PrinzipschemaListe = () => (
  <div>
    <div className="relative rounded-3xl border-2 border-[#C6FF00]/80 bg-[#C6FF00]/[0.04] px-4 pb-4 pt-9">
      <div className="absolute -top-5 left-5">
        <SystemSchild />
      </div>
      <div className="grid grid-cols-1 gap-4">
        <Kette
          farbe={AQUA}
          titel="Wasser"
          schritte={["Becken", "Schwallwasser", "Pumpe", "Filter", "Wärmetauscher", "Desinfektion", "Becken"]}
        />
        <Kette farbe={WEISS} titel="Luft" schritte={["Abluft aus der Halle", "Lüftungsgerät", "Zuluft in die Halle"]} />
        <Kette farbe={LIME} titel="Wärme" schritte={["Heizung", "Wärmetauscher", "Beckenwasser"]} />
        <Kette farbe={LIME} titel="Wärmerückgewinnung" schritte={["Wärme der Abluft", "Lüftungsgerät", "Zuluft"]} />
        <Kette
          farbe="#B8CAD6"
          titel="Steuerung"
          schritte={["Messwerte aus dem Becken", "Steuerung", "Pumpe, Dosierung, Heizung, Lüftung"]}
        />
      </div>
    </div>
    <div className="mt-5 px-1">
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Anschlüsse des Gebäudes</p>
      <ul className="flex flex-wrap gap-2 text-sm text-white/85">
        {["Außenluft", "Fortluft", "Wärmeanschluss", "Strom, Wasser, Abwasser"].map((a) => (
          <li key={a} className="rounded-full border border-dashed border-white/30 px-3 py-1">
            {a}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const PrinzipschemaLegende = () => (
  <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
    <li className="flex items-center gap-2">
      <span className="h-3.5 w-6 rounded-[5px] border-2 border-[#C6FF00] bg-[#C6FF00]/10" /> SWIM1-System
    </li>
    <li className="flex items-center gap-2">
      <span className="h-0.5 w-7 rounded" style={{ backgroundColor: AQUA }} /> Wasser
    </li>
    <li className="flex items-center gap-2">
      <span className="w-7 border-t-2 border-dashed border-white" /> Luft
    </li>
    <li className="flex items-center gap-2">
      <span className="h-0.5 w-7 rounded" style={{ backgroundColor: LIME }} /> Wärme
    </li>
    <li className="flex items-center gap-2">
      <span className="w-7 border-t-2 border-dotted border-white/70" /> Mess- und Steuersignal
    </li>
  </ul>
);
