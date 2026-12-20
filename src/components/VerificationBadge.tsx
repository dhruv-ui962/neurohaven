import type { Verification } from "@/lib/types";

export default function VerificationBadge({ level }: { level: Verification }) {
  if (level === "verified")
    return <span className="inline-flex items-center gap-1 rounded-full bg-mint/10 px-2.5 py-0.5 text-xs font-semibold text-mint ring-1 ring-mint/25">✓ Verified family</span>;
  if (level === "pending")
    return <span className="inline-flex rounded-full bg-sun/15 px-2.5 py-0.5 text-xs font-semibold text-sun">Verification pending</span>;
  return <span className="inline-flex rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-semibold text-white/60">Community member</span>;
}
