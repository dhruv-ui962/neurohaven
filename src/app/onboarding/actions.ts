"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { NEIGHBOURHOODS } from "@/lib/places";

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(n)));

export async function saveProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const hood = String(formData.get("neighbourhood") || "Indiranagar");
  const [lat, lng] = NEIGHBOURHOODS[hood] ?? NEIGHBOURHOODS.Indiranagar;
  const wantsVerify = formData.get("verify") === "on";

  const { data: existing } = await supabase.from("families").select("id, verification").eq("user_id", user.id).maybeSingle();

  const familyFields = {
    parent_name: String(formData.get("parent_name") || "").trim().slice(0, 60) || "Parent",
    neighbourhood: hood,
    // Small random offset so families in the same area aren't on top of each other.
    lat: lat + (Math.random() - 0.5) * 0.01,
    lng: lng + (Math.random() - 0.5) * 0.01,
    bio: String(formData.get("bio") || "").trim().slice(0, 300) || null,
  };

  let familyId = existing?.id as string | undefined;
  if (familyId) {
    const verification =
      existing!.verification === "community" && wantsVerify ? "pending" : existing!.verification;
    const { error } = await supabase.from("families").update({ ...familyFields, verification }).eq("id", familyId);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase
      .from("families")
      .insert({ ...familyFields, user_id: user.id, verification: wantsVerify ? "pending" : "community" })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    familyId = data.id;
  }

  const child = {
    family_id: familyId,
    first_name: String(formData.get("child_name") || "").trim().slice(0, 40) || "My kid",
    age: clamp(Number(formData.get("age") || 6), 1, 18),
    noise_tolerance: clamp(Number(formData.get("noise") || 3), 1, 5),
    crowd_tolerance: clamp(Number(formData.get("crowd") || 3), 1, 5),
    interests: formData.getAll("interests").map(String).slice(0, 10),
    communication: String(formData.get("communication") || "Speaks fluently"),
    avoid: formData.getAll("avoid").map(String).slice(0, 10),
    notes: String(formData.get("notes") || "").trim().slice(0, 500) || null,
  };
  const childId = String(formData.get("child_id") || "");
  const { error: cErr } = childId
    ? await supabase.from("children").update(child).eq("id", childId)
    : await supabase.from("children").insert(child);
  if (cErr) throw new Error(cErr.message);

  revalidatePath("/", "layout");
  redirect("/matches");
}

/** Demo only: pretends a clinician confirmed the family. A real version would call a verification partner. */
export async function simulateVerification() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("families").update({ verification: "verified" }).eq("user_id", user.id);
  revalidatePath("/", "layout");
}
