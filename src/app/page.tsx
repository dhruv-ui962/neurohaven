import Link from "next/link";
import { WaveField, WaveDivider } from "@/components/Waves";
import { Reveal, ScrollWords } from "@/components/Motion";
import { LogoMark, Wordmark } from "@/components/Logo";

const steps = [
  ["Build your family profile", "Your child's play and sensory profile (what they love, what's too much, how they communicate), plus what you'd like advice on and what you can share as a parent."],
  ["Meet families who fit", "We match you with nearby families whose kids are likely to click and whose parents can help with what you're facing, and explain why in plain words."],
  ["Meet up somewhere calm", "Book a sensory-friendly room, garden or studio together and split the cost. The kids connect at their own pace while the parents talk."],
];

const parentTopics = ["Managing meltdowns", "School & IEP support", "Sleep routines", "Therapies (OT, speech)", "Picky eating", "The diagnosis journey"];

export default function Home() {
  return (
    // Break out of the page container so the waves run edge to edge.
    <div className="relative left-1/2 -mt-24 w-screen -translate-x-1/2">
      {/* 1. Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden">
        <WaveField />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,7,11,0.55),transparent_65%)]" />
        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <div className="flex items-center gap-4 md:gap-6">
            <LogoMark className="h-14 w-14 md:h-24 md:w-24" />
            <Wordmark className="text-4xl text-[#f4f1ff] md:text-7xl" />
          </div>
          <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
            Where neurodivergent kids find friends who truly get them, and their parents find people who&apos;ve been there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/login?mode=signup" className="btn">Find your families</Link>
            <Link href="/login" className="btn-ghost bg-black/40">I have an account</Link>
          </div>
        </div>
        <a href="#story" aria-label="Scroll down" className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 [animation:bob_2.4s_ease-in-out_infinite]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
        </a>
      </section>

      {/* 2. The problem, lit word by word */}
      <section id="story" className="mx-auto max-w-4xl px-6 py-32 md:py-48">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-mint/80">Why NeuroHaven</p>
        <ScrollWords
          className="font-display text-3xl leading-snug md:text-5xl"
          text="Neurodivergent kids often connect most easily with other neurodivergent kids. Their parents often learn the most from parents walking the same road. But these families rarely find each other. Parks are loud, groups are judgemental, and advice online is generic. NeuroHaven brings them together, in person, somewhere calm."
        />
      </section>

      {/* 3. Why it works: two pillars */}
      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-24 md:grid-cols-2">
        <Reveal>
          <div className="card h-full space-y-4 [animation:none]">
            <p className="text-sm uppercase tracking-[0.3em] text-mint/80">For kids</p>
            <h2 className="font-display text-3xl leading-tight">Friends who speak their language.</h2>
            <p className="text-white/70">
              Research suggests that autistic people communicate and build rapport with each other just as well as
              non-autistic people do with each other. Often the struggle isn&apos;t the child, it&apos;s the mismatch.
              With peers who think like them, kids can be themselves without masking.
            </p>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7545656/"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm text-brand-light underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
            >
              Crompton et al., 2020, Autism journal ↗
            </a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="card h-full space-y-4 [animation:none]">
            <p className="text-sm uppercase tracking-[0.3em] text-sun/80">For parents</p>
            <h2 className="font-display text-3xl leading-tight">Advice from parents who&apos;ve lived it.</h2>
            <p className="text-white/70">
              Tell us what you&apos;d love help with and what you&apos;ve figured out. We match you with parents who
              can share what actually worked, so you leave every meetup with ideas, not just tired kids.
            </p>
            <div className="flex flex-wrap gap-2">
              {parentTopics.map((t) => (
                <span key={t} className="inline-flex rounded-full bg-sun/10 px-3 py-1 text-xs font-medium text-sun ring-1 ring-sun/20">{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <WaveDivider />

      {/* 4. How it works */}
      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:py-32">
        <div className="md:sticky md:top-32 md:h-fit">
          <Reveal>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-mint/80">How it works</p>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              From strangers to <span className="gradient-text">kindred</span> families.
            </h2>
          </Reveal>
        </div>
        <div className="space-y-6">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="card card-hover flex gap-5 [animation:none]">
                <span className="font-display text-4xl text-white/20">0{i + 1}</span>
                <div>
                  <h3 className="mb-1 text-xl font-semibold">{t}</h3>
                  <p className="text-white/65">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Product preview */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(167,139,250,0.18),transparent_60%),radial-gradient(ellipse_at_80%_60%,rgba(94,234,212,0.12),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-2">
          <Reveal>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-mint/80">Matching</p>
            <h2 className="font-display text-4xl leading-tight">Matched on the kids and the parents.</h2>
            <p className="mt-4 text-white/65">
              For kids: shared interests, noise and crowd tolerance, and age. For parents: who can help with what
              you&apos;re facing right now. Our AI explains in one warm sentence why two kids might click. It only
              sees interests and sensory preferences, never names or locations.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="card space-y-4 [animation:none]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/50">1.2 km away · Indiranagar</p>
                  <p className="text-xl font-semibold">Meera &amp; Kabir, 7</p>
                </div>
                <p className="gradient-text text-4xl font-bold">92%</p>
              </div>
              <p className="rounded-2xl bg-gradient-to-br from-brand/15 to-mint/5 p-4 text-sm italic text-white/80 ring-1 ring-white/5">
                &ldquo;Both kids love trains and do best in small, quiet groups. Building a Lego railway together could
                be an easy way to connect.&rdquo;
              </p>
              <div className="space-y-1 rounded-2xl bg-sun/[0.06] p-3 text-xs ring-1 ring-sun/15">
                <p className="font-semibold uppercase tracking-wide text-sun/80">For you, as parents</p>
                <p className="text-white/75">Meera can share what worked for: <b className="text-white">Managing meltdowns, School &amp; IEP support</b></p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="chip">Trains &amp; vehicles</span>
                <span className="chip">Lego &amp; building</span>
                <span className="chip">Prefers calm</span>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="relative mx-auto mt-24 grid max-w-5xl items-center gap-10 px-6 md:grid-cols-2">
          <Reveal className="md:order-2">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-mint/80">Spaces</p>
            <h2 className="font-display text-4xl leading-tight">Meet somewhere calm.</h2>
            <p className="mt-4 text-white/65">
              Loud parks and crowded play centres make first meetings hard. Book a therapy room after hours, a private
              garden or a quiet studio, each rated for noise, lighting, quiet corners and fencing. Invite your matched
              families and the cost splits itself.
            </p>
          </Reveal>
          <Reveal delay={150} className="md:order-1">
            <div className="card space-y-4 [animation:none]">
              <div className="h-28 rounded-2xl bg-gradient-to-br from-violet-500/40 via-fuchsia-500/20 to-transparent ring-1 ring-white/10" />
              <div>
                <p className="font-semibold">The Quiet Room at Sunbeam Therapy</p>
                <p className="text-sm text-white/55">Sat 10–12 · ₹1,800 total</p>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand to-mint" />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">2 of 3 families paid</span>
                <span className="font-semibold text-mint">₹600 each</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WaveDivider flip />

      {/* 5. Privacy */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-mint/80">Privacy and safety</p>
          <h2 className="font-display text-3xl leading-tight md:text-4xl">We never store medical documents.</h2>
          <p className="mt-6 text-lg text-white/65">
            Families become <b className="text-white">Verified</b> when a clinician, therapist or school confirms it
            directly. Only verified families can book spaces. Children&apos;s photos and exact locations are never
            shown. And if your device asks for reduced motion, NeuroHaven calms down too.
          </p>
        </Reveal>
      </section>

      {/* 6. Closing call to action, waves rising again */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <WaveField variant="outro" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,7,11,0.6),transparent_70%)]" />
        <Reveal className="relative z-10 px-6 text-center">
          <h2 className="font-display text-4xl md:text-6xl">Find your people.</h2>
          <p className="mt-4 text-white/75">For your kid, a friend who gets them. For you, a parent who&apos;s been there.</p>
          <Link href="/login?mode=signup" className="btn mt-8">Get started</Link>
        </Reveal>
      </section>
    </div>
  );
}
