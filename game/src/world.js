// world.js — the lamp room, restaged for v3: the camera moved in,
// so the hotspots sit where the big new staging puts them. Mara
// walks the floor line (feet at LAYOUT.floorY) between them; Bram
// stands at the speaking tube on the left; the jars hang on the
// right wall; the lamp towers in the middle; the great window
// fills the wall behind it all. One job: the map.
import { LAYOUT } from "./config.js";

export const HOTSPOTS = [
  {
    id: "lamp",
    label: "THE BRASS LAMP",
    verb: "USE",
    x: 640, y: 340, r: 120,
    hint: "The lamp drinks the sea. It is thirsty.",
  },
  {
    id: "jars",
    label: "MEMORY JARS",
    verb: "TAKE",
    x: 1150, y: 225, r: 90,
    hint: "Three names in glass. Each one burns for one LIGHT.",
  },
  {
    id: "tube",
    label: "SPEAKING TUBE",
    verb: "TALK",
    x: 180, y: 380, r: 95,
    hint: "Bram, the harbormaster, is on the other end.",
  },
  {
    id: "gauge",
    label: "TIDE GAUGE",
    verb: "LOOK",
    x: 880, y: 130, r: 62,
    hint: "Brass needle, rising water. It never lies.",
  },
  {
    id: "logbook",
    label: "KEEPER'S LOGBOOK",
    verb: "READ",
    x: 460, y: 505, r: 85,
    hint: "Anna's handwriting. The Tide Verse is on page one.",
  },
  {
    id: "window",
    label: "THE GREAT WINDOW",
    verb: "LOOK",
    x: 440, y: 300, r: 120,
    hint: "Seven boats on dry sand. The sea is climbing the glass.",
  },
];

// Where Bram stands in the scene, feet on the floor line.
export const BRAM_SPOT = { x: 180, floorY: LAYOUT.floorY };

export const INVENTORY = [
  { id: "key", name: "BRASS KEY", note: "Opens the lamp housing." },
  { id: "jar", name: "MEMORY JAR", note: "Carry a name to the lamp." },
];

export function hotspotAt(x, y) {
  let best = null;
  let bestD = Infinity;
  for (const h of HOTSPOTS) {
    const d = Math.hypot(x - h.x, y - h.y);
    if (d <= h.r + 14 && d < bestD) {
      best = h;
      bestD = d;
    }
  }
  return best;
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) || null;
}

// Where Mara stops when she walks to a hotspot: the hotspot's x,
// clamped to the floor she can actually stand on.
export function walkTargetFor(hotspot) {
  return Math.max(LAYOUT.walkMinX, Math.min(LAYOUT.walkMaxX, hotspot.x));
}
