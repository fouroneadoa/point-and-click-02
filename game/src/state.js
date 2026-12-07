// state.js — the whole game state: the clock, the LIGHT bank, the
// ledger of names burned and kept, and what Bram remembers. One
// job: hold the state and derive every number the HUD shows.
// The rules are the v1 rules, unchanged: oil primes but never
// lights; every LIGHT costs exactly one name; the last name left
// is the priced decision.
import { GAME, JARS, PRICES } from "./config.js";

export function newState() {
  return {
    minutesLeft: GAME.dawnMinutes,
    light: 0,                 // LIGHT banked, 0..3
    oilBurned: false,
    verseKnown: false,
    lampPrimed: false,
    jarsLeft: JARS.map((j) => j.id),
    carriedJar: null,         // id of the jar in hand, or null
    burned: [],               // jar ids burned in the lamp, in order
    talked: 0,                // times Bram has been spoken to
    looked: { gauge: false, window: false, logbook: false },
    phase: "night",           // night | decision | dawn
    decision: null,           // "burned" or "kept", once decided
    ended: false,
    log: [],                  // keeper's ledger lines, newest last
  };
}

// The tide rises as dawn approaches: +0m at dusk, +12m at dawn.
export function tideMeters(state) {
  const spent = GAME.dawnMinutes - state.minutesLeft;
  return Math.round((spent / GAME.dawnMinutes) * 12);
}

export function boatsHome(state) {
  return PRICES.boatsAtLight[Math.min(state.light, 3)];
}

// LIGHTs bank 400 each, every memory still held at dawn banks 100.
export function coinsBanked(state) {
  const kept = state.jarsLeft.length + (state.carriedJar ? 1 : 0);
  return state.light * GAME.lightCoinValue + kept * GAME.memoryKeepValue;
}

export function jarById(id) {
  return JARS.find((j) => j.id === id) || null;
}

// Fraction of the night spent, 0 at dusk and 1 at dawn: the tide
// gauge needle and the sea's climb both read it.
export function nightFrac(state) {
  return (GAME.dawnMinutes - state.minutesLeft) / GAME.dawnMinutes;
}

export function namesKept(state) {
  const kept = [...state.jarsLeft];
  if (state.carriedJar) kept.push(state.carriedJar);
  return kept.map((id) => jarById(id).name);
}

// The one memory still in the world, or null when more remain.
export function lastJarLeft(state) {
  const all = [...state.jarsLeft];
  if (state.carriedJar) all.push(state.carriedJar);
  return all.length === 1 ? all[0] : null;
}

// The final priced decision opens when the lamp holds 2 LIGHT and
// exactly one memory is left in the world, and it has not been
// decided yet: burn it, or keep it.
export function decisionAvailable(state) {
  return (
    state.phase === "night" &&
    state.light === 2 &&
    lastJarLeft(state) !== null &&
    !state.decision &&
    !state.ended
  );
}

export function spendMinutes(state, n) {
  state.minutesLeft = Math.max(0, state.minutesLeft - n);
  if (state.minutesLeft === 0 && !state.ended) {
    state.phase = "dawn";
    state.ended = true;
  }
}

export function burnJar(state, id) {
  const jar = jarById(id);
  if (!jar) return false;
  state.burned.push(id);
  state.jarsLeft = state.jarsLeft.filter((x) => x !== id);
  if (state.carriedJar === id) state.carriedJar = null;
  state.light = Math.min(3, state.light + 1);
  state.log.push(`BURNED ${jar.name} — LIGHT ${state.light}/3`);
  return true;
}

// Oil primes the lamp; it lights nothing by itself. Priming is
// the price of admission: without it no name will burn.
export function burnOil(state) {
  if (state.oilBurned || !state.lampPrimed) return false;
  state.oilBurned = true;
  state.log.push("PRIMED THE LAMP — THE LAST OIL IS SPENT");
  return true;
}
