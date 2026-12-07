// input.js — mouse and keyboard: what the pointer is over, what a
// click means, and the keys. One job: turning input into intents.
// The priced decision eats clicks first; the clock is a wait
// button; a hotspot answers; anywhere else Mara walks there.
import { hotspotAt, HOTSPOTS } from "./world.js";
import { decisionButtons } from "./render.js";

export function canvasPos(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  const sx = canvas.width / r.width;
  const sy = canvas.height / r.height;
  return { x: (clientX - r.left) * sx, y: (clientY - r.top) * sy };
}

// The HUD clock doubles as the wait button: click it to wait
// 8 minutes. One rect, shared by the click test and the painter.
export const WAIT_RECT = { x: 520, y: 4, w: 240, h: 52 };

export function pickTarget(state, view, x, y) {
  // the priced decision eats clicks first
  if (state.phase === "decision") {
    const d = decisionButtons(state);
    if (d) {
      for (const key of ["burn", "keep"]) {
        const b = d[key];
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
          return { type: "decision", choice: key };
        }
      }
    }
    return { type: "none" };
  }
  if (x >= WAIT_RECT.x && x <= WAIT_RECT.x + WAIT_RECT.w && y >= WAIT_RECT.y && y <= WAIT_RECT.y + WAIT_RECT.h) {
    return { type: "wait" };
  }
  const h = hotspotAt(x, y);
  if (h) return { type: "hotspot", hotspot: h };
  return { type: "walk", x };
}

export function hoverTarget(state, x, y) {
  if (state.phase === "decision" || state.phase === "dawn") return null;
  return hotspotAt(x, y);
}

export function keyIntent(state, view, key) {
  if (state.phase === "dawn") {
    if (key === "r" || key === "R") return { type: "restart" };
    return { type: "none" };
  }
  if (state.phase === "decision") {
    if (key === "1") return { type: "decision", choice: "burn" };
    if (key === "2") return { type: "decision", choice: "keep" };
    if (key === "Escape") return { type: "none" };
    return { type: "none" };
  }
  if (key >= "1" && key <= "6") {
    const h = HOTSPOTS[Number(key) - 1];
    return h ? { type: "hotspot", hotspot: h } : { type: "none" };
  }
  if (key === "Tab") {
    const i = HOTSPOTS.findIndex((h) => view.hover && h.id === view.hover.id);
    const next = HOTSPOTS[(i + 1) % HOTSPOTS.length];
    return { type: "hover", hotspot: next };
  }
  if (key === "Enter" || key === " ") {
    if (view.hover) return { type: "hotspot", hotspot: view.hover };
    return { type: "none" };
  }
  if (key === "w" || key === "W") return { type: "wait" };
  if (key === "Escape") return { type: "dismiss" };
  return { type: "none" };
}
