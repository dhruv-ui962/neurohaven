"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { signUpConfirmed } from "./actions";

export default function LoginForm() {
  const params = useSearchParams();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">(params.get("mode") === "signup" ? "signup" : "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setInfo(null);
    if (mode === "signup") {
      const res = await signUpConfirmed(email, password);
      if (!res.fallback) {
        setBusy(false);
        if (res.error) return setError(res.error);
        router.push("/onboarding");
        router.refresh();
        return;
      }
    }
    const supabase = createClient();
    const { data, error } =
      mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setError(error.message);
    if (mode === "signup" && !data.session) {
      return setInfo("Check your email to confirm your account, then sign in.");
    }
    router.push(mode === "signup" ? "/onboarding" : params.get("next") || "/matches");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md">
      <form onSubmit={submit} className="card space-y-4">
        <h1 className="text-2xl font-semibold">{mode === "signup" ? "Create your family account" : "Welcome back"}</h1>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input id="password" className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="rounded-2xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
        {info && <p className="rounded-2xl bg-brand/10 p-3 text-sm text-brand-light">{info}</p>}
        <button className="btn w-full" disabled={busy}>
          {busy ? "One moment…" : mode === "signup" ? "Sign up" : "Sign in"}
        </button>
        <p className="text-center text-sm text-white/60">
          {mode === "signup" ? "Already have an account?" : "New here?"}{" "}
          <button type="button" className="font-semibold text-brand" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
            {mode === "signup" ? "Sign in" : "Create an account"}
          </button>
        </p>
      </form>
    </div>
  );
}
