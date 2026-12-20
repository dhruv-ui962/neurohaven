import type { Verification } from "@/lib/types";

export default function VerificationBadge({ level }: { level: Verification }) {
  if (level === "verified")
    return <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">✓ Verified family</span>;
  if (level === "pending")
    return <span className="inline-flex rounded-full bg-sun/30 px-2.5 py-0.5 text-xs font-semibold text-black/70">Verification pending</span>;
  return <span className="inline-flex rounded-full bg-black/5 px-2.5 py-0.5 text-xs font-semibold text-black/60">Community member</span>;
}
