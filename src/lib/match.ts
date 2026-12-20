import type { Child, Family } from "./types";

export function distanceKm(a: { lat: number | null; lng: number | null }, b: { lat: number | null; lng: number | null }) {
  if (a.lat == null || a.lng == null || b.lat == null || b.lng == null) return null;
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export type MatchResult = {
  family: Family;
  score: number;
  sharedInterests: string[];
  /** Topics they've lived through that you want to learn about. */
  canHelpYou: string[];
  /** Topics you could help them with. */
  youCanHelp: string[];
  km: number | null;
  breakdown: { interests: number; sensory: number; age: number; distance: number; parents: number };
};

function childScore(a: Child, b: Child) {
  const setA = new Set(a.interests);
  const shared = b.interests.filter((i) => setA.has(i));
  const union = new Set([...a.interests, ...b.interests]).size || 1;
  const interests = (shared.length / union) * 40 + Math.min(shared.length, 2) * 5; // max ~50
  const sensory = Math.max(
    0,
    25 - Math.abs(a.noise_tolerance - b.noise_tolerance) * 5 - Math.abs(a.crowd_tolerance - b.crowd_tolerance) * 3,
  );
  const age = Math.max(0, 15 - Math.abs(a.age - b.age) * 4);
  return { interests, sensory, age, shared };
}

/** Score how well two families might get along, 0–100. */
export function scoreFamilies(me: Family, other: Family): MatchResult {
  const km = distanceKm(me, other);
  const distance = km == null ? 5 : Math.max(0, 10 - km);
  let best = { interests: 0, sensory: 0, age: 0, shared: [] as string[] };
  for (const a of me.children ?? []) {
    for (const b of other.children ?? []) {
      const s = childScore(a, b);
      if (s.interests + s.sensory + s.age > best.interests + best.sensory + best.age) best = s;
    }
  }
  const canHelpYou = (other.can_share ?? []).filter((t) => (me.want_to_learn ?? []).includes(t));
  const youCanHelp = (me.can_share ?? []).filter((t) => (other.want_to_learn ?? []).includes(t));
  const parents = Math.min(15, canHelpYou.length * 6 + youCanHelp.length * 3);
  // Kids' fit is weighted most; the parents' side adds up to 15 points.
  const score = Math.round(Math.min(99, (best.interests + best.sensory + best.age) * 0.85 + distance + parents));
  return {
    family: other,
    score,
    sharedInterests: best.shared,
    canHelpYou,
    youCanHelp,
    km: km == null ? null : Math.round(km * 10) / 10,
    breakdown: {
      interests: Math.round(best.interests),
      sensory: Math.round(best.sensory),
      age: Math.round(best.age),
      distance: Math.round(distance),
      parents,
    },
  };
}

export function rankMatches(me: Family, others: Family[]) {
  return others
    .filter((f) => f.id !== me.id && (f.children?.length ?? 0) > 0)
    .map((f) => scoreFamilies(me, f))
    .sort((a, b) => b.score - a.score);
}

export function noiseLabel(n: number) {
  return ["", "Needs quiet", "Prefers calm", "Some noise OK", "Likes lively", "Loves noise"][n] ?? "";
}
export function crowdLabel(n: number) {
  return ["", "One friend at a time", "Small groups", "A few kids", "Groups OK", "Big groups fine"][n] ?? "";
}
