/** Geometric mark: a house built from triangles, echoing a safe, structured space. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const up = (x: number, y: number, s: number) => `M${x},${y + s}L${x + s / 2},${y}L${x + s},${y + s}Z`;
  const down = (x: number, y: number, s: number) => `M${x},${y}L${x + s},${y}L${x + s / 2},${y + s}Z`;
  const s = 20;
  // A 3x3 tessellation of triangles that reads as an "N" (NeuroHaven) and a woven blanket.
  const cells: [number, number, "u" | "d"][] = [
    [0, 0, "u"], [0, 1, "u"], [0, 2, "u"],
    [1, 0, "d"], [1, 1, "u"], [1, 2, "d"],
    [2, 0, "u"], [2, 1, "u"], [2, 2, "u"],
  ];
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ede9fe" />
          <stop offset="0.5" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
      </defs>
      <g fill="url(#logo-g)">
        {cells.map(([c, r, dir]) => (
          <path key={`${c}${r}`} d={dir === "u" ? up(c * s, r * s, s - 1) : down(c * s, r * s, s - 1)} />
        ))}
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold uppercase tracking-[0.08em] ${className}`}>
      Neur<span className="text-mint">ø</span>haven
    </span>
  );
}
