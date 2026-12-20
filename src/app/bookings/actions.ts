"use server";

import { revalidatePath } from "next/cache";
import { requireFamily } from "@/lib/data";

export async function payShare(bookingId: string) {
  const { supabase, family } = await requireFamily();
  await supabase.from("booking_families").update({ paid: true }).eq("booking_id", bookingId).eq("family_id", family.id);
  revalidatePath("/bookings");
}

export async function review(bookingId: string, formData: FormData) {
  const { supabase, family } = await requireFamily();
  const rating = Math.max(1, Math.min(5, Number(formData.get("rating") || 5)));
  await supabase.from("reviews").upsert(
    {
      booking_id: bookingId,
      family_id: family.id,
      space_rating: rating,
      would_meet_again: formData.get("again") === "on",
      notes: String(formData.get("notes") || "").slice(0, 500) || null,
    },
    { onConflict: "booking_id,family_id" },
  );
  revalidatePath("/bookings");
}
