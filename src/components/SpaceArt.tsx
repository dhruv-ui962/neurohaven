import type { Space } from "@/lib/types";

const PALETTES = [
  "from-violet-500/40 via-fuchsia-500/20 to-transparent",
  "from-teal-400/40 via-cyan-500/20 to-transparent",
  "from-indigo-500/40 via-violet-500/20 to-transparent",
  "from-rose-400/30 via-orange-300/20 to-transparent",
  "from-emerald-400/30 via-teal-500/20 to-transparent",
];

export default function SpaceArt({ space, className = "" }: { space: Space; className?: string }) {
  const idx = space.name.length % PALETTES.length;
  const icon = space.sensory_tools ? "◎" : space.fenced ? "❀" : "⌂";
  return (
    <div className={`grid place-items-center rounded-2xl bg-gradient-to-br ring-1 ring-white/10 ${PALETTES[idx]} ${className}`}>
      <span className="text-4xl text-white/40">{icon}</span>
    </div>
  );
}

export function SensoryFacts({ space }: { space: Space }) {
  const facts = [
    `Noise ${["", "very quiet", "quiet", "moderate", "lively", "loud"][space.noise_level]}`,
    `${space.lighting[0].toUpperCase()}${space.lighting.slice(1)} lighting`,
    space.quiet_corner && "Quiet corner",
    space.fenced && "Fenced / secure",
    space.sensory_tools && "Sensory equipment",
  ].filter(Boolean) as string[];
  return (
    <div className="flex flex-wrap gap-1.5">
      {facts.map((f) => <span key={f} className="chip">{f}</span>)}
    </div>
  );
}
