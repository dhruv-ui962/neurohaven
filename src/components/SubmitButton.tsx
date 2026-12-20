"use client";

import { useFormStatus } from "react-dom";

/** A submit button that shows it's working, so taps never feel ignored. */
export default function SubmitButton({ children, pendingText, className = "btn" }: { children: React.ReactNode; pendingText?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} disabled={pending} aria-busy={pending}>
      {pending && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />}
      {pending ? (pendingText ?? children) : children}
    </button>
  );
}
