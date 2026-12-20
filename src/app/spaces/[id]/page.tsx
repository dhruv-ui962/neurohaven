import Link from "next/link";
import { notFound } from "next/navigation";
import { requireFamily } from "@/lib/data";
import type { Family, Space } from "@/lib/types";
import SpaceArt, { SensoryFacts } from "@/components/SpaceArt";
import BookingForm from "./BookingForm";

export default async function SpacePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, family } = await requireFamily();
  const { data: space } = await supabase.from("spaces").select("*").eq("id", id).maybeSingle<Space>();
  if (!space) notFound();

  const { data: conns } = await supabase
    .from("connections")
    .select("from_family, from:families!connections_from_family_fkey(id, parent_name, children(first_name)), to:families!connections_to_family_fkey(id, parent_name, children(first_name))")
    .eq("status", "accepted");
  const friends = (conns ?? []).map((c) => {
    const o = (c.from_family === family.id ? c.to : c.from) as unknown as Family;
    return { id: o.id, label: `${o.parent_name} & ${o.children?.[0]?.first_name ?? "family"}` };
  });

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <Link href="/spaces" className="text-sm text-white/50">← All spaces</Link>
        <SpaceArt space={space} className="h-56" />
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{space.name}</h1>
          <p className="text-white/60">{space.neighbourhood} · hosted by {space.host_name} · ★ {space.rating} · up to {space.capacity} people</p>
        </div>
        <SensoryFacts space={space} />
        <p className="text-white/75">{space.description}</p>
      </section>
      <aside className="card h-fit space-y-4">
        <p className="text-2xl font-bold">₹{space.price_per_hour}<span className="text-base font-normal text-white/50"> / hour</span></p>
        <BookingForm spaceId={space.id} price={space.price_per_hour} friends={friends} verified={family.verification === "verified"} tomorrow={tomorrowIST()} />
      </aside>
    </div>
  );
}

function tomorrowIST() {
  return new Date(Date.now() + 86400000 + 5.5 * 3600000).toISOString().slice(0, 10);
}
