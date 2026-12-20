# NeuroHaven

**Where neurodivergent kids find friends who get them, and their parents find people who've been there.** NeuroHaven matches families of neurodivergent children so the kids can build friendships with peers who think like them, and the parents can learn from parents facing the same challenges. Families then meet up in calm, sensory-friendly spaces and split the cost.

Built for [GenHacks 2026](https://genhacks-open.devpost.com/), Healthcare & Environmental track.

## What it does

1. **Play profile, not a diagnosis.** Parents describe their child's interests, noise and group-size tolerance, communication style and what they find hard.
2. **Compatibility matching.** Families are ranked by shared interests, sensory fit, age and distance. Gemini writes a short, warm explanation of why two kids might click. Only ages, interests and sensory preferences are sent to the AI, never names or locations.
3. **Mutual connect and chat.** You can chat once both families say yes.
4. **Sensory-rated spaces.** Therapy rooms, gardens and studios are rated for noise, lighting, quiet corners, fencing and sensory equipment.
5. **Split booking.** Book a private slot, invite your families, and the cost splits automatically.
6. **Verification without storing documents.** Only verified families can book. Verification is designed to come from a clinician, therapist or school confirming directly, so NeuroHaven never stores medical records. (In this demo it's simulated with a button.)

## Tech

Next.js 16 (App Router, server actions) · Supabase (Postgres, Auth, row-level security) · Google Gemini API · Tailwind CSS · Vercel

## Run it yourself

1. Create a Supabase project. In **SQL Editor**, run `supabase/01_schema.sql`, `supabase/02_seed.sql`, then `supabase/03_grants.sql`.
2. In Supabase, go to **Authentication → Sign In / Providers → Email** and make sure **Enable Email provider** is on and turn off **Confirm email** (so demo sign-ups work instantly).
3. Copy `.env.example` to `.env.local` and fill in the values.
4. `npm install && npm run dev`

The seed data (30 families, 10 spaces in Bengaluru) is fictional. Demo families accept connection requests, reply in chat and pay their share instantly so the full flow can be shown.

## Built with AI assistance

This project was built with help from Claude Code.
