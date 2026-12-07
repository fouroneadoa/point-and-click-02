// paint.js — the painterly toolkit: canvas helpers, the dusk sky,
// the rain, and the sea that climbs into the lamp. One job: make
// the world feel painted, not diagrammed. Every stroke is seeded,
// so the same seed paints the same sky twice.
// Palette: cold storm blue against warm lamp gold — the two tones
// of the whole game. Warm light always means Mara and the lamp;
// cold blue always means the storm and the tide.
export const PAL = {
  skyTop: "#141b33",
  skyMid: "#2c2a4a",
  skyLow: "#7a3b4f",
  horizon: "#ff8a4a",
  seaDeep: "#0d1e33",
  sea: "#16324a",
  seaLight: "#2a5a7a",
  moon: "#f4ead0",
  brass: "#c9973f",
  brassDark: "#8a6420",
  brassLight: "#ffd76a",
  gold: "#ffd76a",
  ember: "#ff8a4a",
  wall: "#3a3348",
  wallDark: "#2a2438",
  floor: "#4a3423",
  floorDark: "#332416",
  cream: "#e8dcc0",
  ink: "#14101e",
};

// Rounded-rectangle path, for panels, jars and buttons.
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
}

// A vertical linear gradient from a list of [stop, color] pairs.
export function vgrad(ctx, x, y, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [stop, color] of stops) g.addColorStop(stop, color);
  return g;
}

// A soft radial glow: warm light pooled on a surface.
export function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

// The dusk sky through the great window: indigo overhead, violet
// in the middle, ember at the horizon where the sun went down.
// Stars above, the moon high, all placed by the seeded rng.
export function drawDuskSky(ctx, rng, x, y, w, h, t) {
  ctx.save();
  ctx.fillStyle = vgrad(ctx, x, y, h, [
    [0, PAL.skyTop],
    [0.45, PAL.skyMid],
    [0.75, PAL.skyLow],
    [1, PAL.horizon],
  ]);
  ctx.fillRect(x, y, w, h);
  // stars, only in the dark upper half
  for (let i = 0; i < 90; i += 1) {
    const sx = x + rng() * w;
    const sy = y + rng() * h * 0.45;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i));
    ctx.globalAlpha = 0.25 + 0.55 * tw;
    ctx.fillStyle = "#e8ecff";
    ctx.fillRect(sx, sy, 1.6, 1.6);
  }
  ctx.globalAlpha = 1;
  // the moon, high over the sea
  const mx = x + w * 0.72;
  const my = y + h * 0.2;
  glow(ctx, mx, my, 90, "#f4ead0", 0.35);
  ctx.fillStyle = PAL.moon;
  circle(ctx, mx, my, 26);
  ctx.fill();
  ctx.fillStyle = "rgba(190,180,150,0.5)";
  circle(ctx, mx - 8, my - 5, 5);
  ctx.fill();
  circle(ctx, mx + 9, my + 8, 3.5);
  ctx.fill();
  ctx.restore();
}

// Diagonal rain streaks across a region, driven by time so the
// storm feels alive; seeded positions so a shot is identical.
export function drawRain(ctx, rng, x, y, w, h, t, count) {
  ctx.save();
  ctx.strokeStyle = "rgba(200,215,255,0.35)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < count; i += 1) {
    const rx = x + rng() * (w + 60);
    const ry = y + rng() * h;
    const fall = ((t * 260 + i * 47) % (h + 60)) - 30;
    const yy = y + ((ry - y + fall) % (h + 60));
    ctx.moveTo(rx, yy);
    ctx.lineTo(rx - 9, yy + 22);
  }
  ctx.stroke();
  ctx.restore();
}

// The sea outside the window: dark water, and the twist drawn on
// it — the tide spirals UP out of the sea and into the lamp.
// Seven boats sit on dry sand where the sea used to be.
export function drawSeaSpiral(ctx, rng, x, y, w, h, t, light) {
  ctx.save();
  // water
  ctx.fillStyle = vgrad(ctx, x, y, h, [
    [0, PAL.sea],
    [1, PAL.seaDeep],
  ]);
  ctx.fillRect(x, y, w, h);
  // glitter on the water, brighter near the lamp's glow
  for (let i = 0; i < 40; i += 1) {
    const gx = x + rng() * w;
    const gy = y + h * 0.45 + rng() * h * 0.5;
    ctx.globalAlpha = 0.1 + 0.25 * Math.abs(Math.sin(t + i));
    ctx.fillStyle = "#9fc4de";
    ctx.fillRect(gx, gy, 7, 1.6);
  }
  ctx.globalAlpha = 1;
  // dry sand: the tide went out, the boats are beached
  ctx.fillStyle = "#6b5636";
  ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  for (let i = 0; i < 8; i += 1) {
    ctx.fillRect(x + rng() * w, y + h * 0.68 + rng() * h * 0.26, 60, 3);
  }
  // the seven boats, small hulls with pale sails, on the sand
  for (let i = 0; i < 7; i += 1) {
    const bx = x + 40 + i * ((w - 80) / 6) + (rng() - 0.5) * 14;
    const by = y + h * 0.72 + (rng() - 0.5) * 10;
    drawBoat(ctx, bx, by, 1);
  }
  // THE SPIRAL: the tide climbing out of the sea into the lamp.
  // A rising helix of glowing water, wider at the sea, narrowing
  // as it climbs — the title, drawn on the map.
  const cx = x + w * 0.5;
  const baseY = y + h * 0.6;
  const topY = y + h * 0.06;
  ctx.strokeStyle = "rgba(120,200,235,0.75)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let s = 0; s <= 60; s += 1) {
    const f = s / 60;
    const yy = baseY + (topY - baseY) * f;
    const amp = (1 - f) * 70 + 8;
    const xx = cx + Math.sin(f * Math.PI * 5 + t * 0.8) * amp;
    if (s === 0) ctx.moveTo(xx, yy);
    else ctx.lineTo(xx, yy);
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(220,245,255,0.5)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let s = 0; s <= 60; s += 1) {
    const f = s / 60;
    const yy = baseY + (topY - baseY) * f;
    const amp = (1 - f) * 70 + 8;
    const xx = cx + Math.sin(f * Math.PI * 5 + t * 0.8 + 1.2) * amp;
    if (s === 0) ctx.moveTo(xx, yy);
    else ctx.lineTo(xx, yy);
  }
  ctx.stroke();
  // lamp light spills into the spiral when a LIGHT burns
  if (light > 0) {
    glow(ctx, cx, topY + 30, 120 + light * 40, "#ffd76a", 0.25 + light * 0.12);
  }
  ctx.restore();
}

// One small beached boat: dark hull, one pale sail.
export function drawBoat(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "#1c1410";
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(16, 0);
  ctx.lineTo(11, 9);
  ctx.lineTo(-11, 9);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8dcc0";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -20);
  ctx.lineTo(11, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Wet pier planks for the floor: long boards with gaps, a sheen
// of water, and the warm pool of the lamp's light on the wood.
export function drawFloor(ctx, rng, x, y, w, h, lampX) {
  ctx.save();
  ctx.fillStyle = PAL.floor;
  ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 5; i += 1) {
    const py = y + (i * h) / 5;
    ctx.fillStyle = i % 2 ? "#42301f" : "#4f3826";
    ctx.fillRect(x, py, w, h / 5 - 2);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(x, py + h / 5 - 2, w, 2);
    // grain
    ctx.strokeStyle = "rgba(0,0,0,0.18)";
    ctx.lineWidth = 1;
    for (let g = 0; g < 6; g += 1) {
      const gy = py + 4 + rng() * (h / 5 - 8);
      ctx.beginPath();
      ctx.moveTo(x + rng() * 200, gy);
      ctx.lineTo(x + 300 + rng() * 600, gy + (rng() - 0.5) * 3);
      ctx.stroke();
    }
  }
  // wet sheen: pale streaks catching the lamp
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = "#ffd76a";
  ctx.fillRect(lampX - 130, y, 260, h);
  ctx.globalAlpha = 1;
  ctx.restore();
}

// The great window's frame: thick dark mullions over the sky, an
// arched top, and the words of the twist written on the glass.
export function drawWindowFrame(ctx, x, y, w, h) {
  ctx.save();
  ctx.strokeStyle = "#241d33";
  ctx.lineWidth = 14;
  ctx.strokeRect(x, y, w, h);
  // arch
  ctx.beginPath();
  ctx.moveTo(x, y + 60);
  ctx.quadraticCurveTo(x + w / 2, y - 46, x + w, y + 60);
  ctx.lineWidth = 12;
  ctx.stroke();
  // mullions: one vertical, two horizontal
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.42);
  ctx.lineTo(x + w, y + h * 0.42);
  ctx.moveTo(x, y + h * 0.72);
  ctx.lineTo(x + w, y + h * 0.72);
  ctx.stroke();
  // the twist, written on the glass itself
  ctx.fillStyle = "rgba(232,220,192,0.85)";
  ctx.font = "700 15px Verdana, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("THE SEA CLIMBS", x + w * 0.28, y + 34);
  ctx.fillText("INTO THE LAMP", x + w * 0.74, y + 34);
  ctx.restore();
}

// The brass lamp tower: a tall brass housing on a stone base, a
// round lens, and — when a LIGHT burns — a beam and a warm glow.
// The lamp is the middle of the room and the middle of the game.
export function drawLampTower(ctx, x, baseY, h, light, t) {
  ctx.save();
  const topY = baseY - h;
  // glow first, behind everything
  if (light > 0) {
    glow(ctx, x, topY + h * 0.42, 200 + light * 50, "#ffd76a", 0.3 + light * 0.1);
  }
  // stone base
  ctx.fillStyle = "#3c3648";
  ctx.fillRect(x - 78, baseY - 26, 156, 26);
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fillRect(x - 78, baseY - 26, 156, 4);
  // brass body
  ctx.fillStyle = vgrad(ctx, x, topY, h, [
    [0, "#e8b95a"],
    [0.5, PAL.brass],
    [1, PAL.brassDark],
  ]);
  ctx.beginPath();
  ctx.moveTo(x - 52, baseY - 26);
  ctx.lineTo(x - 40, topY + 60);
  ctx.lineTo(x - 30, topY + 18);
  ctx.lineTo(x + 30, topY + 18);
  ctx.lineTo(x + 40, topY + 60);
  ctx.lineTo(x + 52, baseY - 26);
  ctx.closePath();
  ctx.fill();
  // roof cap
  ctx.fillStyle = PAL.brassDark;
  ctx.beginPath();
  ctx.moveTo(x - 34, topY + 20);
  ctx.lineTo(x, topY - 14);
  ctx.lineTo(x + 34, topY + 20);
  ctx.closePath();
  ctx.fill();
  circle(ctx, x, topY - 16, 6);
  ctx.fillStyle = PAL.brassLight;
  ctx.fill();
  // the lens: dark glass, or burning gold
  const lensY = topY + h * 0.42;
  if (light > 0) {
    const flick = 0.85 + 0.15 * Math.sin(t * 3.1);
    ctx.fillStyle = `rgba(255,214,106,${flick})`;
    circle(ctx, x, lensY, 34);
    ctx.fill();
    ctx.fillStyle = "#fff3c4";
    circle(ctx, x, lensY, 18);
    ctx.fill();
    // the beam, out the window to the sea
    ctx.save();
    ctx.globalAlpha = 0.16 + light * 0.05;
    ctx.fillStyle = "#ffd76a";
    ctx.beginPath();
    ctx.moveTo(x, lensY);
    ctx.lineTo(x - 260, lensY - 90);
    ctx.lineTo(x - 260, lensY + 40);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = "#1d2f45";
    circle(ctx, x, lensY, 34);
    ctx.fill();
    ctx.strokeStyle = "rgba(200,220,240,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, lensY, 34, Math.PI * 1.15, Math.PI * 1.6);
    ctx.stroke();
  }
  // three brass rivets under the lens
  ctx.fillStyle = "#5e4413";
  for (const dx of [-26, 0, 26]) {
    circle(ctx, x + dx, baseY - 64, 7);
    ctx.fill();
  }
  ctx.restore();
}

// The shelf of memory jars: three blue glasses on a brass rail,
// each with its name on the glass. Burned jars leave an empty
// hook; the carried jar is gone from the shelf.
export function drawJarsShelf(ctx, state, x, y, w) {
  ctx.save();
  // shelf board + brass rail
  ctx.fillStyle = "#2e2438";
  ctx.fillRect(x, y + 118, w, 14);
  ctx.fillStyle = PAL.brass;
  ctx.fillRect(x, y + 112, w, 5);
  const ids = ["anna", "tom", "ella"];
  ids.forEach((id, i) => {
    const jx = x + 34 + i * ((w - 68) / 2);
    // the shelf shows only the jars still ON it: a carried jar
    // leaves its hook empty (gold — she is holding it), a burned
    // jar leaves a grey hook. A jar must never appear twice.
    const present = state.jarsLeft.includes(id);
    if (!present) {
      const held = state.carriedJar === id;
      ctx.strokeStyle = held ? "rgba(255,215,106,0.9)" : "rgba(200,180,120,0.5)";
      ctx.lineWidth = held ? 3 : 2;
      ctx.beginPath();
      ctx.arc(jx, y + 96, 7, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }
    ctx.globalAlpha = 1;
    // glass jar
    ctx.fillStyle = "#7fb2d9";
    rr(ctx, jx - 26, y + 40, 52, 74, 10);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(jx - 20, y + 48, 8, 58);
    // cork + name
    ctx.fillStyle = "#8a6420";
    ctx.fillRect(jx - 14, y + 30, 28, 12);
    ctx.fillStyle = "#10243a";
    ctx.font = "700 13px Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(id.toUpperCase(), jx, y + 82);
  });
  ctx.fillStyle = PAL.cream;
  ctx.font = "700 12px Verdana, sans-serif";
  ctx.textAlign = "center";
  // short enough to fit inside the frame at this shelf position
  ctx.fillText("EACH BURNS FOR 1 LIGHT", x + w / 2, y + 152);
  ctx.restore();
}

// The tide gauge: a brass-rimmed dial, its needle rising with the
// tide, red past +10m.
export function drawGauge(ctx, tide, x, y, r) {
  ctx.save();
  glow(ctx, x, y, r + 26, "#ffd76a", 0.18);
  ctx.fillStyle = "#241d33";
  circle(ctx, x, y, r + 8);
  ctx.fill();
  ctx.fillStyle = "#f4ead0";
  circle(ctx, x, y, r);
  ctx.fill();
  // red zone past +10m
  ctx.strokeStyle = "#c0392b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r - 7, -Math.PI * 0.15, Math.PI * 0.25);
  ctx.stroke();
  // ticks
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 12; i += 1) {
    const a = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
    const x1 = x + Math.cos(a) * (r - 12);
    const y1 = y + Math.sin(a) * (r - 12);
    const x2 = x + Math.cos(a) * (r - 5);
    const y2 = y + Math.sin(a) * (r - 5);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  // needle: tide 0..12m maps across the dial
  const na = Math.PI * 0.75 + (tide / 12) * Math.PI * 1.5;
  ctx.strokeStyle = "#a83226";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(na) * (r - 14), y + Math.sin(na) * (r - 14));
  ctx.stroke();
  ctx.fillStyle = "#333";
  circle(ctx, x, y, 6);
  ctx.fill();
  ctx.restore();
}

// The keeper's logbook, open on its lectern: two pages, Anna's
// hand on the left, the ledger on the right.
export function drawLogbook(ctx, state, x, y, w, h) {
  ctx.save();
  // lectern
  ctx.fillStyle = "#241d33";
  ctx.beginPath();
  ctx.moveTo(x - 14, y + h);
  ctx.lineTo(x + w + 14, y + h);
  ctx.lineTo(x + w - 20, y + h + 22);
  ctx.lineTo(x + 20, y + h + 22);
  ctx.closePath();
  ctx.fill();
  // open pages
  ctx.fillStyle = "#efe6cf";
  rr(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = "#8a7a5a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 6);
  ctx.lineTo(x + w / 2, y + h - 6);
  ctx.stroke();
  // handwriting lines
  ctx.strokeStyle = "rgba(60,45,90,0.7)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 16 + i * 13);
    ctx.lineTo(x + w / 2 - 12, y + 14 + i * 13 + (i % 2) * 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + w / 2 + 12, y + 16 + i * 13);
    ctx.lineTo(x + w - 12, y + 14 + i * 13 + ((i + 1) % 2) * 3);
    ctx.stroke();
  }
  ctx.fillStyle = "#a83226";
  ctx.font = "700 11px Verdana, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Tide Verse,", x + w / 4, y + h - 10);
  ctx.fillText(state.verseKnown ? "Ledger p.2" : "Read me.", x + (w * 3) / 4, y + h - 10);
  ctx.restore();
}

// The brass speaking tube: it curls up the left wall from Bram's
// hands, with a flared mouthpiece at the top.
export function drawTube(ctx, x, y, h) {
  ctx.save();
  ctx.strokeStyle = PAL.brassDark;
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x - 30, y + h * 0.5, x + 10, y + 30);
  ctx.stroke();
  ctx.strokeStyle = PAL.brass;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x - 30, y + h * 0.5, x + 10, y + 30);
  ctx.stroke();
  // flared mouthpiece
  ctx.fillStyle = PAL.brass;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 34);
  ctx.lineTo(x + 28, y + 34);
  ctx.lineTo(x + 38, y + 6);
  ctx.lineTo(x - 18, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
