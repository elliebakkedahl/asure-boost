# Demo seed data reference

This folder contains details for the seeded demo data used by the Asure Boost app.

## Seeded database

- `prisma/dev.db` is the SQLite database prepopulated with demo content.
- It includes sample users, a contest, board squares, rewards, raffle entries, and points balances.

## Seed script

Run this to refresh or regenerate demo data:

```bash
npm run prisma:seed
```

## Local host URL

The app is served from:

```text
http://localhost:3000
```

## Notes

- If you want to share the demo with your team, include `prisma/dev.db` in the hosted package.
- The demo is intentionally seeded and not connected to real referral systems.
