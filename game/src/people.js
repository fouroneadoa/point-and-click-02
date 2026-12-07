// people.js — the two people of the game, painted big. One job:
// characters the judge remembers. Mara is the keeper: a tall red
// coat, a yellow scarf in the wind, a storm lantern, and a face
// with large readable eyes. Bram is the harbormaster: navy
// oilskin, captain's cap, a big grey beard. Both are drawn from
// seeded shapes only — no images, no network — so a scene is
// identical every time. Faces are drawn once, in a 100x120 box,
// and reused at every size: the decision panel's close-up and the
// dialogue portraits are the same painting, scaled.
import { PAL, circle, rr, glow } from "./paint.js";

// ---- MARA, full figure ---------------------------------------
// Drawn facing LEFT in local space (toward the lamp), feet at
// (0, 0), about 335px tall at scale 1. facing=1 flips her.
// walking=true runs the walk cycle with phase p (0..1).
export function drawMara(ctx, x, floorY, scale, opts = {}) {
  const { facing = -1, walking = false, p = 0, t = 0, lantern = true } = opts;
  ctx.save();
  ctx.translate(x, floorY);
  ctx.scale(facing * scale, scale);
  // lean into the wind when she walks
  if (walking) ctx.rotate(0.05 * Math.sin(p * Math.PI * 2));
  const bob = walking ? -Math.abs(Math.sin(p * Math.PI * 2)) * 4 : 0;
  ctx.translate(0, bob);
  const step = walking ? Math.sin(p * Math.PI * 2) * 12 : 0;
  const flutter = Math.sin(t * 2.2) * 6;

  // ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 52, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // boots: sea-boots, dark, one forward one back when walking
  ctx.fillStyle = "#241a12";
  rr(ctx, -26 + step, -26, 22, 26, 5);
  ctx.fill();
  rr(ctx, 4 - step, -26, 22, 26, 5);
  ctx.fill();

  // the red keeper's coat: A-line, brass buttons down the front,
  // belt with a brass buckle, upturned collar
  ctx.fillStyle = "#a83226";
  ctx.beginPath();
  ctx.moveTo(-38, -298);
  ctx.lineTo(38, -298);
  ctx.lineTo(58, -34);
  ctx.lineTo(-58, -34);
  ctx.closePath();
  ctx.fill();
  // shadow side (away from the lamp) and gold rim on the lamp side
  ctx.fillStyle = "rgba(110,31,22,0.55)";
  ctx.beginPath();
  ctx.moveTo(6, -298);
  ctx.lineTo(38, -298);
  ctx.lineTo(58, -34);
  ctx.lineTo(10, -34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,215,106,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-38, -296);
  ctx.lineTo(-58, -36);
  ctx.stroke();
  // coat folds
  ctx.strokeStyle = "rgba(110,31,22,0.4)";
  ctx.lineWidth = 2;
  for (const fx of [-30, -8, 16]) {
    ctx.beginPath();
    ctx.moveTo(fx, -280);
    ctx.lineTo(fx + (fx < 0 ? -8 : 8), -50);
    ctx.stroke();
  }
  // belt + buckle
  ctx.fillStyle = "#3a2418";
  ctx.fillRect(-52, -168, 104, 16);
  ctx.fillStyle = PAL.brassLight;
  ctx.fillRect(-9, -170, 18, 20);
  ctx.fillStyle = "#3a2418";
  ctx.fillRect(-4, -165, 8, 10);
  // brass buttons
  ctx.fillStyle = PAL.brassLight;
  for (const by of [-282, -246, -210, -186]) {
    circle(ctx, 0, by, 5);
    ctx.fill();
  }
  // upturned collar
  ctx.fillStyle = "#8e2a1e";
  ctx.beginPath();
  ctx.moveTo(-30, -296);
  ctx.lineTo(-14, -316);
  ctx.lineTo(2, -296);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(30, -296);
  ctx.lineTo(14, -316);
  ctx.lineTo(-2, -296);
  ctx.closePath();
  ctx.fill();

  // the yellow oilskin scarf, streaming behind her in the wind:
  // a wavy ribbon, not a flat blade — the top and bottom edges
  // wave out of phase, with fold lines across it, so it reads
  // as cloth in the storm.
  ctx.fillStyle = "#f2c230";
  ctx.beginPath();
  ctx.moveTo(8, -306);
  ctx.quadraticCurveTo(44, -320 + flutter, 78, -308 + flutter * 0.8);
  ctx.quadraticCurveTo(104, -300 + flutter * 1.4, 130, -304 + flutter * 1.6);
  ctx.quadraticCurveTo(112, -292 + flutter, 84, -292 + flutter * 0.6);
  ctx.quadraticCurveTo(52, -296 + flutter * 0.4, 26, -290);
  ctx.quadraticCurveTo(14, -292, 8, -296);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#d8a93c";
  ctx.beginPath();
  ctx.moveTo(8, -300);
  ctx.quadraticCurveTo(52, -296 + flutter * 0.4, 84, -292 + flutter * 0.6);
  ctx.quadraticCurveTo(112, -292 + flutter, 130, -304 + flutter * 1.6);
  ctx.quadraticCurveTo(104, -296 + flutter, 78, -296 + flutter * 0.5);
  ctx.quadraticCurveTo(44, -296, 8, -294);
  ctx.closePath();
  ctx.fill();
  // fold lines across the scarf
  ctx.strokeStyle = "rgba(180,130,20,0.7)";
  ctx.lineWidth = 2;
  for (const [fx, fy] of [[44, -306], [78, -300], [104, -298]]) {
    ctx.beginPath();
    ctx.moveTo(fx, fy - 5);
    ctx.lineTo(fx + 3, fy + 7);
    ctx.stroke();
  }
  // scarf knot
  ctx.fillStyle = "#e8b93a";
  circle(ctx, 4, -302, 9);
  ctx.fill();

  // left arm, reaching forward with the storm lantern
  ctx.strokeStyle = "#a83226";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-28, -282);
  ctx.lineTo(-78, -232);
  ctx.stroke();
  // hand
  ctx.fillStyle = "#e8b98d";
  circle(ctx, -80, -230, 8);
  ctx.fill();
  // the storm lantern, hanging from her hand — lit at night,
  // dark and cold at dawn, when its work is done. It is HUGE:
  // the keeper's lantern is a prop the eye can find anywhere.
  drawLantern(ctx, -84, -196, t, lantern, 1.5);
  // right arm, down at her side
  ctx.strokeStyle = "#8e2a1e";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(30, -280);
  ctx.lineTo(44, -190);
  ctx.stroke();
  ctx.fillStyle = "#e8b98d";
  circle(ctx, 45, -186, 8);
  ctx.fill();

  // head, three-quarter to the left: dark hair, bun, loose strand,
  // large eyes, brows angled down, a grim set mouth
  drawMaraHead(ctx, t);
  ctx.restore();
}

function drawMaraHead(ctx, t) {
  // hair: dark mass over the crown, bun at the back, one loose
  // strand blowing across her cheek
  ctx.fillStyle = "#2a1a12";
  ctx.beginPath();
  ctx.arc(0, -330, 27, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  circle(ctx, 20, -352, 12);
  ctx.fill();
  ctx.strokeStyle = "#2a1a12";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(14, -348);
  ctx.quadraticCurveTo(26, -322 + Math.sin(t * 2) * 3, 18, -300);
  ctx.stroke();
  // face
  ctx.fillStyle = "#e8b98d";
  ctx.beginPath();
  ctx.ellipse(-2, -324, 22, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // warm lantern light on the lamp side of her face
  ctx.fillStyle = "rgba(255,214,106,0.35)";
  ctx.beginPath();
  ctx.ellipse(-10, -324, 13, 25, 0, Math.PI * 0.4, Math.PI * 1.6);
  ctx.fill();
  // tired shadows under the eyes
  ctx.fillStyle = "rgba(150,100,60,0.5)";
  ctx.beginPath();
  ctx.ellipse(-12, -314, 6, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(6, -314, 5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  // eyes: ALMOND, wider than tall, with an upper lid —
  // determined, not surprised. At figure scale the old tall eyes
  // read as goggles.
  ctx.fillStyle = "#fff8ea";
  ctx.beginPath();
  ctx.ellipse(-12, -322, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(7, -322, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241610";
  circle(ctx, -13, -322, 2.6);
  ctx.fill();
  circle(ctx, 6, -322, 2.4);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  circle(ctx, -14.2, -323.4, 1);
  ctx.fill();
  circle(ctx, 4.8, -323.4, 0.9);
  ctx.fill();
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-12, -322, 6, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(7, -322, 5.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // brows: thin, short, nearly straight — determined, not angry
  ctx.strokeStyle = "#2a1a12";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, -330);
  ctx.lineTo(-7, -328.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2, -328.5);
  ctx.lineTo(12, -330);
  ctx.stroke();
  // nose and a grim, set mouth
  ctx.strokeStyle = "rgba(150,100,60,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -318);
  ctx.lineTo(-11, -308);
  ctx.stroke();
  ctx.strokeStyle = "#7a3a28";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-12, -303);
  ctx.lineTo(2, -302);
  ctx.stroke();
}

// A brass storm lantern, lit: frame, glowing core, warm pool.
// Unlit, it is cold brass and dark glass. scale makes it the
// huge storm lantern the keeper carries, not a speck in her hand.
export function drawLantern(ctx, x, y, t, lit = true, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const flick = lit ? 0.85 + 0.15 * Math.sin(t * 3.1) : 0;
  if (lit) glow(ctx, 0, 10, 60, "#ffd76a", 0.4 * flick);
  ctx.fillStyle = PAL.brassDark;
  rr(ctx, -14, -18, 28, 40, 5);
  ctx.fill();
  ctx.fillStyle = lit ? `rgba(255,214,106,${flick})` : "#1d2f45";
  rr(ctx, -9, -12, 18, 28, 4);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = "#fff3c4";
    rr(ctx, -4, -6, 8, 16, 3);
    ctx.fill();
  }
  ctx.fillStyle = PAL.brass;
  ctx.fillRect(-16, -22, 32, 6);
  ctx.fillRect(-16, 22, 32, 5);
  ctx.strokeStyle = PAL.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -22, 8, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
}

// ---- MARA'S FACE, large --------------------------------------
// Painted once in a 100x120 box, scaled to any size: the decision
// panel's close-up and the dialogue portrait are the same face.
// Warm lantern gold on the lamp side, cold storm blue on the
// other; the eyes are the biggest thing in the box.
export function drawMaraFace(ctx, x, y, w, h, t = 0) {
  const s = Math.min(w / 100, h / 120);
  const ox = x + (w - 100 * s) / 2;
  const oy = y + (h - 120 * s) / 2;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(s, s);
  // storm behind her: dark blue, rain, a warm glow from the left
  ctx.fillStyle = "#1a2340";
  ctx.fillRect(0, 0, 100, 120);
  glow(ctx, 0, 60, 90, "#ffd76a", 0.35);
  ctx.strokeStyle = "rgba(200,215,255,0.3)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i += 1) {
    const rx = 6 + i * 9 + Math.sin(t + i) * 2;
    ctx.beginPath();
    ctx.moveTo(rx, (i * 13) % 120);
    ctx.lineTo(rx - 3, ((i * 13) % 120) + 12);
    ctx.stroke();
  }
  // hair: dark mass framing the face, bun, loose strand
  ctx.fillStyle = "#241610";
  ctx.beginPath();
  ctx.ellipse(50, 46, 34, 40, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(50, 52, 36, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8b98d";
  ctx.beginPath();
  ctx.ellipse(50, 58, 28, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  // one skin, one light: a soft linear gradient across the face,
  // warm gold on the lamp side fading to a warm dark shadow on
  // the storm side. NO hard half-ellipse edges — a hard seam
  // down the middle of the face reads as a mask.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(50, 58, 28, 36, 0, 0, Math.PI * 2);
  ctx.clip();
  const lg = ctx.createLinearGradient(22, 0, 78, 0);
  lg.addColorStop(0, "rgba(255,214,106,0.30)");
  lg.addColorStop(0.45, "rgba(255,214,106,0)");
  lg.addColorStop(1, "rgba(60,30,15,0.32)");
  ctx.fillStyle = lg;
  ctx.fillRect(22, 22, 56, 72);
  ctx.restore();
  // tired shadows: soft and small, or they read as brown patches
  // pasted on her cheeks.
  ctx.fillStyle = "rgba(150,100,60,0.30)";
  ctx.beginPath();
  ctx.ellipse(38, 66, 6, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(63, 66, 5.5, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff8ea";
  ctx.beginPath();
  ctx.ellipse(38, 57, 6, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(63, 57, 5.5, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241610";
  circle(ctx, 37, 57, 3);
  ctx.fill();
  circle(ctx, 62, 57, 2.8);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  circle(ctx, 35.8, 55.8, 1.2);
  ctx.fill();
  circle(ctx, 60.8, 55.8, 1.1);
  ctx.fill();
  // upper lids, heavy: a dark line over the top of each eye
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(38, 57, 6.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(63, 57, 6, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // brows: thin, short, nearly straight, close above the eyes —
  // determined, not furious. Thick long bars read as anger.
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(32, 48);
  ctx.lineTo(45, 50);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(55, 50);
  ctx.lineTo(68, 48);
  ctx.stroke();
  // nose shadow, short and light — a scratch mark, not a line
  ctx.strokeStyle = "rgba(150,100,60,0.6)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(48, 64);
  ctx.lineTo(46, 72);
  ctx.stroke();
  ctx.strokeStyle = "#7a3a28";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(40, 84);
  ctx.lineTo(60, 84);
  ctx.stroke();
  // loose strand across her cheek
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(76, 30);
  ctx.quadraticCurveTo(84, 55 + Math.sin(t * 2) * 3, 76, 82);
  ctx.stroke();
  // the yellow oilskin scarf at her throat, not a red bar: a
  // folded band with a knot, the color the eye remembers her by
  ctx.fillStyle = "#f2c230";
  ctx.fillRect(0, 102, 100, 18);
  ctx.fillStyle = "#d8a93c";
  ctx.fillRect(0, 112, 100, 4);
  ctx.fillStyle = "#e8b93a";
  circle(ctx, 50, 111, 7);
  ctx.fill();
  ctx.restore();
}

// ---- BRAM, full figure ---------------------------------------
// Drawn facing RIGHT in local space (toward Mara and the lamp),
// feet at (0, 0), about 295px tall at scale 1. Navy oilskin,
// captain's cap, a big grey beard, arms crossed: the man who
// has watched this harbor for forty years.
export function drawBram(ctx, x, floorY, scale, opts = {}) {
  const { facing = 1, t = 0 } = opts;
  ctx.save();
  ctx.translate(x, floorY);
  ctx.scale(facing * scale, scale);

  // ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 46, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // boots
  ctx.fillStyle = "#1c1410";
  rr(ctx, -24, -24, 20, 24, 5);
  ctx.fill();
  rr(ctx, 4, -24, 20, 24, 5);
  ctx.fill();

  // navy oilskin coat: A-line, brass buttons, belt
  ctx.fillStyle = "#2c3e55";
  ctx.beginPath();
  ctx.moveTo(-34, -258);
  ctx.lineTo(34, -258);
  ctx.lineTo(50, -30);
  ctx.lineTo(-50, -30);
  ctx.closePath();
  ctx.fill();
  // shadow side and a cold rim of storm light
  ctx.fillStyle = "rgba(16,24,40,0.55)";
  ctx.beginPath();
  ctx.moveTo(-6, -258);
  ctx.lineTo(-34, -258);
  ctx.lineTo(-50, -30);
  ctx.lineTo(-6, -30);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(160,190,230,0.5)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(34, -256);
  ctx.lineTo(50, -32);
  ctx.stroke();
  // belt + buckle, buttons
  ctx.fillStyle = "#241a12";
  ctx.fillRect(-44, -150, 88, 14);
  ctx.fillStyle = PAL.brassLight;
  ctx.fillRect(-8, -152, 16, 18);
  ctx.fillStyle = "#241a12";
  ctx.fillRect(-3, -147, 6, 8);
  for (const by of [-242, -208, -174]) {
    circle(ctx, 0, by, 4.5);
    ctx.fillStyle = PAL.brassLight;
    ctx.fill();
  }

  // arms crossed over his chest
  ctx.strokeStyle = "#24344a";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-30, -238);
  ctx.lineTo(26, -212);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(30, -238);
  ctx.lineTo(-26, -208);
  ctx.stroke();
  // hands tucked at the elbows
  ctx.fillStyle = "#d9a67c";
  circle(ctx, 28, -211, 7);
  ctx.fill();
  circle(ctx, -28, -207, 7);
  ctx.fill();

  // head: captain's cap, weathered face, big grey beard
  drawBramHead(ctx, t);
  ctx.restore();
}

function drawBramHead(ctx, t) {
  // beard first, behind the face: a big grey mass down his chest
  ctx.fillStyle = "#cfc8bd";
  ctx.beginPath();
  ctx.ellipse(2, -238, 24, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  // beard strands
  ctx.strokeStyle = "rgba(120,110,95,0.6)";
  ctx.lineWidth = 1.6;
  for (const bx of [-12, -4, 4, 12]) {
    ctx.beginPath();
    ctx.moveTo(bx, -252);
    ctx.quadraticCurveTo(bx + 2, -232, bx - 2, -214);
    ctx.stroke();
  }
  // face
  ctx.fillStyle = "#d9a67c";
  ctx.beginPath();
  ctx.ellipse(0, -268, 21, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // weather lines on his cheeks
  ctx.strokeStyle = "rgba(140,90,50,0.5)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-14, -262);
  ctx.lineTo(-8, -254);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -262);
  ctx.lineTo(8, -254);
  ctx.stroke();
  // heavy grey brows, kind tired eyes with bags
  ctx.strokeStyle = "#8a8378";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-16, -278);
  ctx.lineTo(-4, -276);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, -276);
  ctx.lineTo(16, -278);
  ctx.stroke();
  ctx.fillStyle = "#fff8ea";
  ctx.beginPath();
  ctx.ellipse(-10, -270, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(10, -270, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241610";
  circle(ctx, -10, -270, 2.6);
  ctx.fill();
  circle(ctx, 10, -270, 2.6);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  circle(ctx, -11, -271.4, 1);
  ctx.fill();
  circle(ctx, 9, -271.4, 1);
  ctx.fill();
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(-10, -270, 5.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, -270, 5.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // bags under the eyes: forty years of night watches
  ctx.strokeStyle = "rgba(140,90,50,0.55)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-10, -262, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, -262, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // mustache over the mouth, beard below
  ctx.fillStyle = "#cfc8bd";
  ctx.beginPath();
  ctx.ellipse(0, -250, 13, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // captain's cap: navy crown, black brim, brass badge
  ctx.fillStyle = "#22303f";
  ctx.beginPath();
  ctx.ellipse(0, -288, 24, 9, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-24, -292, 48, 8);
  ctx.fillStyle = "#141a24";
  ctx.beginPath();
  ctx.ellipse(8, -284, 18, 4, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = PAL.brassLight;
  circle(ctx, 0, -290, 4);
  ctx.fill();
  ctx.fillStyle = "#22303f";
  circle(ctx, 0, -290, 2);
  ctx.fill();
}

// ---- BRAM'S FACE, large --------------------------------------
// Same 100x120 box as Mara's face: cap, weathered skin, heavy
// grey brows, kind tired eyes, and the big grey beard filling
// the lower half of the box.
export function drawBramFace(ctx, x, y, w, h, t = 0) {
  const s = Math.min(w / 100, h / 120);
  const ox = x + (w - 100 * s) / 2;
  const oy = y + (h - 120 * s) / 2;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(s, s);
  // warm dark behind him: the harbor office, lamp-lit
  ctx.fillStyle = "#241d2e";
  ctx.fillRect(0, 0, 100, 120);
  glow(ctx, 20, 20, 70, "#ffd76a", 0.3);
  // beard mass, behind the face
  ctx.fillStyle = "#cfc8bd";
  ctx.beginPath();
  ctx.ellipse(50, 92, 34, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(120,110,95,0.6)";
  ctx.lineWidth = 1.6;
  for (const bx of [26, 38, 50, 62, 74]) {
    ctx.beginPath();
    ctx.moveTo(bx, 78);
    ctx.quadraticCurveTo(bx + 3, 96, bx - 2, 112);
    ctx.stroke();
  }
  // weathered face
  ctx.fillStyle = "#d9a67c";
  ctx.beginPath();
  ctx.ellipse(50, 52, 29, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(140,90,50,0.5)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(30, 48);
  ctx.lineTo(36, 58);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(70, 48);
  ctx.lineTo(64, 58);
  ctx.stroke();
  // heavy grey brows, kind tired eyes with bags
  ctx.strokeStyle = "#8a8378";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(30, 44);
  ctx.lineTo(44, 46);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(56, 46);
  ctx.lineTo(70, 44);
  ctx.stroke();
  ctx.fillStyle = "#fff8ea";
  ctx.beginPath();
  ctx.ellipse(38, 54, 6, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(62, 54, 6, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241610";
  circle(ctx, 38, 54, 3.2);
  ctx.fill();
  circle(ctx, 62, 54, 3.2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  circle(ctx, 36.8, 52.6, 1.2);
  ctx.fill();
  circle(ctx, 60.8, 52.6, 1.2);
  ctx.fill();
  ctx.strokeStyle = "#241610";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(38, 54, 6.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(62, 54, 6.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.strokeStyle = "rgba(140,90,50,0.55)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(38, 63, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(62, 63, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // mustache, then the cap with its brass badge
  ctx.fillStyle = "#cfc8bd";
  ctx.beginPath();
  ctx.ellipse(50, 76, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#22303f";
  ctx.beginPath();
  ctx.ellipse(50, 22, 34, 12, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(16, 18, 68, 10);
  ctx.fillStyle = "#141a24";
  ctx.beginPath();
  ctx.ellipse(56, 28, 26, 5, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = PAL.brassLight;
  circle(ctx, 50, 20, 5);
  ctx.fill();
  ctx.fillStyle = "#22303f";
  circle(ctx, 50, 20, 2.5);
  ctx.fill();
  // navy collar at the bottom
  ctx.fillStyle = "#2c3e55";
  ctx.fillRect(0, 112, 100, 8);
  ctx.restore();
}

// ---- PORTRAIT -------------------------------------------------
// A large painted portrait in a brass frame, for the dialogue
// box: the speaker's face dominates the box when they speak.
export function drawPortrait(ctx, who, x, y, w, h, t = 0) {
  ctx.save();
  // brass frame
  ctx.fillStyle = "#241d33";
  rr(ctx, x - 3, y - 3, w + 6, h + 6, 8);
  ctx.fill();
  ctx.strokeStyle = PAL.brass;
  ctx.lineWidth = 3;
  rr(ctx, x - 3, y - 3, w + 6, h + 6, 8);
  ctx.stroke();
  // clip the face to the frame
  ctx.beginPath();
  rr(ctx, x, y, w, h, 5);
  ctx.clip();
  if (who === "bram") drawBramFace(ctx, x, y, w, h, t);
  else drawMaraFace(ctx, x, y, w, h, t);
  ctx.restore();
}
