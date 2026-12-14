// cartoon.mjs — piezas del estilo "barbudo cartoon" dibujadas en canvas: caricatura plana, colores sólidos,
// contorno grueso #1a1218 en todo, fondos oscuros con viñeta, bokeh naranja, el barbudo, "ella" y el útero con ojitos.
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const C = await import(path.join(HERE, "kit/lib/core.mjs"));
const { clamp, lerp, rng } = C;
export const INK = "#2a1a18";
const SKIN = "#f1b38a", SKIN_S = "#d98f68", HAIR = "#1d191a", RED = "#ed5446", RED_S = "#d4443a", CHEEK = "#f0857f";

// ------------------------------------------------------------------ utilidades
const pxScale = (g) => { const m = g.getTransform(); return Math.hypot(m.a, m.b) || 1; };
export function vol(g, P, d = 14, a = .38, hl = .26) { // volumen: sombra interna abajo-derecha y brillo arriba-izquierda (difuminados)
  const sc = pxScale(g); if (d * sc < 1.5) return; g.save(); P(); g.clip(); g.filter = `blur(${(d * sc * .75).toFixed(1)}px)`; g.lineJoin = "round";
  g.save(); g.translate(-d, -d); P(); g.lineWidth = d * 2.4; g.strokeStyle = `rgba(35,12,10,${a})`; g.stroke(); g.restore();
  g.save(); g.translate(d * .8, d * .8); P(); g.lineWidth = d * 1.5; g.strokeStyle = `rgba(255,246,232,${hl})`; g.stroke(); g.restore(); g.restore(); }
export function shadeR(g, cx, cy, r, a = .4, hl = .3) { // sombreado radial dentro del recorte actual (luz arriba-izquierda)
  const gr = g.createRadialGradient(cx - r * .35, cy - r * .4, r * .05, cx, cy, r * 1.15); gr.addColorStop(0, `rgba(255,244,228,${hl})`); gr.addColorStop(.45, "rgba(255,244,228,0)"); gr.addColorStop(.75, "rgba(40,14,10,0)"); gr.addColorStop(1, `rgba(40,14,10,${a})`);
  g.fillStyle = gr; g.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); }
export function ink(g, pathFn, fillStyle, w = 6) { pathFn(); if (fillStyle) { g.fillStyle = fillStyle; g.fill(); vol(g, pathFn, 12, .34, .22); pathFn(); } g.lineWidth = w * .6; g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); }
const E = (g, x, y, rx, ry, r = 0) => () => { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), r, 0, Math.PI * 2); };
function shadeSide(g, pathFn, shade, dx = -38, dy = -14, base, fx) { // sombra en un lado: recorta y repinta la base desplazada
  g.save(); pathFn(); g.clip(); g.fillStyle = shade; g.fillRect(-2000, -2000, 4000, 4000); g.translate(dx, dy); pathFn(); g.fillStyle = base; g.fill(); g.restore(); }
export function thick(g, pts, w, col) { // trazo grueso con contorno
  const P = () => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); };
  g.lineJoin = "round"; g.lineCap = "round"; P(); g.lineWidth = w + 7; g.strokeStyle = INK; g.stroke(); P(); g.lineWidth = w; g.strokeStyle = col; g.stroke();
  const sc = pxScale(g); g.save(); g.filter = `blur(${(w * sc * .12).toFixed(1)}px)`; g.save(); g.translate(w * .14, w * .14); P(); g.lineWidth = w * .5; g.strokeStyle = "rgba(40,12,10,.28)"; g.stroke(); g.restore();
  g.save(); g.translate(-w * .2, -w * .2); P(); g.lineWidth = w * .22; g.strokeStyle = "rgba(255,248,236,.3)"; g.stroke(); g.restore(); g.restore(); }
export function bgToon(g, c0, c1, cx = 540, cy = 1000) {
  const gr = g.createRadialGradient(cx, cy, 60, cx, cy, 1250); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(-600, -600, 2280, 3120);
  g.save(); g.fillStyle = "rgba(20,20,24,.38)"; g.fillRect(-600, -600, 2280, 3120); const lg = g.createRadialGradient(cx - 200, cy - 500, 40, cx - 200, cy - 500, 900); lg.addColorStop(0, "rgba(255,240,220,.10)"); lg.addColorStop(1, "rgba(255,240,220,0)"); g.fillStyle = lg; g.fillRect(-600, -600, 2280, 3120); g.restore(); }
export function bokeh(g, t, n = 16, seed = 3) { const R = rng(seed);
  for (let i = 0; i < n; i++) { const x = R() * 1080, y = 450 + R() * 1350, r = 10 + R() * 34, ph = R() * 6;
    const px = x + Math.sin(t * .4 + ph) * 30, py = y - ((t * (12 + R() * 20) + R() * 400) % 500) + 250;
    const gr = g.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, `rgba(255,176,74,${.10 + .07 * Math.sin(t + ph)})`); gr.addColorStop(1, "rgba(255,176,74,0)"); g.fillStyle = gr; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); } }
export function halo(g, x, y, r, col, a = 1) { g.save(); g.globalAlpha = a; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
export function sweatDrop(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.moveTo(0, -34); g.bezierCurveTo(14, -12, 22, 2, 22, 12); g.arc(0, 12, 22, 0, Math.PI); g.bezierCurveTo(-22, 2, -14, -12, 0, -34); g.closePath(); }, "#7cc8ff", 5);
  g.beginPath(); g.ellipse(-8, 8, 5, 8, -.4, 0, 7); g.fillStyle = "rgba(255,255,255,.8)"; g.fill(); g.restore(); }
function handAt(g, x, y, r = 52, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot);
  ink(g, E(g, 0, 0, r, r * .92), SKIN, 6);
  for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * r * .36, -r * .5); g.lineTo(i * r * .36, -r * .1); g.lineWidth = 4; g.strokeStyle = "rgba(26,18,24,.6)"; g.stroke(); }
  ink(g, E(g, -r * .85, r * .15, r * .32, r * .2, -.6), SKIN, 5); g.restore(); }

// ------------------------------------------------------------------ cara compartida (ojos, cejas, mejillas)
function eye(g, x, y, o, side, lashes = false) {
  const rx = 60, ry = 68;
  if (o.wink && side > 0) { g.beginPath(); g.moveTo(x - 50, y + 6); g.quadraticCurveTo(x, y - 34, x + 50, y + 6); g.lineWidth = 10; g.strokeStyle = INK; g.lineCap = "round"; g.stroke(); return; }
  ink(g, E(g, x, y, rx, ry * (o.wide ? 1.12 : 1)), "#ffffff", 6);
  g.save(); E(g, x, y, rx - 3, ry - 3)(); g.clip();
  const lx = (o.look?.[0] || 0) * 26, ly = (o.look?.[1] || 0) * 26, pr = o.wide ? 18 : 25, ir = pr * 1.7, ix = x + lx, iy = y + ly + 6;
  { const wg = g.createLinearGradient(0, y - ry, 0, y + ry); wg.addColorStop(0, "rgba(120,70,60,.35)"); wg.addColorStop(.35, "rgba(120,70,60,0)"); wg.addColorStop(1, "rgba(120,90,90,.18)"); g.fillStyle = wg; g.fillRect(x - rx, y - ry, rx * 2, ry * 2); }
  { const ic = o.iris || "#7a5232", igr = g.createRadialGradient(ix, iy, pr * .5, ix, iy, ir); igr.addColorStop(0, "#c89a5e"); igr.addColorStop(.55, ic); igr.addColorStop(1, "#2e1c12"); g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.fillStyle = igr; g.fill();
    for (let k = 0; k < 18; k++) { const an = k / 18 * Math.PI * 2; g.beginPath(); g.moveTo(ix + Math.cos(an) * pr * .95, iy + Math.sin(an) * pr * .95); g.lineTo(ix + Math.cos(an) * ir * .92, iy + Math.sin(an) * ir * .92); g.lineWidth = 1.6; g.strokeStyle = "rgba(255,220,170,.28)"; g.stroke(); }
    g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.lineWidth = 2.5; g.strokeStyle = "rgba(30,15,10,.7)"; g.stroke(); }
  g.beginPath(); g.arc(ix, iy, pr * .78, 0, 7); g.fillStyle = "#120c0c"; g.fill();
  g.beginPath(); g.arc(ix - ir * .38, iy - ir * .4, pr * .36, 0, 7); g.fillStyle = "rgba(255,255,255,.95)"; g.fill(); g.beginPath(); g.arc(ix + ir * .35, iy + ir * .3, pr * .14, 0, 7); g.fillStyle = "rgba(255,255,255,.6)"; g.fill();
  const lid = o.lid || 0; if (lid > 0) { g.fillStyle = o.skin || SKIN; g.fillRect(x - rx, y - ry, rx * 2, ry * 2 * lid); g.beginPath(); g.moveTo(x - rx, y - ry + ry * 2 * lid); g.lineTo(x + rx, y - ry + ry * 2 * lid); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  g.restore();
  if (lashes) for (let i = 0; i < 3; i++) { const a = -2.3 + i * .35 + (side > 0 ? 1.0 : 0); const bx = x + Math.cos(a) * rx * .96, by = y + Math.sin(a) * ry * .96;
    g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a) * 22, by + Math.sin(a) * 22); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
}
function brow(g, x, y, side, raise = 0, tilt = 0, w = 120, th = 26) { g.save(); g.translate(x, y - raise); g.rotate(tilt * side);
  ink(g, () => { g.beginPath(); g.roundRect(-w / 2, -th / 2, w, th, th / 2); }, HAIR, 4); g.restore(); }
function cheeks(g, y = 62, sep = 150) { for (const s of [-1, 1]) { const gr = g.createRadialGradient(s * sep, y, 4, s * sep, y, 62); gr.addColorStop(0, "rgba(232,110,100,.55)"); gr.addColorStop(1, "rgba(232,110,100,0)"); g.fillStyle = gr; g.fillRect(s * sep - 70, y - 70, 140, 140); } }
function mouthShape(g, kind, x, y, o = {}) {
  const dark = "#4a1520";
  if (kind === "flat") { g.beginPath(); g.moveTo(x - 34, y + 4); g.quadraticCurveTo(x, y + 8, x + 30, y - 2); g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = "round"; g.stroke(); }
  else if (kind === "smirk") { g.beginPath(); g.moveTo(x - 30, y + 6); g.quadraticCurveTo(x + 6, y + 10, x + 34, y - 10); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  else if (kind === "O") { ink(g, E(g, x, y + 6, 24, 32), dark, 6); g.beginPath(); g.ellipse(x, y + 24, 14, 9, 0, 0, 7); g.fillStyle = "#e86a7a"; g.fill(); }
  else if (kind === "open" || kind === "smile") { const h = kind === "open" ? 62 : 52;
    const P = () => { g.beginPath(); g.moveTo(x - 50, y - 8); g.quadraticCurveTo(x, y - 2 + (kind === "open" ? -6 : 4), x + 50, y - 8); g.quadraticCurveTo(x + 44, y + h, x, y + h); g.quadraticCurveTo(x - 44, y + h, x - 50, y - 8); g.closePath(); };
    P(); g.fillStyle = dark; g.fill(); g.save(); P(); g.clip(); g.fillStyle = "#fff"; g.fillRect(x - 60, y - 20, 120, 28); g.beginPath(); g.ellipse(x, y + h, 34, 22, 0, 0, 7); g.fillStyle = "#e86a7a"; g.fill(); g.restore(); P(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  else if (kind === "grin") { const w2 = o.w || 104, h2 = o.h || 46; ink(g, () => { g.beginPath(); g.roundRect(x - w2 / 2, y - h2 / 2, w2, h2, 14); }, "#ffffff", 6);
    g.beginPath(); g.moveTo(x - w2 / 2, y); g.lineTo(x + w2 / 2, y); for (let i = 1; i < 5; i++) { g.moveTo(x - w2 / 2 + i * w2 / 5, y - h2 / 2); g.lineTo(x - w2 / 2 + i * w2 / 5, y + h2 / 2); } g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  else if (kind === "wavy") { g.beginPath(); for (let i = 0; i <= 6; i++) { const px = x - 42 + i * 14, py = y + (i % 2 ? -8 : 8); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.lineWidth = 7; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
}

// ------------------------------------------------------------------ el barbudo (centro de la cara en 0,0; cabeza ≈ 460 px de ancho a escala 1)
// o: {look:[x,y], brows:[raiseL, raiseR], tilt:[l, r], lid, mouth, wide, wink, sweat, t, body, arms:{L:[x,y], R:[x,y]}, cover, holdL, holdR}
export function barbudo(g, x, y, s, o = {}) {
  const t = o.t || 0, R = rng(12);
  g.save(); g.translate(x, y); g.scale(s, s);
  // cuerpo
  if (o.body) {
    ink(g, () => { g.beginPath(); g.roundRect(-62, 220, 124, 120, 30); }, SKIN, 6);
    const torso = () => { g.beginPath(); g.moveTo(-300, 900); g.lineTo(-305, 470); g.quadraticCurveTo(-292, 335, -150, 318); g.lineTo(150, 318); g.quadraticCurveTo(292, 335, 305, 470); g.lineTo(300, 900); g.closePath(); };
    torso(); g.fillStyle = RED; g.fill(); shadeSide(g, torso, RED_S, -70, 0, RED); g.save(); torso(); g.clip(); shadeR(g, 0, 640, 420, .45, .22); { const sg = g.createRadialGradient(0, 360, 40, 0, 360, 300); sg.addColorStop(0, "rgba(30,8,8,.45)"); sg.addColorStop(1, "rgba(30,8,8,0)"); g.fillStyle = sg; g.fillRect(-320, 300, 640, 400); } vol(g, torso, 26, .3, .18); g.restore(); torso(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    ink(g, () => { g.beginPath(); g.moveTo(-96, 322); g.quadraticCurveTo(0, 420, 96, 322); }, null, 7);
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 200, 600); g.quadraticCurveTo(sd * 170, 700, sd * 210, 800); g.lineWidth = 5; g.strokeStyle = "rgba(26,18,24,.35)"; g.stroke(); }
    const arm = (sd, hand, item) => { const sh = [sd * 270, 420], el = [sd * 390, lerp(640, 560, clamp((640 - hand[1]) / 400))];
      thick(g, [sh, el], 104, sd > 0 ? RED_S : RED); thick(g, [[lerp(sh[0], el[0], .55), lerp(sh[1], el[1], .55)], el, hand], 74, SKIN);
      if (item) item(hand[0], hand[1] - 40); handAt(g, hand[0], hand[1], 54, sd * .3); };
    if (o.arms) { arm(-1, o.arms.L, o.holdL); if (!o.cover) arm(1, o.arms.R, o.holdR); }
  }
  // pelo en picos detrás
  { const N = 15; g.beginPath(); for (let i = 0; i <= N * 2; i++) { const a = Math.PI * (1.08 - 1.16 * i / (N * 2)) + Math.PI, r = i % 2 ? 330 + (i % 4 === 1 ? 26 : 0) : 238; const px = Math.cos(a) * r * 1.02, py = Math.sin(a) * r * 1.05 - 20 + Math.sin(t * 2 + i) * 2;
      i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fillStyle = HAIR; g.fill(); g.save(); g.clip(); shadeR(g, 0, -60, 340, .5, .22); for (let i = 0; i < 120; i++) { const a = Math.PI * (1.05 + R() * .9), r0 = 200 + R() * 60, r1 = r0 + 40 + R() * 70; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 - 20); g.lineTo(Math.cos(a + .03) * r1, Math.sin(a + .03) * r1 - 20); g.lineWidth = 2 + R() * 2; g.strokeStyle = R() < .5 ? "rgba(120,105,110,.35)" : "rgba(0,0,0,.35)"; g.stroke(); } g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.15 + i * .11); g.beginPath(); g.moveTo(Math.cos(a) * 250, Math.sin(a) * 250 - 20); g.lineTo(Math.cos(a) * 305, Math.sin(a) * 310 - 20); g.lineWidth = 6; g.strokeStyle = "#4a4044"; g.stroke(); } }
  // orejas
  for (const sd of [-1, 1]) { ink(g, E(g, sd * 232, 20, 52, 62), SKIN, 6); g.beginPath(); g.arc(sd * 236, 22, 26, sd > 0 ? -1.2 : 1.9, sd > 0 ? 1.2 : 4.4); g.lineWidth = 5; g.strokeStyle = SKIN_S; g.stroke(); }
  // cara con sombra lateral, pecas y brillo
  const face = E(g, 0, 10, 226, 266);
  face(); g.fillStyle = SKIN; g.fill(); shadeSide(g, face, SKIN_S, -46, -10, SKIN);
  g.save(); face(); g.clip(); shadeR(g, 0, 10, 250, .32, .3); vol(g, face, 22, .3, .2); face(); g.clip();
  for (let i = 0; i < 24; i++) { g.beginPath(); g.arc(-170 + R() * 340, -60 + R() * 150, 3 + R() * 2, 0, 7); g.fillStyle = "rgba(190,110,80,.35)"; g.fill(); }
  // entradas: línea de pelo alta en las sienes y pico al centro
  const hl = () => { g.beginPath(); g.moveTo(-260, -40); g.quadraticCurveTo(-230, -150, -150, -200); g.quadraticCurveTo(-60, -150, 0, -150); g.quadraticCurveTo(60, -150, 150, -200); g.quadraticCurveTo(230, -150, 260, -40); g.lineTo(300, -400); g.lineTo(-300, -400); g.closePath(); };
  hl(); g.fillStyle = HAIR; g.fill(); g.restore();
  g.beginPath(); g.moveTo(-226, -60); g.quadraticCurveTo(-210, -150, -150, -198); g.quadraticCurveTo(-60, -150, 0, -150); g.quadraticCurveTo(60, -150, 150, -198); g.quadraticCurveTo(210, -150, 226, -60); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  face(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.save(); g.globalAlpha = .3; g.beginPath(); g.ellipse(-70, -150, 46, 14, -.2, 0, 7); g.fillStyle = "#fff"; g.fill(); g.restore();
  // ojos, cejas, nariz, mejillas
  const ey = -30; eye(g, -95, ey, o, -1); eye(g, 95, ey, o, 1);
  const br = o.brows || [0, 0], tl = o.tilt || [0, 0]; brow(g, -95, -122, -1, br[0], tl[0]); brow(g, 95, -122, 1, br[1], tl[1]);
  cheeks(g, 70, 152);
  ink(g, E(g, 0, 60, 40, 34), SKIN, 6); g.beginPath(); g.ellipse(-12, 50, 10, 6, -.4, 0, 7); g.fillStyle = "rgba(255,255,255,.75)"; g.fill();
  for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 16, 74, 7, 0, 7); g.fillStyle = "rgba(120,50,40,.6)"; g.fill(); }
  // barba grande con hueco para la boca
  const beard = () => { g.beginPath(); g.moveTo(-232, -10); g.lineTo(-206, -10); g.bezierCurveTo(-196, 80, -130, 112, -64, 112); g.lineTo(64, 112); g.bezierCurveTo(130, 112, 196, 80, 206, -10); g.lineTo(232, -10);
    g.bezierCurveTo(236, 210, 130, 372, 0, 380); g.bezierCurveTo(-130, 372, -236, 210, -232, -10); g.closePath(); };
  beard(); g.fillStyle = HAIR; g.fill(); g.save(); beard(); g.clip(); shadeR(g, 0, 180, 260, .45, .18);
  for (let i = 0; i < 260; i++) { const px = -200 + R() * 400, py = 120 + R() * 240; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 6, py + 14, px + 2, py + 26); g.lineWidth = 1.5 + R() * 2; g.strokeStyle = R() < .6 ? "rgba(110,95,100,.5)" : "rgba(0,0,0,.5)"; g.stroke(); }
  g.restore(); beard(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  ink(g, E(g, 0, 182, 66, 50), SKIN, 6);
  mouthShape(g, o.mouth || "flat", 0, 186, o);
  ink(g, () => { g.beginPath(); g.moveTo(-100, 140); g.quadraticCurveTo(-52, 98, 0, 128); g.quadraticCurveTo(52, 98, 100, 140); g.quadraticCurveTo(52, 152, 0, 144); g.quadraticCurveTo(-52, 152, -100, 140); g.closePath(); }, HAIR, 5);
  // mano tapando la boca
  if (o.cover) { const k = o.cover; thick(g, [[270, 420], [lerp(390, 300, k), lerp(640, 500, k)], [lerp(330, 40, k), lerp(560, 190, k)]], 74, SKIN); g.save(); g.translate(lerp(330, 40, k), lerp(560, 190, k)); g.rotate(-.25);
    ink(g, () => { g.beginPath(); g.roundRect(-110, -62, 200, 124, 56); }, SKIN, 7); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-60 + i * 44, -60); g.lineTo(-60 + i * 44, -10); g.lineWidth = 5; g.strokeStyle = "rgba(26,18,24,.6)"; g.stroke(); }
    ink(g, E(g, 92, 20, 34, 22, -.8), SKIN, 6); g.restore(); }
  const sw = o.sweat || 0; if (sw > 0) { sweatDrop(g, 250, -150 + 30 * ((t * 1.4) % 1), 1.2, sw); sweatDrop(g, -262, -40 + 26 * ((t * 1.1 + .5) % 1), 1, sw); }
  g.restore();
}

// ------------------------------------------------------------------ "ella": misma caricatura, pelo largo, sin barba
export function ella(g, x, y, s, o = {}) {
  const t = o.t || 0, SK = o.skin || "#f5c09c", SKS = o.skinS || "#dd9c78", HR = o.hair || "#3b2420", SH = o.shirt || "#8a5cd6", SHS = o.shirtS || "#6e44b8";
  g.save(); g.translate(x, y); g.scale(s, s);
  const hairP = () => { g.beginPath(); g.moveTo(-250, -60); g.bezierCurveTo(-300, -380, 300, -380, 250, -60); g.bezierCurveTo(290, 150, 300, 330, 250, 470); g.lineTo(-250, 470); g.bezierCurveTo(-300, 330, -290, 150, -250, -60); g.closePath(); };
  hairP(); g.fillStyle = HR; g.fill(); g.save(); hairP(); g.clip(); shadeR(g, 0, 40, 380, .5, .25); { const Rh = rng(7); for (let i = 0; i < 160; i++) { const x0 = -270 + Rh() * 540, y0 = -300 + Rh() * 200; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + (x0 > 0 ? 30 : -30), y0 + 300, x0 + (x0 > 0 ? 10 : -10), y0 + 700); g.lineWidth = 1.5 + Rh() * 2; g.strokeStyle = Rh() < .5 ? "rgba(255,220,200,.12)" : "rgba(0,0,0,.25)"; g.stroke(); } } g.restore(); hairP(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  ink(g, () => { g.beginPath(); g.roundRect(-56, 200, 112, 120, 30); }, SK, 6);
  const torso = () => { g.beginPath(); g.moveTo(-280, 760); g.lineTo(-282, 440); g.quadraticCurveTo(-270, 330, -140, 312); g.lineTo(140, 312); g.quadraticCurveTo(270, 330, 282, 440); g.lineTo(280, 760); g.closePath(); };
  torso(); g.fillStyle = SH; g.fill(); shadeSide(g, torso, SHS, -70, 0, SH); g.save(); torso(); g.clip(); shadeR(g, 0, 560, 400, .45, .22); vol(g, torso, 24, .3, .18); g.restore(); torso(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  ink(g, () => { g.beginPath(); g.moveTo(-86, 316); g.quadraticCurveTo(0, 400, 86, 316); }, null, 6);
  for (const sd of [-1, 1]) ink(g, E(g, sd * 214, 30, 44, 54), SK, 6);
  const face = E(g, 0, 10, 210, 246); face(); g.fillStyle = SK; g.fill(); shadeSide(g, face, SKS, -44, -10, SK); g.save(); face(); g.clip(); shadeR(g, 0, 10, 240, .3, .3); vol(g, face, 20, .28, .2); g.restore(); face(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  // flequillo de lado
  g.save(); face(); g.clip(); ink(g, () => { g.beginPath(); g.moveTo(-240, -40); g.bezierCurveTo(-210, -200, -60, -120, 40, -170); g.bezierCurveTo(120, -110, 200, -150, 240, -40); g.lineTo(260, -300); g.lineTo(-260, -300); g.closePath(); }, HR, 6); g.restore();
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-180 + i * 80, -230); g.quadraticCurveTo(-150 + i * 80, -180, -170 + i * 80, -140); g.lineWidth = 5; g.strokeStyle = "#6a4438"; g.stroke(); }
  const oo = { ...o, skin: SK }; eye(g, -90, -10, oo, -1, true); eye(g, 90, -10, oo, 1, true);
  const br = o.brows || [0, 0], tl = o.tilt || [0, 0]; brow(g, -90, -104, -1, br[0], tl[0], 104, 18); brow(g, 90, -104, 1, br[1], tl[1], 104, 18);
  cheeks(g, 80, 140);
  g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(-18, 82, 4, 86); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  if (o.mouth === "pain") { mouthShape(g, "grin", 0, 150, { w: 92, h: 38 }); g.beginPath(); g.moveTo(-58, 146); g.lineTo(-46, 160); g.moveTo(58, 146); g.lineTo(46, 160); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  else if (o.mouth === "smile") mouthShape(g, "smile", 0, 140);
  else if (o.mouth === "flat" || o.mouth === "O" || o.mouth === "open") mouthShape(g, o.mouth, 0, 146);
  else if (o.mouth === "clench") mouthShape(g, "grin", 0, 150, { w: 110, h: 40 });
  else mouthShape(g, "wavy", 0, 150);
  if (o.vein > 0) { g.save(); g.globalAlpha = o.vein; g.translate(190, -200); g.scale(o.vein, o.vein); // marca de enojo
    for (const [rx, ry] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.beginPath(); g.moveTo(rx * 12, ry * 46); g.quadraticCurveTo(rx * 12, ry * 12, rx * 46, ry * 12);
      g.lineWidth = 22; g.strokeStyle = INK; g.lineCap = "round"; g.stroke(); g.lineWidth = 12; g.strokeStyle = "#ff3b3b"; g.stroke(); } g.restore(); }
  const sw = o.sweat || 0; if (sw > 0) { sweatDrop(g, 230, -130 + 30 * ((t * 1.3) % 1), 1.1, sw); sweatDrop(g, -238, -30 + 26 * ((t * 1.1 + .5) % 1), .9, sw); }
  g.restore();
}

// ------------------------------------------------------------------ útero con ojitos (órgano rojo con rayas blancas). lvl 1..4
export function uteroToon(g, x, y, s, { lvl = 1, t = 0 } = {}) {
  const pulse = lvl >= 3 ? .03 * (lvl - 2) * Math.sin(t * (lvl === 4 ? 14 : 8)) : 0;
  g.save(); g.translate(x, y); g.scale(s * (1 - pulse), s * (1 + pulse));
  if (lvl === 4) { halo(g, 0, -20, 430, "rgba(255,60,40,.55)", .75 + .25 * Math.sin(t * 6)); }
  // trompas como brazos y ovarios como puños
  for (const sd of [-1, 1]) { const shake = lvl >= 3 ? Math.sin(t * 20 + sd) * (lvl - 2) * 4 : 0;
    const P = [[sd * 120, -130], [sd * 220, -205 + (lvl >= 3 ? -20 : 0)], [sd * 300, -170], [sd * 300 + shake, -80 + (lvl === 4 ? -70 : 0)]];
    thick(g, P, 38, "#e8505b");
    for (let k = -1; k <= 1; k++) thick(g, [[sd * 300 + shake, -80 + (lvl === 4 ? -70 : 0)], [sd * (300 + 30) + k * 16 + shake, -40 + (lvl === 4 ? -70 : 0)]], 14, "#f07a84");
    ink(g, E(g, sd * 300 + shake, -86 + (lvl === 4 ? -70 : 0), 54, 44), "#f7b6a8", 6); }
  const body = () => { g.beginPath(); g.moveTo(-160, -110); g.bezierCurveTo(-160, -210, 160, -210, 160, -110); g.bezierCurveTo(160, -10, 74, 60, 58, 140); g.lineTo(58, 210); g.quadraticCurveTo(0, 236, -58, 210); g.lineTo(-58, 140); g.bezierCurveTo(-74, 60, -160, -10, -160, -110); g.closePath(); };
  const base = lvl === 4 ? "#e23c48" : "#e8505b"; body(); g.fillStyle = base; g.fill(); shadeSide(g, body, "#c23444", -40, -8, base);
  g.save(); body(); g.clip(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-150, 0 + i * 48); g.quadraticCurveTo(0, 30 + i * 48, 150, 0 + i * 48); g.lineWidth = 7; g.strokeStyle = "rgba(255,255,255,.75)"; g.stroke(); } g.restore();
  body(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(-70, -150, 40, 12, -.3, 0, 7); g.fillStyle = "rgba(255,255,255,.45)"; g.fill();
  // ojitos y cejas según el nivel
  for (const sd of [-1, 1]) { ink(g, E(g, sd * 56, -112, 38, 42), "#fff", 6); const look = lvl === 4 ? 0 : sd * -.2;
    g.beginPath(); g.arc(sd * 56 + look * 10, -104, lvl >= 3 ? 12 : 16, 0, 7); g.fillStyle = "#1a1416"; g.fill(); g.beginPath(); g.arc(sd * 56 - 5, -110, 5, 0, 7); g.fillStyle = "#fff"; g.fill();
    if (lvl === 1) { g.fillStyle = "#e8505b"; g.beginPath(); g.ellipse(sd * 56, -76, 40, 16, 0, 0, Math.PI); g.fill(); }
    const tilt = [-.25, 0, .35, .6][lvl - 1], raise = [14, 0, -6, -12][lvl - 1];
    g.save(); g.translate(sd * 56, -166 - raise); g.rotate(tilt * sd); ink(g, () => { g.beginPath(); g.roundRect(-40, -10, 80, 20, 10); }, HAIR, 4); g.restore(); }
  if (lvl === 1) { const P = () => { g.beginPath(); g.moveTo(-40, -40); g.quadraticCurveTo(0, 10, 40, -40); g.closePath(); }; ink(g, P, "#4a1520", 6); }
  else if (lvl === 2) { g.beginPath(); g.moveTo(-34, -30); g.lineTo(34, -34); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  else mouthShape(g, "grin", 0, -30, { w: lvl === 4 ? 120 : 90, h: lvl === 4 ? 56 : 40 });
  if (lvl >= 3) sweatDrop(g, 150, -190 + 26 * ((t * 1.3) % 1), .8);
  if (lvl === 4) for (let i = 0; i < 2; i++) { const ph = (t * .9 + i * .5) % 1; g.save(); g.globalAlpha = 1 - ph; ink(g, () => { g.beginPath(); for (let k = 0; k < 3; k++) g.arc(i ? 70 + k * 28 : -126 + k * 28, -230 - ph * 120, 22 - k * 4, 0, 7); }, "#f4f0f4", 5); g.restore(); }
  g.restore();
}

// ------------------------------------------------------------------ objetos cartoon
export function bolsaToon(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const B = () => { g.beginPath(); g.moveTo(-30, -150); g.lineTo(-30, -118); g.quadraticCurveTo(-110, -112, -110, -60); g.lineTo(-110, 120); g.quadraticCurveTo(-110, 150, -80, 150); g.lineTo(80, 150); g.quadraticCurveTo(110, 150, 110, 120); g.lineTo(110, -60); g.quadraticCurveTo(110, -112, 30, -118); g.lineTo(30, -150); g.closePath(); };
  B(); g.fillStyle = "#ff7a45"; g.fill(); shadeSide(g, B, "#e0582a", -30, 0, "#ff7a45");
  g.save(); B(); g.clip(); for (let k = -6; k < 8; k++) { g.beginPath(); g.moveTo(-110, k * 34); g.lineTo(110, k * 34 - 60); g.lineWidth = 5; g.strokeStyle = "rgba(170,50,20,.5)"; g.stroke(); } g.restore();
  B(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  ink(g, () => { g.beginPath(); g.roundRect(-40, -196, 80, 50, 10); }, "#4a4a52", 6); g.beginPath(); g.ellipse(-70, -50, 12, 34, 0, 0, 7); g.fillStyle = "rgba(255,255,255,.45)"; g.fill();
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-26 + i * 26, -214); g.bezierCurveTo(-6 + i * 26, -240, -46 + i * 26, -262, -26 + i * 26, -290); g.lineWidth = 7; g.strokeStyle = "rgba(255,255,255,.55)"; g.stroke(); }
  g.restore(); }
export function chocoToon(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const B = () => { g.beginPath(); g.moveTo(-90, -160); g.lineTo(40, -160); g.arc(70, -150, 32, Math.PI * 1.05, Math.PI * .5, true); g.arc(92, -108, 22, Math.PI * 1.3, Math.PI * .5, true); g.lineTo(90, 160); g.lineTo(-90, 160); g.closePath(); };
  B(); g.fillStyle = "#6b3a22"; g.fill(); B(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.save(); B(); g.clip(); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { ink(g, () => { g.beginPath(); g.roundRect(-80 + c * 84, -150 + r * 74, 76, 66, 10); }, "#8a4e2e", 4); g.beginPath(); g.moveTo(-72 + c * 84, -142 + r * 74); g.lineTo(-20 + c * 84, -142 + r * 74); g.lineWidth = 4; g.strokeStyle = "rgba(255,220,180,.5)"; g.stroke(); } g.restore();
  ink(g, () => { g.beginPath(); g.moveTo(-96, 40); for (let i = 0; i <= 8; i++) g.lineTo(-96 + i * 24, 40 + (i % 2 ? -14 : 4)); g.lineTo(96, 168); g.lineTo(-96, 168); g.closePath(); }, "#cfd3dc", 6);
  ink(g, () => { g.beginPath(); g.rect(-96, 86, 192, 82); }, "#d8383f", 6); g.beginPath(); g.moveTo(-96, 100); g.lineTo(96, 100); g.lineWidth = 5; g.strokeStyle = "#ffd35a"; g.stroke();
  g.restore(); }
export function maletin(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.roundRect(-50, -150, 100, 50, 22); }, null, 12); g.beginPath(); g.roundRect(-50, -150, 100, 50, 22); g.lineWidth = 6; g.strokeStyle = "#5a3826"; g.stroke();
  const B = () => { g.beginPath(); g.roundRect(-150, -110, 300, 210, 30); }; B(); g.fillStyle = "#7a4a30"; g.fill(); shadeSide(g, B, "#5e3622", -40, 0, "#7a4a30"); B(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  ink(g, E(g, 0, -5, 62, 62), "#ffffff", 6); ink(g, () => { g.beginPath(); g.moveTo(-14, -45); g.lineTo(14, -45); g.lineTo(14, -19); g.lineTo(40, -19); g.lineTo(40, 9); g.lineTo(14, 9); g.lineTo(14, 35); g.lineTo(-14, 35); g.lineTo(-14, 9); g.lineTo(-40, 9); g.lineTo(-40, -19); g.lineTo(-14, -19); g.closePath(); }, "#e8413a", 5);
  g.restore(); }

// ------------------------------------------------------------------ recámara de noche (para "ella")
export function recamara(g, t) {
  bgToon(g, "#3d2c40", "#110b14", 540, 1000);
  // ventana con luna y lluvia
  ink(g, () => { g.beginPath(); g.roundRect(700, 480, 300, 330, 14); }, "#1e2a52", 8);
  g.save(); g.beginPath(); g.roundRect(700, 480, 300, 330, 14); g.clip(); halo(g, 900, 570, 120, "rgba(255,240,200,.35)"); ink(g, E(g, 900, 570, 44, 44), "#fff2c8", 5);
  for (let i = 0; i < 18; i++) { const px = 700 + ((i * 53 + t * 60) % 320), py = 480 + ((i * 97 + t * 420) % 360); g.beginPath(); g.moveTo(px, py); g.lineTo(px - 6, py + 26); g.lineWidth = 3; g.strokeStyle = "rgba(160,190,255,.5)"; g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(850, 480); g.lineTo(850, 810); g.moveTo(700, 645); g.lineTo(1000, 645); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const sd of [0, 1]) ink(g, () => { const x0 = sd ? 1000 : 660; g.beginPath(); g.moveTo(x0, 460); g.lineTo(x0 + (sd ? 50 : 50), 460); g.quadraticCurveTo(x0 + (sd ? 30 : 20), 660, x0 + (sd ? 60 : 40), 860); g.lineTo(x0 + (sd ? 0 : 0) + (sd ? 10 : 0), 860); g.closePath(); }, "#7a3048", 6);
  // cuadro en la pared
  ink(g, () => { g.beginPath(); g.roundRect(110, 520, 200, 160, 8); }, "#c89048", 7); ink(g, () => { g.beginPath(); g.roundRect(130, 540, 160, 120, 4); }, "#2f6a78", 4);
  ink(g, () => { g.beginPath(); g.moveTo(130, 660); g.lineTo(190, 590); g.lineTo(230, 630); g.lineTo(260, 600); g.lineTo(290, 660); g.closePath(); }, "#3e8a5e", 4);
  // cabecera de la cama
  ink(g, () => { g.beginPath(); g.moveTo(250, 1340); g.lineTo(250, 900); g.quadraticCurveTo(250, 840, 310, 840); g.lineTo(990, 840); g.quadraticCurveTo(1050, 840, 1050, 900); g.lineTo(1050, 1340); g.closePath(); }, "#8a5a3a", 8);
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(330 + i * 150, 880); g.lineTo(330 + i * 150, 1300); g.lineWidth = 5; g.strokeStyle = "rgba(60,30,20,.4)"; g.stroke(); }
  ink(g, () => { g.beginPath(); g.roundRect(380, 900, 520, 170, 70); }, "#f2ecf6", 7);
  // buró con lámpara, pañuelos y vaso
  ink(g, () => { g.beginPath(); g.roundRect(30, 1240, 230, 320, 12); }, "#a0683e", 8); ink(g, () => { g.beginPath(); g.roundRect(50, 1300, 190, 90, 8); }, "#8a5632", 5); ink(g, E(g, 145, 1345, 12, 12), "#ffd35a", 4);
  halo(g, 150, 1090, 230, "rgba(255,200,110,.4)", .8 + .1 * Math.sin(t * 2));
  ink(g, () => { g.beginPath(); g.moveTo(130, 1240); g.lineTo(130, 1150); g.lineTo(170, 1150); g.lineTo(170, 1240); g.closePath(); }, "#d8c0a0", 5);
  ink(g, () => { g.beginPath(); g.moveTo(80, 1150); g.lineTo(110, 1040); g.lineTo(190, 1040); g.lineTo(220, 1150); g.closePath(); }, "#ffd88a", 6);
  ink(g, () => { g.beginPath(); g.roundRect(186, 1186, 64, 54, 6); }, "#9fd0e8", 4); ink(g, () => { g.beginPath(); g.moveTo(200, 1186); g.quadraticCurveTo(214, 1150, 232, 1170); g.lineTo(218, 1186); g.closePath(); }, "#ffffff", 4);
  // tapete
  ink(g, E(g, 560, 1760, 460, 70), "#5a3a6e", 7);
}
export function cobija(g, t) { // cobija delante de "ella"
  ink(g, () => { g.beginPath(); g.moveTo(240, 1640); g.lineTo(250, 1290); g.quadraticCurveTo(420, 1220, 640, 1250); g.quadraticCurveTo(880, 1230, 1060, 1300); g.lineTo(1070, 1640); g.closePath(); }, "#3fa7a0", 8);
  g.save(); g.beginPath(); g.moveTo(240, 1640); g.lineTo(250, 1290); g.quadraticCurveTo(420, 1220, 640, 1250); g.quadraticCurveTo(880, 1230, 1060, 1300); g.lineTo(1070, 1640); g.closePath(); g.clip();
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(200, 1330 + i * 60); g.quadraticCurveTo(640, 1300 + i * 60, 1100, 1340 + i * 60); g.lineWidth = 14; g.strokeStyle = i % 2 ? "rgba(255,255,255,.18)" : "rgba(20,80,80,.25)"; g.stroke(); } g.restore();
  for (const x0 of [420, 760]) { g.beginPath(); g.moveTo(x0, 1300); g.quadraticCurveTo(x0 + 30, 1420, x0 - 10, 1560); g.lineWidth = 5; g.strokeStyle = "rgba(26,18,24,.4)"; g.stroke(); }
}

// ------------------------------------------------------------------ "el chavo": joven sin barba, gorra hacia atrás y playera de un partido inventado
// o: {look, brows, tilt, lid, mouth, wide, wink, sweat, t, body, arms:{L,R}, holdL, holdR, logo}
export function chavo(g, x, y, s, o = {}) {
  const t = o.t || 0, R = rng(19), SK = "#e9a878", SKS = "#c98458", HR = "#2b1d16", CAP = "#1f5fbf", CAPS = "#174a96", SH = "#f1f0ec", SHS = "#cfcdc6";
  g.save(); g.translate(x, y); g.scale(s, s);
  if (o.body) {
    ink(g, () => { g.beginPath(); g.roundRect(-52, 200, 104, 140, 30); }, SK, 6);
    const torso = () => { g.beginPath(); g.moveTo(-285, 900); g.lineTo(-290, 470); g.quadraticCurveTo(-278, 338, -140, 322); g.lineTo(140, 322); g.quadraticCurveTo(278, 338, 290, 470); g.lineTo(285, 900); g.closePath(); };
    torso(); g.fillStyle = SH; g.fill(); shadeSide(g, torso, SHS, -60, 0, SH);
    g.save(); torso(); g.clip(); shadeR(g, 0, 640, 420, .4, .25);
    { const sg = g.createRadialGradient(0, 350, 30, 0, 350, 260); sg.addColorStop(0, "rgba(40,30,30,.35)"); sg.addColorStop(1, "rgba(40,30,30,0)"); g.fillStyle = sg; g.fillRect(-300, 300, 600, 400); }
    // emblema del partido inventado: círculo tricolor + estrella + palomita de voto
    if (o.logo !== false) { g.save(); g.translate(0, 600); const cols = ["#7b3fc4", "#ffc93a", "#19b3a6"];
      for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 118, -Math.PI / 2 + k * 2 * Math.PI / 3, -Math.PI / 2 + (k + 1) * 2 * Math.PI / 3); g.closePath(); g.fillStyle = cols[k]; g.fill(); }
      g.beginPath(); g.arc(0, 0, 118, 0, 7); g.lineWidth = 8; g.strokeStyle = "#ffffff"; g.stroke(); g.beginPath(); g.arc(0, 0, 128, 0, 7); g.lineWidth = 4; g.strokeStyle = "rgba(42,26,24,.6)"; g.stroke();
      g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 26 : 62, a = -Math.PI / 2 + k * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r - 6); } g.closePath(); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 3; g.strokeStyle = "rgba(42,26,24,.5)"; g.stroke();
      g.beginPath(); g.moveTo(-34, 62); g.lineTo(-10, 86); g.lineTo(38, 40); g.lineWidth = 14; g.strokeStyle = "#ffffff"; g.lineCap = "round"; g.lineJoin = "round"; g.stroke();
      for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 140, -150); g.lineTo(sd * 140, 150); g.lineWidth = 0; } g.restore();
      for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-290, 780 + i * 30); g.lineTo(290, 780 + i * 30); g.lineWidth = 16; g.strokeStyle = i ? "#ffc93a" : "#7b3fc4"; g.stroke(); } }
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 200, 620); g.quadraticCurveTo(sd * 170, 720, sd * 210, 830); g.lineWidth = 5; g.strokeStyle = "rgba(60,50,50,.25)"; g.stroke(); }
    vol(g, torso, 24, .28, .2); g.restore(); torso(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    ink(g, () => { g.beginPath(); g.moveTo(-92, 326); g.quadraticCurveTo(0, 410, 92, 326); }, null, 9);
    g.beginPath(); g.moveTo(-90, 330); g.quadraticCurveTo(0, 405, 90, 330); g.lineWidth = 8; g.strokeStyle = "#7b3fc4"; g.stroke();
    const arm = (sd, hand, item) => { const sh = [sd * 260, 420], el = [sd * 380, lerp(640, 560, clamp((640 - hand[1]) / 400))];
      thick(g, [sh, [lerp(sh[0], el[0], .5), lerp(sh[1], el[1], .5)]], 100, sd > 0 ? SHS : SH); thick(g, [[lerp(sh[0], el[0], .45), lerp(sh[1], el[1], .45)], el, hand], 70, SK);
      if (item) item(hand[0], hand[1] - 40); handAt(g, hand[0], hand[1], 52, sd * .3); };
    if (o.arms) { arm(-1, o.arms.L, o.holdL); arm(1, o.arms.R, o.holdR); }
  }
  // visera de la gorra (hacia atrás: asoma detrás de la cabeza)
  g.save(); g.rotate(-.12); ink(g, () => { g.beginPath(); g.ellipse(40, -312, 200, 46, -.05, 0, 7); }, CAPS, 6); g.restore();
  // orejas
  for (const sd of [-1, 1]) { ink(g, E(g, sd * 214, 30, 46, 58), SK, 6); g.beginPath(); g.arc(sd * 218, 32, 24, sd > 0 ? -1.2 : 1.9, sd > 0 ? 1.2 : 4.4); g.lineWidth = 5; g.strokeStyle = SKS; g.stroke(); }
  // cara (mandíbula más fina y joven)
  const face = () => { g.beginPath(); g.moveTo(-205, -40); g.bezierCurveTo(-215, 120, -150, 250, 0, 262); g.bezierCurveTo(150, 250, 215, 120, 205, -40); g.bezierCurveTo(200, -200, -200, -200, -205, -40); g.closePath(); };
  face(); g.fillStyle = SK; g.fill(); shadeSide(g, face, SKS, -40, -8, SK);
  g.save(); face(); g.clip(); shadeR(g, 0, 20, 240, .3, .3); vol(g, face, 20, .28, .2);
  for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-150 + R() * 300, -10 + R() * 110, 2.5 + R() * 2, 0, 7); g.fillStyle = "rgba(170,100,70,.3)"; g.fill(); }
  // patillas y pelo corto bajo la gorra
  g.fillStyle = HR; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 210, -120); g.lineTo(sd * 210, 40); g.quadraticCurveTo(sd * 190, 40, sd * 182, -10); g.lineTo(sd * 170, -120); g.closePath(); g.fill(); }
  g.beginPath(); g.moveTo(-220, -110); g.quadraticCurveTo(0, -150, 220, -110); g.lineTo(220, -260); g.lineTo(-220, -260); g.closePath(); g.fill();
  for (let i = 0; i < 40; i++) { const px = -200 + R() * 400; g.beginPath(); g.moveTo(px, -112 - R() * 8); g.lineTo(px + (R() - .5) * 10, -140); g.lineWidth = 2; g.strokeStyle = "rgba(120,90,70,.5)"; g.stroke(); }
  g.restore(); face(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  // gorra (copa)
  const cap = () => { g.beginPath(); g.moveTo(-226, -150); g.bezierCurveTo(-236, -372, 236, -372, 226, -150); g.quadraticCurveTo(0, -190, -226, -150); g.closePath(); };
  cap(); g.fillStyle = CAP; g.fill(); g.save(); cap(); g.clip(); shadeR(g, -20, -240, 240, .5, .35);
  for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(0, -342); g.quadraticCurveTo(k * 140, -270, k * 170, -164); g.lineWidth = 3; g.strokeStyle = "rgba(10,20,50,.45)"; g.stroke(); }
  // abertura del ajustador (snapback) con pelo asomando
  g.beginPath(); g.moveTo(-62, -162); g.quadraticCurveTo(-60, -236, 0, -240); g.quadraticCurveTo(60, -236, 62, -162); g.closePath(); g.fillStyle = HR; g.fill();
  ink(g, () => { g.beginPath(); g.roundRect(-74, -208, 148, 26, 8); }, "#222", 3); for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-50 + i * 25, -195, 4, 0, 7); g.fillStyle = "#888"; g.fill(); }
  vol(g, cap, 18, .3, .25); g.restore(); cap(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  ink(g, () => { g.beginPath(); g.ellipse(0, -342, 18, 10, 0, 0, 7); }, CAPS, 3);
  // ojos, cejas, nariz, mejillas, boca
  eye(g, -88, -20, o, -1); eye(g, 88, -20, o, 1);
  const br = o.brows || [0, 0], tl = o.tilt || [0, 0]; brow(g, -88, -108, -1, br[0], tl[0], 100, 18); brow(g, 88, -108, 1, br[1], tl[1], 100, 18);
  cheeks(g, 80, 140);
  ink(g, () => { g.beginPath(); g.moveTo(-6, 30); g.quadraticCurveTo(-30, 92, 0, 96); g.quadraticCurveTo(26, 96, 22, 80); }, null, 7);
  mouthShape(g, o.mouth || "smile", 0, 160, o);
  const sw = o.sweat || 0; if (sw > 0) { sweatDrop(g, 232, -150 + 30 * ((t * 1.4) % 1), 1.1, sw); sweatDrop(g, -244, -40 + 26 * ((t * 1.1 + .5) % 1), .95, sw); }
  g.restore();
}
