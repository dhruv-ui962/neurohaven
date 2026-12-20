// Silky layered waves, drawn as SVG. Each band is a filled wave plus fine "thread" lines
// for a fabric-like sheen. Bands drift sideways (CSS) and move at different speeds on scroll.

const W = 1600;
const H = 1000;

type Band = {
  y: number; // base height (0–1 of H)
  amp: number;
  cycles: [number, number]; // whole cycles across W so the wave tiles seamlessly
  phase: number;
  from: string;
  to: string;
  speed: number; // seconds per drift loop
  parallax: number; // scroll factor
  lines: number;
};

function edge(b: Band, t: number, x: number) {
  const k = (2 * Math.PI) / W;
  return (
    b.y * H +
    b.amp * Math.sin(k * b.cycles[0] * x + b.phase + t * 0.6) +
    b.amp * 0.45 * Math.sin(k * b.cycles[1] * x + b.phase * 1.7 - t * 0.9)
  );
}

function wavePath(b: Band, t = 0, offset = 0, closed = true) {
  const step = 32;
  let d = "";
  for (let x = 0; x <= W * 2; x += step) {
    const y = edge(b, t, x) + offset;
    d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
  }
  return closed ? `${d}L${W * 2},${H * 1.4}L0,${H * 1.4}Z` : d;
}

const HERO_BANDS: Band[] = [
  { y: 0.18, amp: 46, cycles: [1, 3], phase: 0.4, from: "#2a1b5c", to: "#120c2a", speed: 60, parallax: 0.05, lines: 10 },
  { y: 0.32, amp: 60, cycles: [2, 1], phase: 2.1, from: "#4c2a9e", to: "#1c1240", speed: 48, parallax: 0.1, lines: 12 },
  { y: 0.46, amp: 70, cycles: [1, 2], phase: 4.0, from: "#8b6cf0", to: "#3b2380", speed: 40, parallax: 0.16, lines: 14 },
  { y: 0.58, amp: 64, cycles: [2, 3], phase: 1.2, from: "#c4b5fd", to: "#6d4fd8", speed: 34, parallax: 0.22, lines: 14 },
  { y: 0.7, amp: 56, cycles: [1, 3], phase: 3.3, from: "#7ee0d0", to: "#2f6f8f", speed: 30, parallax: 0.3, lines: 12 },
  { y: 0.82, amp: 50, cycles: [2, 1], phase: 5.1, from: "#3b2380", to: "#0d0a1c", speed: 26, parallax: 0.38, lines: 10 },
  { y: 0.93, amp: 40, cycles: [1, 2], phase: 0.9, from: "#17112f", to: "#07070b", speed: 22, parallax: 0.46, lines: 8 },
];

export function WaveField({
  bands = HERO_BANDS,
  className = "",
  id = "hero",
  stretch = false,
  parallax = true,
}: {
  bands?: Band[];
  className?: string;
  id?: string;
  stretch?: boolean;
  parallax?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={stretch ? "none" : "xMidYMid slice"}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        {bands.map((b, i) => (
          <linearGradient key={i} id={`${id}-g${i}`} x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0" stopColor={b.from} />
            <stop offset="0.12" stopColor={b.from} stopOpacity="0.92" />
            <stop offset="0.5" stopColor={b.to} />
          </linearGradient>
        ))}
        <filter id={`${id}-shadow`} x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {bands.map((b, i) => (
        <g key={i} className="wave-parallax" style={{ ["--p" as string]: parallax ? b.parallax : 0 }}>
          <g className="wave-drift" style={{ animationDuration: `${b.speed}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
            {/* soft shadow under the crest gives each fold depth */}
            <path d={wavePath(b, 0, -10)} fill="#000" fillOpacity="0.55" filter={`url(#${id}-shadow)`} />
            <g filter={i < 2 ? `url(#${id}-soft)` : undefined}>
              <path d={wavePath(b)} fill={`url(#${id}-g${i})`} />
              {Array.from({ length: b.lines * 2 }, (_, j) => (
                <path
                  key={j}
                  d={wavePath(b, j * 0.035, j * 3.2 + 1, false)}
                  fill="none"
                  stroke="#fff"
                  strokeOpacity={j === 0 ? 0.35 : Math.max(0.015, 0.14 - j * 0.0045)}
                  strokeWidth={j === 0 ? 1.2 : 0.6}
                />
              ))}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

/** A thin flowing ribbon used between sections so they melt into each other. */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
  const bands: Band[] = [
    { y: 0.3, amp: 90, cycles: [1, 2], phase: 1.0, from: "#6d4fd8", to: "#120c2a", speed: 40, parallax: 0, lines: 10 },
    { y: 0.48, amp: 80, cycles: [2, 1], phase: 3.0, from: "#7ee0d0", to: "#1f2a4a", speed: 32, parallax: 0, lines: 10 },
    { y: 0.66, amp: 70, cycles: [1, 3], phase: 4.6, from: "#3b2380", to: "#07070b", speed: 26, parallax: 0, lines: 8 },
  ];
  return (
    <div
      className={`relative h-56 w-full overflow-hidden md:h-72 ${flip ? "rotate-180" : ""}`}
      style={{ maskImage: "linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent)" }}
    >
      <WaveField bands={bands} id={flip ? "divb" : "diva"} stretch />
    </div>
  );
}
