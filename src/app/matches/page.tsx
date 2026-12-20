import SubmitButton from "@/components/SubmitButton";
import { Suspense } from "react";
import Link from "next/link";
import { requireFamily } from "@/lib/data";
import { rankMatches, crowdLabel, noiseLabel, type MatchResult } from "@/lib/match";
import { whyTheyMatch } from "@/lib/ai";
import type { Child, Family } from "@/lib/types";
import VerificationBadge from "@/components/VerificationBadge";
import { connect, skip } from "./actions";

export default async function Matches() {
  const { supabase, family } = await requireFamily();
  const myChild = family.children?.[0];
  if (!myChild) {
    return (
      <div className="card">
        Add your child&apos;s play profile first. <Link className="font-semibold text-brand" href="/onboarding">Set it up</Link>
      </div>
    );
  }

  const [{ data: others }, { data: conns }] = await Promise.all([
    supabase.from("families").select("*, children(*)").neq("id", family.id).returns<Family[]>(),
    supabase.from("connections").select("from_family, to_family, status"),
  ]);

  const handled = new Set<string>();
  const incoming = new Set<string>();
  for (const c of conns ?? []) {
    if (c.from_family === family.id) handled.add(c.to_family);
    else if (c.status === "accepted") handled.add(c.from_family);
    else if (c.status === "pending") incoming.add(c.from_family);
  }

  const ranked = rankMatches(family, others ?? []).filter((m) => !handled.has(m.family.id));
  const requests = ranked.filter((m) => incoming.has(m.family.id));
  const feed = ranked.filter((m) => !incoming.has(m.family.id)).slice(0, 9);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Families for you and {myChild.first_name}</h1>
        <p className="mt-1 text-white/60">
          Kids who are likely to click, and parents you can learn from. Ranked by shared interests, sensory fit, age,
          distance and what you each want to talk about. You can chat once you both say yes.
        </p>
      </div>

      {requests.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-semibold">Want to connect with you</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {requests.map((m) => (
              <MatchCard key={m.family.id} match={m} mine={myChild} incoming />
            ))}
          </div>
        </section>
      )}

      {feed.length === 0 ? (
        <div className="card text-center text-white/60">
          You&apos;ve seen everyone nearby for now. <Link className="font-semibold text-brand" href="/connections">Go to your chats</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {feed.map((m) => (
            <MatchCard key={m.family.id} match={m} mine={myChild} />
          ))}
        </div>
      )}
    </div>
  );
}

function MatchCard({ match, mine, incoming }: { match: MatchResult; mine: Child; incoming?: boolean }) {
  const kid = match.family.children![0];
  return (
    <article className="card card-hover flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-white/50">
            {match.km != null ? `${match.km} km away` : match.family.neighbourhood} · {match.family.neighbourhood}
          </p>
          <h3 className="text-lg font-semibold">
            {match.family.parent_name} &amp; {kid.first_name}, {kid.age}
          </h3>
        </div>
        <div className="text-right">
          <p className="gradient-text text-3xl font-bold">{match.score}%</p>
          <p className="text-[10px] uppercase tracking-wide text-white/40">match</p>
        </div>
      </div>
      <VerificationBadge level={match.family.verification} />
      <div className="min-h-16 rounded-2xl bg-gradient-to-br from-brand/15 to-mint/5 p-4 text-sm italic ring-1 ring-white/5 text-white/75">
        <Suspense fallback={<span className="animate-pulse text-white/40">Working out why they might click…</span>}>
          <Why a={mine} b={kid} shared={match.sharedInterests} />
        </Suspense>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {kid.interests.map((i) => (
          <span key={i} className={`chip ${match.sharedInterests.includes(i) ? "!bg-mint/15 !text-mint !ring-mint/30" : ""}`}>{i}</span>
        ))}
      </div>
      <p className="text-xs text-white/55">
        {noiseLabel(kid.noise_tolerance)} · {crowdLabel(kid.crowd_tolerance)} · {kid.communication}
      </p>
      {(match.canHelpYou.length > 0 || match.youCanHelp.length > 0) && (
        <div className="space-y-1 rounded-2xl bg-sun/[0.06] p-3 text-xs ring-1 ring-sun/15">
          <p className="font-semibold uppercase tracking-wide text-sun/80">For you, as parents</p>
          {match.canHelpYou.length > 0 && <p className="text-white/75">{match.family.parent_name} can share what worked for: <b className="text-white">{match.canHelpYou.join(", ")}</b></p>}
          {match.youCanHelp.length > 0 && <p className="text-white/75">You could help with: <b className="text-white">{match.youCanHelp.join(", ")}</b></p>}
        </div>
      )}
      {match.family.bio && <p className="text-sm text-white/70">&ldquo;{match.family.bio}&rdquo;</p>}
      <div className="mt-auto flex gap-2 pt-2">
        <form action={skip.bind(null, match.family.id)} className="flex-1">
          <SubmitButton className="btn-ghost w-full">Not now</SubmitButton>
        </form>
        <form action={connect.bind(null, match.family.id)} className="flex-1">
          <SubmitButton className="btn w-full" pendingText="Connecting">{incoming ? "Accept" : "Connect"}</SubmitButton>
        </form>
      </div>
    </article>
  );
}

async function Why({ a, b, shared }: { a: Child; b: Child; shared: string[] }) {
  return <>{await whyTheyMatch(a, b, shared)}</>;
}
