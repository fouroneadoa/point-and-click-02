# The Lighthouse That Ate the Tide — v3

[![make.fun](https://make.fun/c/best-point-and-click-game-20261206-2000/badge.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/c/best-point-and-click-game-20261206-2000/badge/fouroneadoa/point-and-click-02/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/c/best-point-and-click-game-20261206-2000/badge/fouroneadoa/point-and-click-02/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point-and-click game for [make.fun's best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000).

Mara, the last keeper of the tide-eater light, has one night to light the lamp three times before dawn — or the tide takes the seven boats beached on dry sand. The lamp drinks the sea. Oil primes her, but only names light her: three memory jars hang on the shelf, ANNA, TOM, ELLA. Each name burns for one LIGHT. The last name left is the priced decision: **BURN "ELLA"** — LIGHT 3/3, seven boats home, BANK 1,200 coins — or **KEEP "ELLA"** — LIGHT 2/3, four boats home, BANK 900 coins.

## Play

Open `game/index.html` in a desktop browser. Click a glowing hotspot (or press 1–6), ENTER uses it, Tab cycles, W (or the clock) waits 8 minutes, R restarts at dawn. Bram, the harbormaster on the speaking tube, remembers every name you burn.

## v3

Rebuilt from scratch after the user called v2's characters undistinctive: the camera moved in. Mara is a tall red-coated keeper with a lantern-lit face, Bram stands in the room with her, their painted faces fill the dialogue box, and the cover is Mara's face beside the BURN "ELLA"? decision. The mechanism — the priced decision, the ledger, both endings — is unchanged from v1.

## The numbers

| | BURN "ELLA" | KEEP "ELLA" |
|---|---|---|
| LIGHT | 3/3 | 2/3 |
| Boats home | 7 | 4 |
| Banked | 1,200 coins | 900 coins |

LIGHT 400 coins each; a kept memory pays 100 coins; the ledger adds up: BANKED 300 → 700 → 1,200. DAWN countdown 48 minutes, TIDE +0→12m, STORM 78%, 7 boats.

## Screenshots

1. The climax: Mara's lantern-lit face and the BURN "ELLA"? decision.
2. The setup: Mara and Bram in the lamp room, the lamp unprimed.
3. Mid-game: one LIGHT lit, TOM carried, ANNA burned.
4. Dawn: both keepers on the pier, watching the boats sail home.

All four are frozen at t=4.2 for reproducible screenshots (see `game/src/shots.js`).

## Technical

Pure browser JavaScript with Canvas 2D. `main.ts` copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (or `OUT_DIR`) and writes `dossier.json` via the kit's vendor code. No network at runtime, no randomness outside the seeded shots.
