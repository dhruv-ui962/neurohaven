import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import type { Family } from "./types";

/** Returns the signed-in user's family (with children), redirecting if not signed in / not onboarded. */
export async function requireFamily(opts: { allowMissing?: boolean } = {}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: family } = await supabase
    .from("families")
    .select("*, children(*)")
    .eq("user_id", user.id)
    .maybeSingle<Family>();
  if (!family && !opts.allowMissing) redirect("/onboarding");
  return { supabase, user, family: family as Family };
}
