"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireFamily } from "@/lib/data";

export type BookState = { error?: string };

export async function book(spaceId: string, _prev: BookState, formData: FormData): Promise<BookState> {
  const { supabase, family } = await requireFamily();
  if (family.verification !== "verified") {
    return { error: "Only verified families can book spaces. Finish verification on your Profile page first." };
  }
  const { data: space } = await supabase.from("spaces").select("price_per_hour, capacity").eq("id", spaceId).single();
  if (!space) return { error: "That space no longer exists." };

  const date = String(formData.get("date") || "");
  const time = String(formData.get("time") || "10:00");
  const hours = Math.max(1, Math.min(6, Number(formData.get("hours") || 2)));
  const startsAt = new Date(`${date}T${time}:00+05:30`);
  if (!date || isNaN(startsAt.getTime()) || startsAt.getTime() < Date.now()) {
    return { error: "Pick a date and time in the future." };
  }

  // Only families you're connected with can be invited.
  const invited = formData.getAll("families").map(String);
  const { data: conns } = await supabase
    .from("connections")
    .select("from_family, to_family")
    .eq("status", "accepted");
  const allowed = new Set((conns ?? []).map((c) => (c.from_family === family.id ? c.to_family : c.from_family)));
  const guests = invited.filter((id) => allowed.has(id));
  const all = [family.id, ...guests];

  const total = space.price_per_hour * hours;
  const base = Math.floor(total / all.length);
  const remainder = total - base * all.length; // organiser covers the odd rupees

  // Generate the id here: reading the new row back in the same request isn't allowed by the
  // booking visibility rule until its share rows exist.
  const booking = { id: crypto.randomUUID() };
  const { error } = await supabase
    .from("bookings")
    .insert({ id: booking.id, space_id: spaceId, organiser_family: family.id, starts_at: startsAt.toISOString(), hours, total_price: total });
  if (error) return { error: error.message };

  // Demo families pay instantly so the demo shows the split completing.
  const { data: demo } = await supabase.from("families").select("id").in("id", guests).eq("is_demo", true);
  const demoIds = new Set((demo ?? []).map((d) => d.id));
  const { error: sErr } = await supabase.from("booking_families").insert(
    all.map((id, i) => ({
      booking_id: booking.id,
      family_id: id,
      share: base + (i === 0 ? remainder : 0),
      paid: demoIds.has(id),
    })),
  );
  if (sErr) return { error: sErr.message };

  revalidatePath("/bookings");
  redirect(`/bookings?new=${booking.id}`);
}
