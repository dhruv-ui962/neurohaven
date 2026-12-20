import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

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
    <header className="sticky top-0 z-10 border-b border-black/5 bg-background/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-brand-dark">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-white">⌂</span>
          NeuroHaven
        </Link>
        {signedIn ? (
          <div className="flex items-center gap-1 text-sm font-medium sm:gap-3">
            <Link className="rounded-full px-3 py-1.5 hover:bg-black/5" href="/matches">Matches</Link>
            <Link className="rounded-full px-3 py-1.5 hover:bg-black/5" href="/connections">Chats</Link>
            <Link className="rounded-full px-3 py-1.5 hover:bg-black/5" href="/spaces">Spaces</Link>
            <Link className="rounded-full px-3 py-1.5 hover:bg-black/5" href="/bookings">Playdates</Link>
            <Link className="hidden rounded-full px-3 py-1.5 hover:bg-black/5 sm:inline" href="/onboarding">Profile</Link>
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Nav />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <footer className="py-6 text-center text-xs text-black/40">
          NeuroHaven · built for GenHacks 2026 · demo data only
        </footer>
      </body>
    </html>
  );
}
