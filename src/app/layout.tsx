import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { LogoMark, Wordmark } from "@/components/Logo";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "NeuroHaven: where neurodivergent families find their people",
  description:
    "Neurodivergent kids meet friends who understand them, and their parents learn from parents who have been there, in calm, sensory-friendly spaces.",
};

async function Nav() {
  let signedIn = false;
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    signedIn = Boolean(data?.claims?.sub);
  }
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full bg-white/[0.04] px-4 py-2.5 ring-1 ring-white/10 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <LogoMark className="h-7 w-7" />
          <Wordmark className="text-sm" />
        </Link>
        {signedIn ? (
          <div className="flex items-center gap-1 text-sm font-medium sm:gap-3">
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/matches">Matches</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/connections">Chats</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/spaces">Spaces</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/bookings">Meetups</Link>
            <Link className="hidden rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white sm:inline" href="/onboarding">Profile</Link>
          </div>
        ) : (
          <Link href="/login" className="btn">Sign in</Link>
        )}
      </nav>
    </header>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col overflow-x-hidden">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(40rem_30rem_at_0%_0%,rgba(167,139,250,0.14),transparent),radial-gradient(36rem_28rem_at_100%_40%,rgba(94,234,212,0.07),transparent),radial-gradient(30rem_24rem_at_40%_100%,rgba(217,70,239,0.06),transparent)]" />
        </div>
        <Nav />
        <main className="flex-1 pt-24">{children}</main>
        <footer className="py-8 text-center text-xs text-white/30">
          NeuroHaven · built for GenHacks 2026 · demo data only
        </footer>
      </body>
    </html>
  );
}
