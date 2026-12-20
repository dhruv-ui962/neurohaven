import Link from "next/link";
import { notFound } from "next/navigation";
import { requireFamily } from "@/lib/data";
import type { Family } from "@/lib/types";
import { crowdLabel, noiseLabel } from "@/lib/match";
import VerificationBadge from "@/components/VerificationBadge";
import ChatBox from "./ChatBox";

export default async function Chat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, family } = await requireFamily();
  const { data: conn } = await supabase
    .from("connections")
    .select("id, status, from_family, from:families!connections_from_family_fkey(*, children(*)), to:families!connections_to_family_fkey(*, children(*))")
    .eq("id", id)
    .maybeSingle();
  if (!conn || conn.status !== "accepted") notFound();
  const other = (conn.from_family === family.id ? conn.to : conn.from) as unknown as Family;
  const kid = other.children?.[0];

  const { data: messages } = await supabase
    .from("messages")
    .select("id, body, sender_family, created_at")
    .eq("connection_id", id)
    .order("created_at");

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_280px]">
      <section className="card flex h-[70vh] flex-col">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <Link href="/connections" className="text-xs text-white/50">← All chats</Link>
            <h1 className="text-lg font-semibold">{other.parent_name}</h1>
          </div>
          <VerificationBadge level={other.verification} />
        </div>
        <ChatBox
          connectionId={id}
          myFamilyId={family.id}
          messages={messages ?? []}
          otherName={other.parent_name}
        />
      </section>
      <aside className="space-y-4">
        {kid && (
          <div className="card space-y-2 text-sm">
            <p className="font-semibold">{kid.first_name}, {kid.age}</p>
            <div className="flex flex-wrap gap-1.5">
              {kid.interests.map((i) => <span key={i} className="chip">{i}</span>)}
            </div>
            <p className="text-white/60">{noiseLabel(kid.noise_tolerance)} · {crowdLabel(kid.crowd_tolerance)}</p>
            <p className="text-white/60">{kid.communication}</p>
            {kid.avoid.length > 0 && <p className="text-white/60">Finds hard: {kid.avoid.join(", ")}</p>}
          </div>
        )}
        <Link href="/spaces" className="btn w-full">Plan a meetup together</Link>
        <p className="text-xs text-white/50">Tip: for a first meetup, pick a staffed space and keep it short. Kids play, parents talk.</p>
      </aside>
    </div>
  );
}
