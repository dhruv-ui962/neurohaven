"use client";

import { startTransition, useActionState, useState } from "react";
import Link from "next/link";
import { book, type BookState } from "./actions";

export default function BookingForm({ spaceId, price, friends, verified, tomorrow }: { spaceId: string; price: number; friends: { id: string; label: string }[]; verified: boolean; tomorrow: string }) {
  const [state, action, pending] = useActionState<BookState, FormData>(book.bind(null, spaceId), {});
  const [hours, setHours] = useState(2);
  const [picked, setPicked] = useState<string[]>([]);
  const families = picked.length + 1;
  const total = price * hours;

  if (!verified) {
    return (
      <p className="rounded-2xl bg-sun/10 p-3 text-sun text-sm">
        Booking is for verified families. <Link href="/onboarding" className="font-semibold text-brand">Finish verification</Link> to book.
      </p>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        // Submit manually so React doesn't reset the fields when the server returns an error.
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="date">Date</label>
          <input id="date" name="date" type="date" className="input" min={tomorrow} defaultValue={tomorrow} required />
        </div>
        <div>
          <label className="label" htmlFor="time">Start</label>
          <input id="time" name="time" type="time" className="input" defaultValue="10:00" step={1800} required />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="hours">Hours</label>
        <select id="hours" name="hours" className="input" value={hours} onChange={(e) => setHours(Number(e.target.value))}>
          {[1, 2, 3, 4].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}
        </select>
      </div>
      <fieldset>
        <legend className="label">Invite families to split the cost</legend>
        {friends.length === 0 ? (
          <p className="text-sm text-white/55">Connect with families first and they&apos;ll show up here.</p>
        ) : (
          <div className="space-y-1.5">
            {friends.map((f) => (
              <label key={f.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="families"
                  value={f.id}
                  className="h-4 w-4 accent-[#a78bfa]"
                  onChange={(e) => setPicked((p) => (e.target.checked ? [...p, f.id] : p.filter((x) => x !== f.id)))}
                />
                {f.label}
              </label>
            ))}
          </div>
        )}
      </fieldset>
      <div className="rounded-2xl bg-brand/10 p-3 text-sm">
        <div className="flex justify-between"><span>₹{price} × {hours} hr</span><span>₹{total.toLocaleString("en-IN")}</span></div>
        <div className="flex justify-between"><span>Split between {families} famil{families > 1 ? "ies" : "y"}</span><span /></div>
        <div className="mt-1 flex justify-between text-base font-bold text-brand-light">
          <span>Your share</span><span>₹{(Math.floor(total / families) + (total % families)).toLocaleString("en-IN")}</span>
        </div>
      </div>
      {state.error && <p className="rounded-2xl bg-red-500/10 p-3 text-sm text-red-300">{state.error}</p>}
      <button className="btn w-full" disabled={pending}>{pending ? "Booking…" : "Book and send invites"}</button>
      <p className="text-center text-xs text-white/45">Demo: no real payment is taken.</p>
    </form>
  );
}
