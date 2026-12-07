// clock.js — the night itself: one game-minute passes every six
// real seconds, and the display the HUD reads. One job: time.
// The clock freezes while a screenshot preset holds the scene
// still, while the priced decision is open, and after dawn.
import { spendMinutes } from "./state.js";

export const TICK_SECONDS = 6;

export function formatClock(minutesLeft) {
  const m = Math.max(0, minutesLeft);
  return "00:" + String(m).padStart(2, "0");
}

// How urgent the night feels: calm above 20 minutes, late below
// it, final in the last 10. The HUD clock turns red at final.
export function dawnUrgency(minutesLeft) {
  if (minutesLeft <= 10) return "final";
  if (minutesLeft <= 20) return "late";
  return "calm";
}

export function tickClock(state, frozen, dtSeconds) {
  if (frozen || state.phase !== "night" || state.ended) return 0;
  state._tickAcc = (state._tickAcc || 0) + dtSeconds;
  if (state._tickAcc >= TICK_SECONDS) {
    state._tickAcc -= TICK_SECONDS;
    spendMinutes(state, 1);
    return 1;
  }
  return 0;
}
