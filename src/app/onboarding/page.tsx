import SubmitButton from "@/components/SubmitButton";
import { requireFamily } from "@/lib/data";
import { AVOID, COMMUNICATION, INTERESTS, PARENT_TOPICS } from "@/lib/types";
import { NEIGHBOURHOODS } from "@/lib/places";
import { crowdLabel, noiseLabel } from "@/lib/match";
import { saveProfile, simulateVerification } from "./actions";
import VerificationBadge from "@/components/VerificationBadge";

export default async function Onboarding() {
  const { family } = await requireFamily({ allowMissing: true });
  const child = family?.children?.[0];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">{family ? "Your family profile" : "Let's set up your family"}</h1>
        <p className="mt-1 text-white/60">
          This takes about two minutes. We use it to find kids your child is likely to click with, and parents you can learn from.
        </p>
      </div>

      {family && (
        <div className="card flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-white/60">Verification</p>
            <VerificationBadge level={family.verification} />
          </div>
          {family.verification === "pending" && (
            <form action={simulateVerification}>
              <SubmitButton className="btn-ghost text-xs" pendingText="Confirming">Demo: simulate clinician confirmation</SubmitButton>
            </form>
          )}
        </div>
      )}

      <form action={saveProfile} className="space-y-6">
        <section className="card space-y-4">
          <div>
            <h2 className="text-lg font-semibold">About you</h2>
            <p className="text-sm text-white/60">NeuroHaven connects parents too, so you can learn from people who&apos;ve been there.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="parent_name">Your first name</label>
              <input id="parent_name" name="parent_name" className="input" required defaultValue={family?.parent_name ?? ""} />
            </div>
            <div>
              <label className="label" htmlFor="neighbourhood">Neighbourhood (Bengaluru)</label>
              <select id="neighbourhood" name="neighbourhood" className="input" defaultValue={family?.neighbourhood ?? "Indiranagar"}>
                {Object.keys(NEIGHBOURHOODS).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="bio">A line about your family (optional)</label>
            <input id="bio" name="bio" className="input" maxLength={300} defaultValue={family?.bio ?? ""} placeholder="We love quiet mornings and Lego marathons." />
          </div>
          <fieldset>
            <legend className="label">I&apos;d love advice from other parents on</legend>
            <div className="flex flex-wrap gap-2">
              {PARENT_TOPICS.map((t) => (
                <Toggle key={t} name="want_to_learn" value={t} checked={family?.want_to_learn?.includes(t)} />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="label">I&apos;ve been through this and can share what worked</legend>
            <div className="flex flex-wrap gap-2">
              {PARENT_TOPICS.map((t) => (
                <Toggle key={t} name="can_share" value={t} checked={family?.can_share?.includes(t)} tone="sun" />
              ))}
            </div>
          </fieldset>
        </section>

        <section className="card space-y-5">
          <div>
            <h2 className="text-lg font-semibold">Your child&apos;s play profile</h2>
            <p className="text-sm text-white/60">No diagnosis needed here, just what helps them have a good time.</p>
          </div>
          <input type="hidden" name="child_id" value={child?.id ?? ""} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="child_name">First name or nickname</label>
              <input id="child_name" name="child_name" className="input" required defaultValue={child?.first_name ?? ""} />
            </div>
            <div>
              <label className="label" htmlFor="age">Age</label>
              <input id="age" name="age" type="number" min={1} max={18} className="input" required defaultValue={child?.age ?? 6} />
            </div>
          </div>

          <Scale name="noise" label="Noise" value={child?.noise_tolerance ?? 3} describe={noiseLabel} />
          <Scale name="crowd" label="Group size" value={child?.crowd_tolerance ?? 3} describe={crowdLabel} />

          <fieldset>
            <legend className="label">Loves</legend>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => (
                <Toggle key={i} name="interests" value={i} checked={child?.interests.includes(i)} />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="label">Finds hard</legend>
            <div className="flex flex-wrap gap-2">
              {AVOID.map((i) => (
                <Toggle key={i} name="avoid" value={i} checked={child?.avoid.includes(i)} tone="sun" />
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="communication">Communicates by</label>
              <select id="communication" name="communication" className="input" defaultValue={child?.communication ?? COMMUNICATION[0]}>
                {COMMUNICATION.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="notes">Anything else other parents should know?</label>
              <input id="notes" name="notes" className="input" defaultValue={child?.notes ?? ""} placeholder="Needs a snack break every hour" />
            </div>
          </div>
        </section>

        {(!family || family.verification === "community") && (
          <section className="card space-y-3 bg-brand/10">
            <h2 className="text-lg font-semibold">Get verified (needed to book spaces)</h2>
            <p className="text-sm text-white/70">
              To keep everyone safe, a clinician, therapist or school confirms your family directly with us. We never
              ask you to upload or store medical documents. You can chat with families while you wait.
            </p>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input type="checkbox" name="verify" defaultChecked className="h-4 w-4 accent-[#a78bfa]" />
              Request verification
            </label>
          </section>
        )}

        <SubmitButton className="btn w-full sm:w-auto" pendingText="Saving">{family ? "Save profile" : "Find my matches"}</SubmitButton>
      </form>
    </div>
  );
}

function Scale({ name, label, value, describe }: { name: string; label: string; value: number; describe: (n: number) => string }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="cursor-pointer">
            <input type="radio" name={name} value={n} defaultChecked={value === n} className="peer sr-only" />
            <span className="block rounded-2xl px-2 py-2 text-center text-xs ring-1 ring-white/10 peer-checked:bg-gradient-to-r peer-checked:from-brand peer-checked:to-mint peer-checked:text-black peer-checked:ring-transparent peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
              {describe(n)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Toggle({ name, value, checked, tone = "brand" }: { name: string; value: string; checked?: boolean; tone?: "brand" | "sun" }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" name={name} value={value} defaultChecked={checked} className="peer sr-only" />
      <span
        className={`block rounded-full px-3 py-1.5 text-sm ring-1 ring-white/10 peer-focus-visible:ring-2 peer-focus-visible:ring-brand ${
          tone === "sun" ? "peer-checked:bg-sun peer-checked:text-black peer-checked:ring-transparent" : "peer-checked:bg-gradient-to-r peer-checked:from-brand peer-checked:to-mint peer-checked:text-black peer-checked:ring-transparent"
        }`}
      >
        {value}
      </span>
    </label>
  );
}
