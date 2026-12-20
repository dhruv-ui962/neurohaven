import { GoogleGenAI } from "@google/genai";
import type { Child } from "./types";
import { crowdLabel, noiseLabel } from "./match";

const cache = new Map<string, string>();

function describe(c: Child) {
  return `age ${c.age}; interests: ${c.interests.join(", ") || "none listed"}; noise: ${noiseLabel(
    c.noise_tolerance,
  )}; groups: ${crowdLabel(c.crowd_tolerance)}; communication: ${c.communication}; avoids: ${
    c.avoid.join(", ") || "nothing listed"
  }`;
}

function fallback(a: Child, b: Child, shared: string[]) {
  const parts: string[] = [];
  if (shared.length) parts.push(`Both kids love ${shared.slice(0, 2).join(" and ").toLowerCase()}`);
  if (Math.abs(a.noise_tolerance - b.noise_tolerance) <= 1)
    parts.push(a.noise_tolerance <= 2 ? "both do best somewhere quiet" : "both are happy with some buzz around them");
  if (Math.abs(a.age - b.age) <= 1) parts.push("they're close in age");
  if (!parts.length) return "Different personalities, but a short, calm first meetup could be a good start.";
  const s = parts.join(", ");
  return s.charAt(0).toUpperCase() + s.slice(1) + ".";
}

/**
 * One or two warm sentences on why two kids might get along.
 * Uses Gemini when GEMINI_API_KEY is set, otherwise a template. Only ages, interests
 * and sensory preferences are sent, never names or locations.
 */
export async function whyTheyMatch(a: Child, b: Child, shared: string[]) {
  const key = `${a.id}:${b.id}`;
  if (cache.has(key)) return cache.get(key)!;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallback(a, b, shared);
  try {
    const ai = new GoogleGenAI({ apiKey });
    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: `You help neurodivergent children find friends who understand them. In at most two short, warm sentences (under 40 words total), tell a parent why their child and another child might click and enjoy spending time together, and suggest one activity they could share at a meetup. Be specific, never clinical, no diagnoses, no emojis.

Their child: ${describe(a)}
Other child: ${describe(b)}`,
    });
    const text = res.text?.trim();
    if (!text) return fallback(a, b, shared);
    cache.set(key, text);
    return text;
  } catch (e) {
    console.error("Gemini error", e);
    return fallback(a, b, shared);
  }
}
