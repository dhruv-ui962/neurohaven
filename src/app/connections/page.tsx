import Link from "next/link";
import { requireFamily } from "@/lib/data";
import type { Family } from "@/lib/types";
import VerificationBadge from "@/components/VerificationBadge";

export default async function Connections() {
  const { supabase, family } = await requireFamily();
  const { data: conns } = await supabase
    .from("connections")
    .select("id, status, from_family, to_family, from:families!connections_from_family_fkey(*, children(*)), to:families!connections_to_family_fkey(*, children(*))")
    .in("status", ["accepted", "pending"])
    .order("created_at", { ascending: false });

  const rows = (conns ?? []).map((c) => {
    const other = (c.from_family === family.id ? c.to : c.from) as unknown as Family;
    return { id: c.id, status: c.status, mine: c.from_family === family.id, other };
  });
  const accepted = rows.filter((r) => r.status === "accepted");
  const waiting = rows.filter((r) => r.status === "pending" && r.mine);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">Your families</h1>
      {accepted.length === 0 && (
        <div className="card text-white/60">
          No connections yet. <Link href="/matches" className="font-semibold text-brand">Find families</Link>
        </div>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        {accepted.map((r) => (
          <Link key={r.id} href={`/connections/${r.id}`} className="card flex items-center justify-between transition hover:ring-brand/40">
            <div>
              <p className="font-semibold">
                {r.other.parent_name} &amp; {r.other.children?.[0]?.first_name}, {r.other.children?.[0]?.age}
              </p>
              <p className="text-sm text-white/55">{r.other.neighbourhood}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <VerificationBadge level={r.other.verification} />
              <span className="text-sm font-semibold text-brand">Chat →</span>
            </div>
          </Link>
        ))}
      </div>
      {waiting.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-semibold text-white/60">Waiting for them to say yes</h2>
          <ul className="text-sm text-white/60">
            {waiting.map((r) => (
              <li key={r.id}>{r.other.parent_name} · {r.other.neighbourhood}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
