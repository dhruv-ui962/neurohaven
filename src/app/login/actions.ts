"use server";

import { createClient as createAdmin } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Creates an account that's confirmed straight away, so demo sign-ups never wait on (or send) an email.
 * Uses the server-only SUPABASE_SECRET_KEY. Returns { fallback: true } when it isn't set, and the
 * browser then uses the normal sign-up flow instead.
 */
export async function signUpConfirmed(email: string, password: string): Promise<{ error?: string; fallback?: boolean }> {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) return { fallback: true };
  if (!email || password.length < 6) return { error: "Enter an email and a password of at least 6 characters." };

  const admin = createAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL!, secret, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) return { error: /already/i.test(error.message) ? "That email already has an account. Try signing in." : error.message };

  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  if (signInError) return { error: signInError.message };
  return {};
}
