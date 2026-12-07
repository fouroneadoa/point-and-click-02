// render.js — the whole picture: the lamp room at dusk, the HUD,
// the dialogue box with its large portrait, the priced decision
// with Mara's face beside it, and the dawn payoff with both
// keepers watching the boats go home. One job: paint the game.
// The camera moved in for v3: the characters are the foreground,
// the room is a place, and every number on the frame is alive.
import { GAME, LAYOUT, OBJECTIVE } from "./config.js";
import {
  PAL,
  circle,
  rr,
  glow,
  vgrad,
  drawDuskSky,
  drawRain,
  drawSeaSpiral,
  drawFloor,
  drawWindowFrame,
  drawLampTower,
  drawJarsShelf,
  drawGauge,
  drawLogbook,
  drawTube,
  drawBoat,
} from "./paint.js";
import { drawMara, drawBram, drawPortrait, drawMaraFace } from "./people.js";
import { makeRng } from "./rng.js";
import { HOTSPOTS, BRAM_SPOT } from "./world.js";
import {
  boatsHome,
  coinsBanked,
  jarById,
  namesKept,
  tideMeters,
} from "./state.js";
import { formatClock, dawnUrgency } from "./clock.js";

// ---- text helpers ---------------------------------------------
function text(ctx, str, x, y, font, color, align = "left") {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(str, x, y);
}

function wrapText(ctx, str, x, y, maxW, lineH, font, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const words = str.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
  return yy - y + lineH;
}

// ---- the room --------------------------------------------------
// The great window fills the wall: dusk sky, the sea climbing
// into the lamp, seven boats on dry sand, rain on the glass.
function drawRoom(ctx, state, view, t) {
  const rng = makeRng(state._skyRngSeed || 7);
  const { sceneTop, sceneBottom, floorY } = LAYOUT;

  // wall
  ctx.fillStyle = PAL.wallDark;
  ctx.fillRect(0, sceneTop, GAME.width, sceneBottom - sceneTop);

  // the great window: sky, sea, spiral, boats, rain, frame
  ctx.save();
  ctx.beginPath();
  ctx.rect(60, sceneTop, 760, 444);
  ctx.clip();
  drawDuskSky(ctx, rng, 60, sceneTop, 760, 444, t);
  drawSeaSpiral(ctx, rng, 60, sceneTop + 150, 760, 294, t, state.light);
  drawRain(ctx, rng, 60, sceneTop, 760, 444, t, 60);
  ctx.restore();
  drawWindowFrame(ctx, 60, sceneTop, 760, 444);

  // right wall planks
  ctx.fillStyle = PAL.wall;
  ctx.fillRect(820, sceneTop, 460, 444);
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 2;
  for (let i = 1; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(820, sceneTop + i * 55);
    ctx.lineTo(1280, sceneTop + i * 55);
    ctx.stroke();
  }

  // the floor: wet pier planks under the lamp's light
  drawFloor(ctx, rng, 0, 500, GAME.width, 60, 640);

  // the brass lamp tower, middle of the room
  drawLampTower(ctx, 640, floorY, 380, state.light, t);

  // jars on the right wall, gauge above the lamp
  drawJarsShelf(ctx, state, 1050, 150, 200);
  drawGauge(ctx, tideMeters(state), 880, 130, 42);

  // logbook on its lectern, speaking tube up the left wall
  drawLogbook(ctx, state, 280, 465, 130, 70);
  drawTube(ctx, 150, 130, 260);

  // Bram stands at the tube, Mara walks the floor
  drawBram(ctx, BRAM_SPOT.x, floorY, 0.95, { facing: 1, t });
  const walking = Math.abs((view.maraTarget ?? view.maraX) - view.maraX) > 2;
  drawMara(ctx, view.maraX, floorY, 1.0, {
    facing: view.maraFacing,
    walking,
    p: view.walkPhase || 0,
    t,
  });
}

// ---- hotspots --------------------------------------------------
function drawHotspots(ctx, state, view, t) {
  for (const h of HOTSPOTS) {
    const hovered = view.hover && view.hover.id === h.id;
    const pulse = 2 + 1.5 * Math.sin(t * 2 + h.x);
    // the ring is a hint, not the picture: a small ring at 0.62x
    // the hotspot radius, so the characters own the frame and the
    // circles stop swallowing Mara.
    const rr2 = h.r * 0.62 + pulse;
    ctx.save();
    ctx.strokeStyle = hovered ? "#ffe9a8" : "rgba(255,215,106,0.55)";
    ctx.lineWidth = hovered ? 3 : 2;
    circle(ctx, h.x, h.y, rr2);
    ctx.stroke();
    // label pill under the ring
    const label = `${h.verb} — ${h.label}`;
    ctx.font = "700 12px Verdana, sans-serif";
    const w = ctx.measureText(label).width + 18;
    ctx.fillStyle = "rgba(16,12,28,0.88)";
    rr(ctx, h.x - w / 2, h.y + h.r + 8, w, 22, 6);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,215,106,0.6)";
    ctx.lineWidth = 1;
    rr(ctx, h.x - w / 2, h.y + h.r + 8, w, 22, 6);
    ctx.stroke();
    text(ctx, label, h.x, h.y + h.r + 23, "700 12px Verdana, sans-serif", "#ffd76a", "center");
    ctx.restore();
  }
  // the hovered hotspot's hint, along the bottom of the scene
  if (view.hover) {
    text(ctx, view.hover.hint, 640, 548, "italic 14px Georgia, serif", "#e8dcc0", "center");
  }
  // cursor tag: the pointer says what answers back
  if (view.mouse && view.hover) {
    const label = `${view.hover.verb} — ${view.hover.label}`;
    ctx.font = "700 12px Verdana, sans-serif";
    const w = ctx.measureText(label).width + 16;
    const tx = Math.min(view.mouse.x + 16, 1280 - w - 8);
    const ty = Math.max(view.mouse.y - 30, 60);
    ctx.fillStyle = "rgba(16,12,28,0.92)";
    rr(ctx, tx, ty, w, 22, 6);
    ctx.fill();
    text(ctx, label, tx + 8, ty + 15, "700 12px Verdana, sans-serif", "#ffd76a");
  }
}

// ---- HUD -------------------------------------------------------
function drawHUD(ctx, state) {
  ctx.fillStyle = "#0d0a18";
  ctx.fillRect(0, 0, GAME.width, LAYOUT.hudH);
  ctx.fillStyle = PAL.brass;
  ctx.fillRect(0, LAYOUT.hudH - 2, GAME.width, 2);

  text(ctx, GAME.title, 20, 34, "700 20px Georgia, serif", "#ffd76a");

  // the clock: click it to wait 8 minutes; red in the final 10
  const urgency = dawnUrgency(state.minutesLeft);
  const clockColor = urgency === "final" ? "#ff6a4a" : urgency === "late" ? "#ffb84a" : "#e8dcc0";
  text(ctx, `DAWN IN ${formatClock(state.minutesLeft)}`, 640, 30, "700 24px Verdana, sans-serif", clockColor, "center");
  text(ctx, "CLICK CLOCK TO WAIT 8 MIN", 640, 48, "11px Verdana, sans-serif", "rgba(232,220,192,0.6)", "center");

  const tide = tideMeters(state);
  text(ctx, `TIDE +${tide}m`, 820, 34, "700 17px Verdana, sans-serif", "#ff8a4a");
  text(ctx, `STORM ${GAME.stormPercent}%`, 950, 34, "700 17px Verdana, sans-serif", "#9fc4de");
  text(ctx, `BOATS ${GAME.boatsTotal}`, 1080, 34, "700 17px Verdana, sans-serif", "#e8dcc0");
  // LIGHT dots: filled gold for every LIGHT banked
  for (let i = 0; i < 3; i += 1) {
    const dx = 1170 + i * 26;
    ctx.fillStyle = i < state.light ? "#ffd76a" : "rgba(255,215,106,0.25)";
    circle(ctx, dx, 28, 9);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,215,106,0.6)";
    ctx.lineWidth = 1.5;
    circle(ctx, dx, 28, 9);
    ctx.stroke();
  }
  text(ctx, `LIGHT ${state.light}/3`, 1210, 48, "11px Verdana, sans-serif", "rgba(232,220,192,0.7)", "right");
}

// ---- inventory -------------------------------------------------
function drawInventory(ctx, state) {
  const top = LAYOUT.inventoryTop;
  ctx.fillStyle = "#0d0a18";
  ctx.fillRect(0, top, GAME.width, GAME.height - top);
  ctx.fillStyle = PAL.brass;
  ctx.fillRect(0, top, GAME.width, 2);

  text(ctx, "INVENTORY", 20, top + 26, "700 12px Verdana, sans-serif", "rgba(232,220,192,0.7)");
  // brass key chip
  ctx.fillStyle = "#2a2438";
  rr(ctx, 20, top + 38, 150, 40, 6);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,215,106,0.5)";
  ctx.lineWidth = 1;
  rr(ctx, 20, top + 38, 150, 40, 6);
  ctx.stroke();
  ctx.fillStyle = PAL.brassLight;
  circle(ctx, 44, top + 58, 7);
  ctx.fill();
  ctx.fillStyle = "#2a2438";
  circle(ctx, 44, top + 58, 3);
  ctx.fill();
  text(ctx, "BRASS KEY", 60, top + 63, "700 13px Verdana, sans-serif", "#ffd76a");
  // jar chip: the name in hand, or empty hands
  const carried = state.carriedJar ? jarById(state.carriedJar) : null;
  ctx.fillStyle = carried ? "#1d2f45" : "#2a2438";
  rr(ctx, 182, top + 38, carried ? 150 : 210, 40, 6);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,215,106,0.5)";
  rr(ctx, 182, top + 38, carried ? 150 : 210, 40, 6);
  ctx.stroke();
  if (carried) {
    ctx.fillStyle = "#7fb2d9";
    rr(ctx, 194, top + 48, 16, 20, 3);
    ctx.fill();
    text(ctx, `JAR "${carried.name}"`, 218, top + 63, "700 13px Verdana, sans-serif", "#9fc4de");
  } else {
    text(ctx, "JAR — (empty hands)", 196, top + 63, "13px Verdana, sans-serif", "rgba(232,220,192,0.6)");
  }

  // the objective and the running ledger, right-aligned
  text(ctx, `OBJECTIVE: ${OBJECTIVE}`, 1260, top + 26, "700 13px Verdana, sans-serif", "#ffd76a", "right");
  const kept = namesKept(state).length;
  text(
    ctx,
    `BANKED ${coinsBanked(state)} COINS · ${state.burned.length} NAMES BURNED · ${kept} NAMES KEPT`,
    1260, top + 58, "12px Verdana, sans-serif", "rgba(232,220,192,0.75)", "right"
  );
}

// ---- dialogue --------------------------------------------------
// A tall dialogue band, because it holds a LARGE painted portrait
// of whoever speaks: the face dominates the box. Bram and Mara
// get portraits; the lamp, the gauge, the window, the logbook
// and the jars speak without one, full width, as before.
function drawDialogue(ctx, state, view, t) {
  const d = view.dialogue;
  if (!d) return;
  const top = LAYOUT.dialogueTop;
  ctx.fillStyle = "#14101e";
  ctx.fillRect(0, top, GAME.width, LAYOUT.dialogueH);
  ctx.fillStyle = PAL.brass;
  ctx.fillRect(0, top, GAME.width, 2);

  const who = d.speaker.startsWith("BRAM")
    ? "bram"
    : d.speaker.startsWith("MARA")
      ? "mara"
      : null;
  const maxW = who ? 1070 : 1232;
  text(ctx, d.speaker, 24, top + 30, "700 13px Verdana, sans-serif", "#ffd76a");
  wrapText(ctx, d.text, 24, top + 62, maxW, 22, "16px Georgia, serif", "#e8dcc0");
  if (who) {
    drawPortrait(ctx, who, 1128, top + 6, 128, 128, t);
    // the hint sits LEFT of the portrait, never on top of it:
    // the old spot at x=1256 printed over Bram's beard.
    text(ctx, "click to go on", 1116, top + 132, "italic 12px Georgia, serif", "rgba(232,220,192,0.55)", "right");
  } else {
    text(ctx, "click to go on", 1256, top + 132, "italic 12px Georgia, serif", "rgba(232,220,192,0.55)", "right");
  }
}

// ---- the priced decision ---------------------------------------
// The decision panel is wide and carries Mara's lantern-lit face
// close-up on its left: the face and the decision together are
// the cover image. The two priced buttons sit on the right.
export function decisionButtons(state) {
  if (state.phase !== "decision") return null;
  return {
    burn: { x: 450, y: 400, w: 340, h: 80 },
    keep: { x: 820, y: 400, w: 340, h: 80 },
  };
}

function drawDecision(ctx, state, view, t) {
  // dim the room behind the panel
  ctx.fillStyle = "rgba(5,5,15,0.55)";
  ctx.fillRect(0, LAYOUT.sceneTop, GAME.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);

  const jar = state.carriedJar ? jarById(state.carriedJar) : null;
  const name = jar ? jar.name : "ELLA";
  const keptNow = state.jarsLeft.length + (state.carriedJar ? 1 : 0);
  const burnCoins = 3 * GAME.lightCoinValue + (keptNow - 1) * GAME.memoryKeepValue;
  const keepCoins = 2 * GAME.lightCoinValue + keptNow * GAME.memoryKeepValue;

  // panel
  ctx.fillStyle = "#1c130e";
  rr(ctx, 90, 120, 1100, 400, 14);
  ctx.fill();
  ctx.strokeStyle = PAL.brass;
  ctx.lineWidth = 3;
  rr(ctx, 90, 120, 1100, 400, 14);
  ctx.stroke();

  // Mara's face, lantern-lit, big on the left of the panel
  drawMaraFace(ctx, 110, 140, 290, 360, t);

  // headline, body, stakes — the priced decision is the biggest
  // text in the frame
  text(ctx, "THE LAST LIGHT", 800, 178, "700 15px Verdana, sans-serif", "#ffd76a", "center");
  text(ctx, `BURN "${name}"?`, 800, 252, "700 62px Georgia, serif", "#ffd76a", "center");
  wrapText(
    ctx,
    "One LIGHT left. One name left. The lamp is thirsty, the tide is at the glass, and ELLA is warm in your hands.",
    460, 292, 680, 24, "16px Georgia, serif", "#e8dcc0"
  );
  const tide = tideMeters(state);
  text(
    ctx,
    `DAWN IN ${formatClock(state.minutesLeft)} · TIDE +${tide}m · ${GAME.boatsTotal} BOATS ON DRY SAND`,
    800, 348, "700 14px Verdana, sans-serif", "#ff6a4a", "center"
  );

  // the two priced buttons
  const d = decisionButtons(state);
  const btn = (b, fill, title, sub) => {
    ctx.fillStyle = fill;
    rr(ctx, b.x, b.y, b.w, b.h, 8);
    ctx.fill();
    ctx.strokeStyle = PAL.brassLight;
    ctx.lineWidth = 2;
    rr(ctx, b.x, b.y, b.w, b.h, 8);
    ctx.stroke();
    text(ctx, title, b.x + b.w / 2, b.y + 34, "700 22px Verdana, sans-serif", "#fff3c4", "center");
    text(ctx, sub, b.x + b.w / 2, b.y + 62, "700 13px Verdana, sans-serif", "#ffd76a", "center");
  };
  btn(d.burn, "#8e2a1e", `BURN "${name}"`, `LIGHT 3/3 · 7 BOATS HOME · BANK ${burnCoins.toLocaleString("en-US")} COINS`);
  btn(d.keep, "#1d2f45", `KEEP "${name}"`, `LIGHT 2/3 · 4 BOATS HOME · BANK ${keepCoins.toLocaleString("en-US")} COINS`);
  text(ctx, "Press 1 to BURN, 2 to KEEP — or click.", 800, 508, "13px Verdana, sans-serif", "rgba(232,220,192,0.7)", "center");
}

// ---- dawn ------------------------------------------------------
// The payoff, restaged with both keepers in it: Mara and Bram
// stand on the pier at the bottom of the frame and watch the
// boats sail home under the risen sun.
function drawDawn(ctx, state, t) {
  const rng = makeRng(state._skyRngSeed || 7);
  // dawn sky: ember to gold
  ctx.fillStyle = vgrad(ctx, 0, 0, 520, [
    [0, "#ff8a4a"],
    [0.55, "#ffb84a"],
    [1, "#ffe9a8"],
  ]);
  ctx.fillRect(0, 0, GAME.width, 520);
  // the risen sun
  glow(ctx, 640, 300, 220, "#fff3c4", 0.7);
  ctx.fillStyle = "#fff3c4";
  circle(ctx, 640, 300, 78);
  ctx.fill();
  // the receipt, over the sky
  const boats = boatsHome(state);
  text(ctx, "DAWN", 640, 96, "700 64px Georgia, serif", "#fff8ea", "center");
  text(
    ctx,
    `${state.light === 3 ? "THREE" : state.light === 2 ? "TWO" : state.light === 1 ? "ONE" : "NO"} LIGHTS. ${boats} BOAT${boats === 1 ? "" : "S"} HOME.`,
    640, 148, "700 24px Georgia, serif", "#5a2a12", "center"
  );
  const burnedNames = state.burned.map((id) => jarById(id).name).join(", ");
  const keptNames = namesKept(state);
  text(ctx, `NAMES BURNED: ${burnedNames || "—"}`, 640, 420, "700 16px Georgia, serif", "#5a2a12", "center");
  text(ctx, `NAMES KEPT: ${keptNames.join(", ") || "—"}`, 640, 448, "700 16px Georgia, serif", "#5a2a12", "center");
  text(ctx, `BANKED ${coinsBanked(state).toLocaleString("en-US")} COINS`, 640, 500, "700 40px Georgia, serif", "#7a4a08", "center");
  // the sea, coming back, with the boats sailing home
  ctx.fillStyle = vgrad(ctx, 0, 520, 280, [
    [0, "#2a6a8a"],
    [1, "#16324a"],
  ]);
  ctx.fillRect(0, 520, GAME.width, 280);
  for (let i = 0; i < 24; i += 1) {
    ctx.globalAlpha = 0.15 + 0.2 * Math.abs(Math.sin(t + i));
    ctx.fillStyle = "#9fc4de";
    ctx.fillRect(rng() * 1280, 540 + rng() * 240, 60, 2);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < boats; i += 1) {
    // the open water between the two keepers is x 230..1070:
    // the boats sail there, all countable, none behind a keeper.
    const bx = 280 + i * (740 / Math.max(boats - 1, 1));
    drawBoat(ctx, bx, 600 + (i % 2) * 40, 2.2);
  }
  // the two keepers on the pier, watching them go — at the far
  // edges of the frame, so all seven boats sail in the open water
  // between them and the count on the frame is countable.
  drawFloor(ctx, rng, 0, 740, GAME.width, 60, 640);
  drawMara(ctx, 150, 800, 0.9, { facing: 1, lantern: false, t });
  drawBram(ctx, 1130, 800, 0.85, { facing: -1, t });
  text(ctx, "Press R to keep again — the tide always comes back.", 640, 782, "italic 14px Georgia, serif", "#e8dcc0", "center");
}

// ---- the frame -------------------------------------------------
export function render(ctx, state, view, now) {
  const t = state._frozen ? (state._shotTime ?? 4.2) : now / 1000;
  if (state.phase === "dawn") {
    drawDawn(ctx, state, t);
    return;
  }
  drawRoom(ctx, state, view, t);
  drawHotspots(ctx, state, view, t);
  drawHUD(ctx, state);
  drawDialogue(ctx, state, view, t);
  drawInventory(ctx, state);
  if (state.phase === "decision") {
    drawDecision(ctx, state, view, t);
  }
}
