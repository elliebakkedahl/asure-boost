# Asure Boost — Referral Bonus Board (Demo)

A seeded Next.js demo of the Asure Boost referral game.
This repo includes the app, backend API routes, and a seeded SQLite database for local sharing.

## Run the seeded demo

1. Install dependencies:

```bash
npm install
```

2. Generate Prisma client:

```bash
npm run prisma:generate
```

3. Seed the demo database:

```bash
npm run prisma:seed
```

4. Start the app:

```bash
npm run dev
```

5. Open in your browser:

```text
http://localhost:3000
```

## What is included

- `prisma/dev.db` — a seeded SQLite database with demo users, board state, rewards, raffle entries, and contest settings.
- `prisma/seed.ts` — the seed script that populates the demo data.
- `app/` — the Next.js app using client-side dashboard components and API routes.
- `lib/db.ts` — data loader helpers for the contest, board, league, store, and raffle.

## Demo data

- Five sample reps with points balances and division rankings.
- A 144-square board with prize tiers and demo owners.
- A live referral form that creates new referrals, awards points, and assigns a random open square.
- A reward store with quick-win and big-ticket items.
- A raffle entry count for the logged-in demo user.

## Notes

The current app runs on port `3000`, not `3005`.
Use `http://localhost:3000` to share the working local demo with teammates.
