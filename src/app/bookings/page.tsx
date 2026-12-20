import SubmitButton from "@/components/SubmitButton";
import Link from "next/link";
import { requireFamily } from "@/lib/data";
import { payShare, review } from "./actions";

type Row = {
  id: string;
  starts_at: string;
  hours: number;
  total_price: number;
  organiser_family: string;
  space: { id: string; name: string; neighbourhood: string };
  shares: { family_id: string; share: number; paid: boolean; family: { parent_name: string } }[];
  reviews: { family_id: string; space_rating: number }[];
};

const fmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export default async function Bookings({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const { new: fresh } = await searchParams;
  const { supabase, family } = await requireFamily();
  const { data } = await supabase
    .from("bookings")
    .select("id, starts_at, hours, total_price, organiser_family, space:spaces(id, name, neighbourhood), shares:booking_families(family_id, share, paid, family:families(parent_name)), reviews(family_id, space_rating)")
    .eq("status", "confirmed")
    .order("starts_at");
  const rows = (data ?? []) as unknown as Row[];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">Your playdates</h1>
      {fresh && <p className="card bg-brand/10 text-brand-light">Booked! Your families have been invited and their shares are on the way.</p>}
      {rows.length === 0 && (
        <div className="card text-white/60">
          Nothing booked yet. <Link className="font-semibold text-brand" href="/spaces">Browse spaces</Link>
        </div>
      )}
      <div className="space-y-4">
        {rows.map((b) => {
          const mine = b.shares.find((s) => s.family_id === family.id);
          const paidTotal = b.shares.filter((s) => s.paid).reduce((a, s) => a + s.share, 0);
          const myReview = b.reviews.find((r) => r.family_id === family.id);
          const past = isPast(b.starts_at);
          return (
            <article key={b.id} className={`card space-y-3 ${b.id === fresh ? "ring-2 ring-brand" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Link href={`/spaces/${b.space.id}`} className="text-lg font-semibold hover:text-brand">{b.space.name}</Link>
                  <p className="text-sm text-white/60">{fmt.format(new Date(b.starts_at))} · {b.hours} hr · {b.space.neighbourhood}</p>
                </div>
                <p className="text-right text-sm">
                  <span className="font-semibold">₹{paidTotal.toLocaleString("en-IN")}</span> of ₹{b.total_price.toLocaleString("en-IN")} paid
                </p>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full bg-gradient-to-r from-brand to-mint transition-all duration-700" style={{ width: `${(paidTotal / b.total_price) * 100}%` }} />
              </div>
              <ul className="grid gap-1 text-sm sm:grid-cols-2">
                {b.shares.map((s) => (
                  <li key={s.family_id} className="flex justify-between rounded-lg bg-white/[0.04] px-3 py-1.5">
                    <span>{s.family_id === family.id ? "You" : s.family.parent_name}{s.family_id === b.organiser_family && " (organiser)"}</span>
                    <span className={s.paid ? "text-brand" : "text-white/50"}>₹{s.share} {s.paid ? "✓ paid" : "pending"}</span>
                  </li>
                ))}
              </ul>
              {mine && !mine.paid && (
                <form action={payShare.bind(null, b.id)}>
                  <SubmitButton pendingText="Paying">Pay my share · ₹{mine.share} (demo)</SubmitButton>
                </form>
              )}
              {past && !myReview && (
                <form action={review.bind(null, b.id)} className="flex flex-wrap items-end gap-3 border-t border-white/10 pt-3">
                  <div>
                    <label className="label" htmlFor={`r-${b.id}`}>How was the space?</label>
                    <select id={`r-${b.id}`} name="rating" className="input" defaultValue="5">
                      {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}
                    </select>
                  </div>
                  <label className="flex items-center gap-2 pb-2.5 text-sm">
                    <input type="checkbox" name="again" defaultChecked className="h-4 w-4 accent-[#a78bfa]" /> Would meet these families again
                  </label>
                  <input name="notes" className="input flex-1" placeholder="Anything other parents should know?" />
                  <SubmitButton pendingText="Saving">Save review</SubmitButton>
                </form>
              )}
              {myReview && <p className="text-sm text-white/55">You rated this {"★".repeat(myReview.space_rating)}</p>}
            </article>
          );
        })}
      </div>
      <form action="/auth/signout" method="post" className="pt-8">
        <button className="text-sm text-white/50 underline">Sign out</button>
      </form>
    </div>
  );
}

function isPast(iso: string) {
  return new Date(iso).getTime() < Date.now();
}
