"use server";

import { revalidatePath } from "next/cache";
import { GoogleGenAI } from "@google/genai";
import { requireFamily } from "@/lib/data";
import type { Family } from "@/lib/types";

const CANNED = [
  "That sounds lovely! Saturday mornings usually work best for us, before it gets busy.",
  "Yes, a quiet place would be perfect. Have you seen any of the spaces on the Spaces tab?",
  "We'd love that. Short and calm is best for a first meetup, maybe an hour or so?",
  "Ha, same here! Happy to split a room so the kids have the place to themselves.",
];

export async function sendMessage(connectionId: string, formData: FormData) {
  const body = String(formData.get("body") || "").trim().slice(0, 2000);
  if (!body) return;
  const { supabase, family } = await requireFamily();
  const { error } = await supabase.from("messages").insert({ connection_id: connectionId, sender_family: family.id, body });
  if (error) throw new Error(error.message);

  // Demo families reply so the demo feels alive.
  const { data: conn } = await supabase
    .from("connections")
    .select("from_family, to_family, from:families!connections_from_family_fkey(*, children(*)), to:families!connections_to_family_fkey(*, children(*))")
    .eq("id", connectionId)
    .single();
  const other = (conn?.from_family === family.id ? conn?.to : conn?.from) as unknown as Family | undefined;
  if (other?.is_demo) {
    const reply = await demoReply(other, body);
    await supabase.rpc("demo_reply", { c: connectionId, reply });
  }
  revalidatePath(`/connections/${connectionId}`);
}

async function demoReply(other: Family, incoming: string) {
  const fallback = CANNED[Math.floor(Math.random() * CANNED.length)];
  if (!process.env.GEMINI_API_KEY) return fallback;
  try {
    const kid = other.children?.[0];
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: `You are ${other.parent_name}, a friendly parent in ${other.neighbourhood}, Bengaluru, chatting in NeuroHaven, an app where families of neurodivergent kids meet up so the kids can make friends and the parents can swap advice. You can share what worked for you: ${(other.can_share ?? []).join(", ") || "everyday routines"}. Your child ${kid?.first_name ?? ""} is ${kid?.age ?? ""}, loves ${kid?.interests.join(", ")}, and finds these hard: ${kid?.avoid.join(", ")}. Reply to this message in one or two short, warm, casual sentences, like a real text. No emojis.\n\nMessage: ${incoming}`,
    });
    return res.text?.trim() || fallback;
  } catch {
    return fallback;
  }
}
