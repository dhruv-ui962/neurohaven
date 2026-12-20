import Link from "next/link";
import { requireFamily } from "@/lib/data";
import { distanceKm } from "@/lib/match";
import type { Space } from "@/lib/types";
import SpaceArt, { SensoryFacts } from "@/components/SpaceArt";

type Search = { quiet?: string; fenced?: string; tools?: string; corner?: string };

export default async function Spaces({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const { supabase, family } = await requireFamily();
  let query = supabase.from("spaces").select("*");
  if (sp.quiet) query = query.lte("noise_level", 2);
  if (sp.fenced) query = query.eq("fenced", true);
  if (sp.tools) query = query.eq("sensory_tools", true);
  if (sp.corner) query = query.eq("quiet_corner", true);
  const { data } = await query.returns<Space[]>();
  const spaces = (data ?? [])
    .map((s) => ({ s, km: distanceKm(family, s) }))
    .sort((a, b) => (a.km ?? 99) - (b.km ?? 99));

  const filters: [keyof Search, string][] = [
    ["quiet", "Quiet only"],
    ["corner", "Has a quiet corner"],
    ["fenced", "Fenced / secure"],
    ["tools", "Sensory equipment"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Sensory-friendly spaces</h1>
        <p className="mt-1 text-white/60">Private bookings only, so your group has the place to itself. Split the cost with your families.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map(([k, label]) => {
          const next = new URLSearchParams(sp as Record<string, string>);
          if (sp[k]) next.delete(k);
          else next.set(k, "1");
          return (
            <Link key={k} href={`/spaces?${next}`} className={`rounded-full px-3 py-1.5 text-sm ring-1 ring-white/10 ${sp[k] ? "bg-gradient-to-r from-brand to-mint text-black" : "bg-white/[0.04] hover:bg-white/10"}`}>
              {label}
            </Link>
          );
        })}
      </div>
      {spaces.length === 0 && <p className="card text-white/60">No spaces match those filters.</p>}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {spaces.map(({ s, km }) => (
          <Link key={s.id} href={`/spaces/${s.id}`} className="card flex flex-col gap-3 transition hover:ring-brand/40">
            <SpaceArt space={s} className="h-32" />
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold leading-snug">{s.name}</h3>
                <p className="text-xs text-white/55">{s.neighbourhood}{km != null && ` · ${km.toFixed(1)} km`} · ★ {s.rating}</p>
              </div>
              <p className="whitespace-nowrap text-sm font-semibold">₹{s.price_per_hour}<span className="font-normal text-white/50">/hr</span></p>
            </div>
            <SensoryFacts space={s} />
          </Link>
        ))}
      </div>
    </div>
  );
}
