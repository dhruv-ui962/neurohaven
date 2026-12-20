export default function Setup() {
  return (
    <div className="card mx-auto max-w-xl space-y-3">
      <h1 className="text-xl font-semibold">Almost there</h1>
      <p className="text-sm text-white/70">
        NeuroHaven needs its Supabase settings. In Vercel, add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
        <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> under Settings → Environment Variables, then redeploy.
      </p>
    </div>
  );
}
