# CLAUDE.md — Asure Boost project context

Context for continuing this project in Claude Code. Read before making changes.

## What this is

A gamified employee-referral bonus board for Asure (HCM/payroll, SMB). It re-imagines
the Vensure "Engage Bonus Board" — same core economy ($10,000/contest, 144 squares,
random-square-on-submission), but with better visuals and added engagement loops.

Single self-contained file: `index.html` (HTML + CSS + vanilla JS, no dependencies, no build).
Fine to split into separate `.css` / `.js` files if it grows.

## Core design decision: THREE separate currencies, not one score

This is the key idea — do not collapse these into a single leaderboard/score:

1. **The Board (luck)** — every qualified referral hits a random square and pays out a
   random prize. Reward is decoupled from rank, which protects the bottom ~80% from the
   demotivation a pure leaderboard causes. This is Vensure's original mechanic; we kept it
   because it's their best one — just made it a slot-machine reveal.
2. **The League (rank)** — Duolingo-style divisions with promotion/relegation, so reps
   compete only against peers at their level and no single rainmaker dominates forever.
   Includes Most Improved and Teams views so recognition isn't only about raw volume.
3. **Boost Points (bank)** — points earned per referral, spent in the Boost Store. Dual track:
   cheap quick-wins (50 pts) so everyone gets an early hit, plus big-ticket items (1,200 pts)
   for those who want to save up. Modeled loosely on consumer points programs (e.g. Zyn rewards).

A raffle (1 entry per referral) is a 4th democratizing layer on top of the board.

## Brand tokens (from Asure brand guide — use these exactly)

```
--blue   #068FBE   Solution      (primary / structure / "your squares")
--cyan   #47C3D3   Support       (secondary accent / league)
--gold   #FDBE5D   Productivity  (wins, rewards, primary CTA)
--green  #7FBC42   Grow          (promotion zone / positive)
--red    #E92A32   Aware         (relegation zone / urgent — use sparingly)
--ultra  #213265   Ultra navy    (panels / depth)
--bg     #111921   Night Mode    (base background)
--muted  #ADAFB2   Neutral       (secondary text)
```

Fonts: **Montserrat** (headlines) + **Open Sans** (body) — these are Asure's designated
WEB fonts. Brand PRINT fonts are Object Sans / Avenir Next LT Pro (licensed, not web-safe).

Tone of voice: no-nonsense, active verbs, optimistic, short sentences. Celebrate outcomes.

## Known placeholders / not-yet-real

- **Logo mark** is a stand-in (blue rounded square with "a"), NOT the real Asure glyph.
  Replace with the official SVG from the Asure Brand Resources SharePoint.
- **Program name** "Asure Boost" is a placeholder. Alternatives floated: Asure Rally, The Boost, Asure Arena.
- **Points economy** (100 pts/referral; store prices) is a guess. Needs modeling against a
  real referral budget and target referral volume before launch.
- All data is illustrative demo data in JS. Employee names are fictional. Do not add real PII.

## Open to-do (priority order)

1. **Friction-to-submit is the biggest unsolved lever.** A polished board doesn't drive volume
   if submitting isn't ~one tap from where reps already work. Build a one-tap submit path:
   HubSpot form embed and/or a Slack shortcut that posts to the referral pipeline.
2. Model the points economy against a real referral-bonus budget.
3. Drop in the real Asure logo SVG.
4. Wire to real systems: HubSpot (forms/contacts) and Salesforce (referral → opportunity tracking).
5. Persistence: the artifact build avoids browser storage; in a real deployment use a backend
   or DB for points, board state, league standings.

## Constraints

- Original prototype ran as a Claude artifact, where localStorage/sessionStorage are unavailable —
  state was kept in JS memory. In a real VS Code / hosted environment that constraint is lifted;
  use proper storage.
- Referral bonuses are taxable compensation. Asure is a payroll company — payout handling and
  reporting should be done correctly. Confirm rules for employee referrers vs any client/partner referrers.
