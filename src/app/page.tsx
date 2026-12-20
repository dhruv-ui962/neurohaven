import Link from "next/link";

const steps = [
  ["Tell us about your kid", "Not a diagnosis. A sensory and play profile: what they love, what's too much, how they communicate."],
  ["Meet families who get it", "We match you with nearby families whose kids are likely to click, and explain why."],
  ["Book a calm space together", "Sensory rooms, gardens and studios rated for noise and lighting. The cost splits automatically."],
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 pt-6 md:grid-cols-2">
        <div className="space-y-6">
          <span className="chip">For parents of neurodivergent kids</span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Playdates where your kid can <span className="text-brand">actually relax.</span>
          </h1>
          <p className="text-lg text-black/70">
            NeuroHaven matches you with families nearby whose kids share your child&apos;s interests and sensory needs,
            then helps you book a quiet, private space together and split the cost.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/login?mode=signup" className="btn">Find your families</Link>
            <Link href="/login" className="btn-ghost">I have an account</Link>
          </div>
        </div>
        <div className="card space-y-4 bg-gradient-to-br from-white to-brand-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-black/50">92% match · 1.2 km away</p>
              <p className="text-xl font-semibold">Meera &amp; Kabir, 7</p>
            </div>
            <span className="chip">Verified family</span>
          </div>
          <p className="rounded-xl bg-white p-3 text-sm italic text-black/70">
            &ldquo;Both kids love trains and do best in small, quiet groups. A Lego train-building afternoon could be a
            great first playdate.&rdquo;
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="chip">Trains &amp; vehicles</span>
            <span className="chip">Lego &amp; building</span>
            <span className="chip">Prefers calm</span>
          </div>
          <div className="rounded-xl bg-white p-3 text-sm">
            <p className="font-medium">The Quiet Room at Sunbeam Therapy</p>
            <p className="text-black/60">Sat 10–12 · ₹1,800 total · <b>₹600 each</b> for 3 families</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <div key={t} className="card">
            <p className="mb-2 text-sm font-semibold text-brand">Step {i + 1}</p>
            <h3 className="mb-1 font-semibold">{t}</h3>
            <p className="text-sm text-black/70">{d}</p>
          </div>
        ))}
      </section>

      <section className="card space-y-2 bg-brand-soft/60">
        <h2 className="font-semibold">Privacy and safety first</h2>
        <p className="text-sm text-black/70">
          We never store medical documents. Families become <b>Verified</b> when a clinician, therapist or school
          confirms it, and only verified families can book spaces. Children&apos;s photos and exact locations are never
          shown, and the AI only sees ages, interests and sensory preferences.
        </p>
      </section>
    </div>
  );
}
