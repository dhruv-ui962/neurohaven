import type { Space } from "@/lib/types";

const PALETTES = [
  "from-teal-200 to-emerald-100",
  "from-amber-200 to-orange-100",
  "from-sky-200 to-indigo-100",
  "from-rose-200 to-pink-100",
  "from-lime-200 to-green-100",
];

export default function SpaceArt({ space, className = "" }: { space: Space; className?: string }) {
  const idx = space.name.length % PALETTES.length;
  const icon = space.sensory_tools ? "◎" : space.fenced ? "❀" : "⌂";
  return (
    <div className={`grid place-items-center rounded-xl bg-gradient-to-br ${PALETTES[idx]} ${className}`}>
      <span className="text-4xl text-black/30">{icon}</span>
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
