"use server";

import { revalidatePath } from "next/cache";
import { requireFamily } from "@/lib/data";

export async function connect(otherId: string) {
  const { supabase, family } = await requireFamily();
  const { data: other } = await supabase.from("families").select("id, is_demo").eq("id", otherId).single();
  if (!other) return;

  // If they already asked to connect with us, accept their request.
  const { data: incoming } = await supabase
    .from("connections")
    .select("id")
    .eq("from_family", otherId)
    .eq("to_family", family.id)
    .maybeSingle();

  if (incoming) {
    await supabase.from("connections").update({ status: "accepted" }).eq("id", incoming.id);
  } else {
    // Demo families always say yes so the demo flows end to end.
    await supabase
      .from("connections")
      .upsert(
        { from_family: family.id, to_family: otherId, status: other.is_demo ? "accepted" : "pending" },
        { onConflict: "from_family,to_family" },
      );
  }
  revalidatePath("/matches");
  revalidatePath("/connections");
}

export async function skip(otherId: string) {
  const { supabase, family } = await requireFamily();
  await supabase
    .from("connections")
    .upsert({ from_family: family.id, to_family: otherId, status: "skipped" }, { onConflict: "from_family,to_family" });
  revalidatePath("/matches");
}
