// shots.js — the four screenshot presets. Each one sets an exact,
// deterministic game state and freezes the clock, so a screenshot
// is a real render of the game's own code at a chosen moment.
// ?shot=climax | setup | mid | dawn, with &seed=1 for the sky.
// The states are the v1 states: the arc is setup → mid → climax
// (the priced decision) → dawn (the payoff). Only the staging
// around them is new in v3.
import { bramLine, lampLine } from "./dialogue.js";
import { newState } from "./state.js";

export const SHOT_NAMES = ["setup", "mid", "climax", "dawn"];

function baseState(seed) {
  const s = newState();
  s._shotTime = 4.2;
  s._frozen = true;
  s._skyRngSeed = seed;
  return s;
}

export function applyShot(state, name, seed) {
  const s = baseState(seed);
  if (name === "setup") {
    // Dusk, nothing lit yet: Bram's opening line, Mara by the
    // logbook, the lamp cold, three names in glass.
    s.minutesLeft = 48;
    s.dialogue = bramLine(s);
    s._maraX = 450;
    return s;
  }
  if (name === "mid") {
    // One LIGHT banked, Anna burned, Tom in hand: the lamp is lit
    // and Bram remembers Anna. Tom is IN HER HAND, so he is NOT
    // on the shelf: jarsLeft is ["ella"] only, or the ledger
    // counts four names for three jars (L-KK-36).
    s.minutesLeft = 29;
    s.verseKnown = true;
    s.lampPrimed = true;
    s.oilBurned = true;
    s.burned = ["anna"];
    s.jarsLeft = ["ella"];
    s.carriedJar = "tom";
    s.light = 1;
    s.talked = 2;
    s.dialogue = bramLine(s);
    s._maraX = 640;
    s.log.push("BURNED ANNA — LIGHT 1/3");
    return s;
  }
  if (name === "dawn") {
    // The full-win dawn: all three names burned, LIGHT 3/3, seven
    // boats home, 1,200 coins banked, no name kept. Mara and Bram
    // stand together on the pier and watch the boats go.
    s.minutesLeft = 0;
    s.verseKnown = true;
    s.lampPrimed = true;
    s.oilBurned = true;
    s.burned = ["anna", "tom", "ella"];
    s.jarsLeft = [];
    s.carriedJar = null;
    s.light = 3;
    s.phase = "dawn";
    s.ended = true;
    s.log.push("BURNED ANNA — LIGHT 1/3");
    s.log.push("BURNED TOM — LIGHT 2/3");
    s.log.push("BURNED ELLA — LIGHT 3/3");
    return s;
  }
  // climax (the cover): LIGHT 2/3, one name left, the tide at the
  // glass, seven minutes to dawn, the priced decision open — and
  // Mara's lantern-lit face beside it, the biggest thing in frame.
  s.minutesLeft = 7;
  s.verseKnown = true;
  s.lampPrimed = true;
  s.oilBurned = true;
  s.burned = ["anna", "tom"];
  s.jarsLeft = [];
  s.carriedJar = "ella";
  s.light = 2;
  s.talked = 3;
  s.phase = "decision";
  s.log.push("BURNED ANNA — LIGHT 1/3");
  s.log.push("BURNED TOM — LIGHT 2/3");
  s.dialogue = lampLine(s);
  s._maraX = 640;
  return s;
}

export function shotFromQuery(query) {
  const q = new URLSearchParams(query);
  const name = q.get("shot");
  if (!name) return null;
  const seed = Number(q.get("seed") || 1);
  return { name, seed };
}
