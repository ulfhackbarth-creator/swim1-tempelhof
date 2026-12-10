/**
 * Prinzipschema der Bädertechnik: Wasser-, Luft- und Wärmeführung in einem Bild.
 * Ab 1024 px als Grafik, darunter als Liste (die Grafik wäre auf dem Handy nicht lesbar).
 * Farben: Wasser = Aqua, Luft = Weiß gestrichelt, Wärme = Lime, Steuersignal = gepunktet.
 */

const AQUA = "#9FDCEA";
const LIME = "#C6FF00";
const WEISS = "#FFFFFF";
const BLAU = "#0C2D48";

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

export const PrinzipschemaGrafik = () => (
  <svg
    viewBox="0 0 1000 560"
    role="img"
    aria-labelledby="schema-titel schema-text"
    className="w-full h-auto"
    style={{ fontFamily: "inherit" }}
  >
    <title id="schema-titel">Prinzipschema der Bädertechnik</title>
    <desc id="schema-text">
      Das Beckenwasser läuft über Schwallwasserbehälter, Pumpe, Filter und Wärmetauscher zurück ins Becken und wird
      dabei desinfiziert. Das Lüftungsgerät führt feuchte Abluft ab, gewinnt deren Wärme zurück und gibt trockene
      Zuluft in die Halle. Die Heizung versorgt den Wärmetauscher. Eine Steuerung misst die Wasserwerte und regelt
      Pumpe, Heizung und Lüftung.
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

    {/* Schwimmhalle */}
    <rect x={40} y={170} width={380} height={280} rx={16} fill={WEISS} fillOpacity={0.04} stroke={WEISS} strokeOpacity={0.3} strokeWidth={1.5} />
    <text x={400} y={198} textAnchor="end" fill={WEISS} fillOpacity={0.6} fontSize={12} fontWeight={600} letterSpacing={1.5}>
      SCHWIMMHALLE
    </text>

    {/* Becken, aufgestellt */}
    <rect x={90} y={340} width={280} height={110} rx={6} fill={WEISS} fillOpacity={0.1} stroke={WEISS} strokeOpacity={0.7} strokeWidth={1.5} />
    <rect x={98} y={350} width={264} height={92} rx={3} fill={AQUA} />
    <text x={230} y={398} textAnchor="middle" dominantBaseline="middle" fill={BLAU} fontSize={18} fontWeight={700}>
      Becken
    </text>

    {/* Luft: Zuluft und Abluft */}
    <path d="M900 66 H120 V214" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" markerEnd="url(#pfeil-weiss)" />
    <path d="M360 170 V110 H900" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" markerEnd="url(#pfeil-weiss)" />
    <text x={136} y={56} fill={WEISS} fontSize={13.5} fontWeight={500}>
      Zuluft, trocken und vorgewärmt
    </text>
    <text x={374} y={130} fill={WEISS} fontSize={13.5} fontWeight={500}>
      Abluft, warm und feucht
    </text>
    <text x={908} y={62} fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Außenluft
    </text>
    <text x={908} y={128} fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Fortluft
    </text>

    {/* Lüftungsgerät mit Wärmerückgewinnung */}
    <rect x={540} y={36} width={280} height={104} rx={12} fill={BLAU} stroke={WEISS} strokeWidth={1.5} />
    <path d="M820 66 H540" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" />
    <path d="M900 66 H826" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" markerEnd="url(#pfeil-weiss)" />
    <path d="M540 110 H820" fill="none" stroke={WEISS} strokeWidth={2.5} strokeDasharray="7 6" />
    <rect x={650} y={50} width={60} height={76} rx={8} fill={BLAU} stroke={LIME} strokeWidth={2} />
    <path d="M668 112 V70" fill="none" stroke={LIME} strokeWidth={2.5} markerEnd="url(#pfeil-lime)" />
    <path d="M692 112 V70" fill="none" stroke={LIME} strokeWidth={2.5} markerEnd="url(#pfeil-lime)" />
    <text x={540} y={22} fill={WEISS} fontSize={15} fontWeight={700}>
      Lüftungsgerät{" "}
      <tspan fill={LIME} fontWeight={600}>
        mit Wärmerückgewinnung
      </tspan>
    </text>

    {/* Wasserkreislauf */}
    <path d="M370 365 H450" fill="none" stroke={AQUA} strokeWidth={3} markerEnd="url(#pfeil-aqua)" />
    <path d="M542 365 H572" fill="none" stroke={AQUA} strokeWidth={3} />
    <path d="M612 365 H640" fill="none" stroke={AQUA} strokeWidth={3} markerEnd="url(#pfeil-aqua)" />
    <path d="M720 365 H750" fill="none" stroke={AQUA} strokeWidth={3} markerEnd="url(#pfeil-aqua)" />
    <path d="M860 365 H920 V510 H230 V454" fill="none" stroke={AQUA} strokeWidth={3} markerEnd="url(#pfeil-aqua)" />
    <Kasten x={450} y={330} w={92} h={70} zeilen={["Schwall-", "wasser"]} farbe={AQUA} />
    <circle cx={592} cy={365} r={20} fill={BLAU} stroke={AQUA} strokeWidth={1.5} />
    <path d="M585 355 L602 365 L585 375 Z" fill={AQUA} />
    <text x={592} y={406} textAnchor="middle" fill={WEISS} fontSize={13.5} fontWeight={500}>
      Pumpe
    </text>
    <Kasten x={640} y={330} w={80} h={70} zeilen={["Filter"]} farbe={AQUA} />
    <Kasten x={750} y={330} w={110} h={70} zeilen={["Wärme-", "tauscher"]} farbe={AQUA} />
    <rect x={560} y={488} width={230} height={44} rx={12} fill={BLAU} stroke={AQUA} strokeWidth={1.5} />
    <text x={675} y={511} textAnchor="middle" dominantBaseline="middle" fill={WEISS} fontSize={13.5} fontWeight={500}>
      Desinfektion und pH-Dosierung
    </text>
    <text x={250} y={500} fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Reinwasser zurück ins Becken
    </text>

    {/* Wärme */}
    <path d="M805 285 V328" fill="none" stroke={LIME} strokeWidth={3} markerEnd="url(#pfeil-lime)" />
    <Kasten x={735} y={215} w={140} h={70} zeilen={["Heizung", "Wärmeanschluss"]} farbe={LIME} fett />

    {/* Steuerung und Signale */}
    <g fill="none" stroke={WEISS} strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round">
      <path d="M450 250 H330 V350" />
      <path d="M620 215 V142" />
      <path d="M592 285 V343" />
      <path d="M700 250 H733" />
    </g>
    <circle cx={330} cy={356} r={5} fill={WEISS} />
    <text x={322} y={241} textAnchor="end" fill={WEISS} fillOpacity={0.75} fontSize={13}>
      Chlor · pH · Redox · Temperatur
    </text>
    <Kasten x={450} y={215} w={250} h={70} zeilen={["Steuerung", "Messen · Regeln · Überwachen"]} fett />
  </svg>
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
  <div className="grid grid-cols-1 gap-4">
    <Kette
      farbe={AQUA}
      titel="Wasser"
      schritte={["Becken", "Schwallwasser", "Pumpe", "Filter", "Wärmetauscher", "Desinfektion", "Becken"]}
    />
    <Kette farbe={WEISS} titel="Luft" schritte={["Abluft aus der Halle", "Lüftungsgerät", "Zuluft in die Halle"]} />
    <Kette
      farbe={LIME}
      titel="Wärme"
      schritte={["Heizung", "Wärmetauscher", "Beckenwasser"]}
    />
    <Kette farbe={LIME} titel="Wärmerückgewinnung" schritte={["Wärme der Abluft", "Lüftungsgerät", "Zuluft"]} />
    <Kette
      farbe="#B8CAD6"
      titel="Steuerung"
      schritte={["Messwerte aus dem Becken", "Steuerung", "Pumpe, Dosierung, Heizung, Lüftung"]}
    />
  </div>
);

export const PrinzipschemaLegende = () => (
  <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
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
