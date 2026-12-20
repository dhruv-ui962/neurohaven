import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { LogoMark, Wordmark } from "@/components/Logo";
import { ScrollVar } from "@/components/Motion";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "NeuroHaven: playdates that fit your kid",
  description:
    "Match with families of neurodivergent kids nearby and book sensory-friendly spaces together, splitting the cost.",
};

async function Nav() {
  let signedIn = false;
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    signedIn = Boolean(data.user);
  }
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full bg-white/[0.04] px-4 py-2.5 ring-1 ring-white/10 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <LogoMark className="h-7 w-7" />
          <Wordmark className="text-sm" />
        </Link>
        {signedIn ? (
          <div className="flex items-center gap-1 text-sm font-medium sm:gap-3">
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/matches">Matches</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/connections">Chats</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/spaces">Spaces</Link>
            <Link className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white" href="/bookings">Playdates</Link>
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
          <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand/20 blur-[120px] [animation:drift_18s_ease-in-out_infinite]" />
          <div className="absolute -right-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-mint/10 blur-[120px] [animation:drift_22s_ease-in-out_infinite_reverse]" />
          <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-fuchsia-500/10 blur-[120px] [animation:drift_26s_ease-in-out_infinite]" />
        </div>
        <ScrollVar />
        <Nav />
        <main className="flex-1 pt-24">{children}</main>
        <footer className="py-8 text-center text-xs text-white/30">
          NeuroHaven · built for GenHacks 2026 · demo data only
        </footer>
      </body>
    </html>
  );
}
