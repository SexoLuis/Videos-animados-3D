// diarrea.mjs — "¿Por qué te da diarrea cuando estás nervioso?" (57,8 s de narración, voz "Dan").
// Estilo cartoon-ciencia: barbudo cartoon en las partes cómicas + ilustración científica realista en los datos.
//   node diarrea.mjs sheet 1,4,7,12,20,25,30,35,40,44,47,51,57 | jpg A B
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const L = await import(path.join(HERE, "lamina.mjs"));
const { C, W, H, bgDark, callout, readout, arrowHead, glowDot, mottle, bez, polyAt, tube, makeBrain, brainAt, brainPt, BR, nerve, impulses, makeBody, BODY } = L;
const { clamp, lerp, ss, eOut, eIO, eBack, at, line, ellipse, stroke, fill, rng, rad } = C;
const { run } = await import(path.join(HERE, "kit/lib/film.mjs"));
const T = await import(path.join(HERE, "cartoon.mjs"));
const fs0 = await import("node:fs");
const SUBS = JSON.parse(fs0.readFileSync(path.join(HERE, "subtitulos.json"), "utf8"));
{ const { GlobalFonts } = await import(path.join(HERE, "kit/node_modules/@napi-rs/canvas/index.js")); GlobalFonts.registerFromPath(path.join(HERE, "fuentes/Poppins-ExtraBold.ttf"), "PopX"); }
const FPS = 30, DUR = 59.8;
const START = [0, 8.42, 16.95, 24.45, 26.9, 34.6, 36.55, 42.95, 45.85, 49.6, 53.85], LEN = (k) => (START[k + 1] ?? DUR) - START[k];
const AMB = "#FFD35A", ROSA = "#FF9A9A", AZUL = "#9FC3FF", CREMA = "#EDE6DA", GRIS = "#C9B79A";
// ================================================================ utilidades
const { barbudo, bgToon, bokeh, halo, maletin, ink, thick, sweatDrop, vol, shadeR } = T;
const shake = (u, a) => [Math.sin(u * 53) * a, Math.cos(u * 47) * a];
const AGUA = "#7cc8ff";
function spline(P, n = 12) { // Catmull-Rom → polilínea densa
  const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((d) => .5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3))); } }
  out.push(P[P.length - 1]); return out; }
const flash = (ctx, u, cuts) => { const f = Math.max(0, ...cuts.map((c) => 1 - Math.abs(u - c) / .09)); if (f > 0) { ctx.save(); ctx.globalAlpha = f * .85; ctx.fillStyle = "#fff"; ctx.fillRect(-600, -600, 2400, 3200); ctx.restore(); } };

// ================================================================ piezas cartoon nuevas
function gurgle(g, x, y, s, t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); // retortijón: espirales
  for (let i = 0; i < 3; i++) { const ph = (t * 1.3 + i / 3) % 1, px = (i - 1) * 110, py = -ph * 90; g.save(); g.globalAlpha = a * Math.sin(ph * Math.PI); g.translate(px, py); g.rotate(t * 4 + i);
    g.beginPath(); for (let k = 0; k <= 40; k++) { const an = k * .45, r = 4 + k * 1.1; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); } g.lineWidth = 13; g.strokeStyle = INK2; g.lineCap = "round"; g.stroke(); g.lineWidth = 6; g.strokeStyle = "#b5e86a"; g.stroke(); g.restore(); }
  g.restore(); }
const INK2 = "#1a1218";
function speedLines(g, t, a, y0 = 500, y1 = 1750, dir = -1) { if (a <= 0) return; g.save(); g.globalAlpha = a; const R = C.rng(5);
  for (let i = 0; i < 22; i++) { const y = y0 + R() * (y1 - y0), L = 120 + R() * 260, x = ((R() * 1400 - t * 2600 * (1 + R())) % 1400 + 1400) % 1400 - 160;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - dir * L, y); g.lineWidth = 6 + R() * 6; g.strokeStyle = "rgba(255,255,255,.55)"; g.lineCap = "round"; g.stroke(); } g.restore(); }
function puff(g, x, y, s, a, col = "#d9c9a8") { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); for (const [px, py, r] of [[-80, 10, 60], [-20, -40, 70], [60, -10, 64], [90, 40, 50], [10, 50, 62], [-70, 60, 46]]) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } }, col, 7);
  g.restore(); }
function puerta(g, x, y, s, open = 0, glow = 0, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); // puerta de baño con pictograma
  if (glow > 0) halo(g, 0, -40, 420, "rgba(124,200,255,.45)", glow * (.8 + .2 * Math.sin(t * 5)));
  ink(g, () => { g.beginPath(); g.roundRect(-210, -420, 420, 760, 12); }, "#5a3a2a", 8); // marco
  ink(g, () => { g.beginPath(); g.roundRect(-180, -390, 360, 730, 6); }, "#120c10", 6); // hueco oscuro
  const w = 360 * (1 - .8 * open); g.save(); g.translate(-180, 0);
  ink(g, () => { g.beginPath(); g.roundRect(0, -390, w, 730, 6); }, "#b07a4e", 7);
  if (w > 120) { for (const yy of [-330, 30]) ink(g, () => { g.beginPath(); g.roundRect(w * .14, yy, w * .72, 260, 10); }, "#9a6740", 5);
    ink(g, () => { g.beginPath(); g.arc(w * .86, 40, 20, 0, 7); }, "#ffd35a", 5);
    // pictograma del inodoro
    g.save(); g.translate(w * .5, -200); g.scale(w / 360, 1); ink(g, () => { g.beginPath(); g.arc(0, 0, 92, 0, 7); }, "#f4f0f4", 6);
    ink(g, () => { g.beginPath(); g.roundRect(-46, -62, 50, 54, 6); }, "#4a8fd6", 4); ink(g, () => { g.beginPath(); g.moveTo(-54, -4); g.lineTo(54, -4); g.quadraticCurveTo(50, 40, 12, 46); g.lineTo(18, 66); g.lineTo(-24, 66); g.lineTo(-18, 44); g.quadraticCurveTo(-54, 30, -54, -4); g.closePath(); }, "#4a8fd6", 4);
    g.restore(); }
  g.restore(); g.restore(); }
function examen(g, x, y, s, rot = 0, monster = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const P = () => { g.beginPath(); g.moveTo(-150, -200); g.lineTo(100, -200); g.lineTo(150, -150); g.lineTo(150, 200); g.lineTo(-150, 200); g.closePath(); };
  if (monster) { const sh = Math.sin(t * 30) * 6 * monster; g.translate(sh, 0); }
  ink(g, P, "#f6f3ea", 7); ink(g, () => { g.beginPath(); g.moveTo(100, -200); g.lineTo(100, -150); g.lineTo(150, -150); }, "#dcd6c6", 5);
  if (monster < .5) { for (let i = 0; i < 6; i++) { const yy = -130 + i * 52; ink(g, () => { g.beginPath(); g.rect(-120, yy - 14, 26, 26); }, i === 1 ? "#ff6a5a" : "#fff", 4);
      g.beginPath(); g.moveTo(-80, yy); g.lineTo(110 - (i % 3) * 30, yy); g.lineWidth = 7; g.strokeStyle = "#9aa3b8"; g.lineCap = "round"; g.stroke(); }
    g.beginPath(); g.ellipse(60, -150, 46, 34, -.2, 0, 7); g.lineWidth = 7; g.strokeStyle = "#e8413a"; g.stroke(); }
  else { // examen monstruo: ojos furiosos y dientes
    for (const sd of [-1, 1]) { ink(g, () => { g.beginPath(); g.ellipse(sd * 62, -70, 44, 40, 0, 0, 7); }, "#ffe14a", 6); g.beginPath(); g.ellipse(sd * 62, -66, 9, 26, 0, 0, 7); g.fillStyle = INK2; g.fill();
      g.save(); g.translate(sd * 62, -128); g.rotate(-.45 * sd); ink(g, () => { g.beginPath(); g.roundRect(-52, -12, 104, 24, 12); }, INK2, 3); g.restore(); }
    ink(g, () => { g.beginPath(); g.moveTo(-110, 40); g.quadraticCurveTo(0, 20, 110, 40); g.quadraticCurveTo(90, 160, 0, 160); g.quadraticCurveTo(-90, 160, -110, 40); g.closePath(); }, "#4a1520", 6);
    g.save(); g.beginPath(); g.moveTo(-110, 40); g.quadraticCurveTo(0, 20, 110, 40); g.quadraticCurveTo(90, 160, 0, 160); g.quadraticCurveTo(-90, 160, -110, 40); g.clip();
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-100 + i * 38, 30); g.lineTo(-81 + i * 38, 78); g.lineTo(-62 + i * 38, 30); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); } g.restore(); }
  g.restore(); }
function lapiz(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.rect(-20, -140, 40, 200); }, "#ffcf3a", 5); ink(g, () => { g.beginPath(); g.moveTo(-20, 60); g.lineTo(20, 60); g.lineTo(0, 110); g.closePath(); }, "#f2c79a", 5);
  ink(g, () => { g.beginPath(); g.rect(-20, -170, 40, 30); }, "#ff8aa0", 5); g.restore(); }
function corbata(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.moveTo(-34, 0); g.lineTo(34, 0); g.lineTo(20, 46); g.lineTo(-20, 46); g.closePath(); }, "#2f5fb8", 6);
  ink(g, () => { g.beginPath(); g.moveTo(-20, 46); g.lineTo(20, 46); g.lineTo(44, 330); g.lineTo(0, 390); g.lineTo(-44, 330); g.closePath(); }, "#3a72d6", 6);
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-30, 110 + i * 60); g.lineTo(30, 80 + i * 60); g.lineWidth = 8; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); } g.restore(); }
function rosa(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  thick(g, [[0, 0], [10, 140], [0, 260]], 14, "#4caf50"); ink(g, () => { g.beginPath(); g.ellipse(34, 120, 40, 18, -.5, 0, 7); }, "#5cc060", 5);
  ink(g, () => { g.beginPath(); g.arc(0, -20, 62, 0, 7); }, "#e8415a", 6); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, -20, 18 + i * 14, i, i + 3.6); g.lineWidth = 6; g.strokeStyle = "#a8223a"; g.stroke(); } g.restore(); }
function tigre(g, x, y, s, { roar = 0, t = 0, flip = 1 } = {}) { g.save(); g.translate(x, y); g.scale(s * flip, s);
  const O = "#f08a2a", OS = "#d06a18";
  for (const sd of [-1, 1]) { ink(g, () => { g.beginPath(); g.arc(sd * 190, -200, 74, 0, 7); }, O, 7); ink(g, () => { g.beginPath(); g.arc(sd * 190, -196, 38, 0, 7); }, "#f6d2b0", 5); }
  const head = () => { g.beginPath(); g.ellipse(0, 0, 290, 250, 0, 0, 7); }; head(); g.fillStyle = O; g.fill();
  g.save(); head(); g.clip(); g.fillStyle = OS; g.fillRect(-300, 40, 600, 300); shadeR(g, 0, 0, 290, .55, .3); for (const [px, py, r] of [[0, -230, 0], [-90, -220, -.3], [90, -220, .3], [-270, -30, 1.3], [-270, 60, 1.5], [270, -30, -1.3], [270, 60, -1.5]]) { g.save(); g.translate(px, py); g.rotate(r);
      g.beginPath(); g.moveTo(-22, 0); g.quadraticCurveTo(-6, 60, 0, 110); g.quadraticCurveTo(6, 60, 22, 0); g.closePath(); g.fillStyle = "rgba(26,16,14,.85)"; g.fill(); g.restore(); }
  { const Rf = C.rng(44); for (let i = 0; i < 520; i++) { const an = Rf() * Math.PI * 2, rr = Math.sqrt(Rf()), px = Math.cos(an) * 285 * rr, py = Math.sin(an) * 245 * rr, L = 10 + Rf() * 16, da = an + (Rf() - .5) * .6;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(da) * L, py + Math.sin(da) * L); g.lineWidth = 1.5 + Rf() * 1.5; g.strokeStyle = Rf() < .5 ? "rgba(255,210,150,.35)" : "rgba(90,30,0,.35)"; g.stroke(); } }
  vol(g, head, 28, .35, .2); g.restore();
  { const Rf = C.rng(9); g.beginPath(); for (let i = 0; i <= 90; i++) { const an = i / 90 * Math.PI * 2, r = (i % 2 ? 1.06 : .98) + (Rf() - .5) * .04; const px = Math.cos(an) * 290 * r, py = Math.sin(an) * 250 * r; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath();
    g.save(); g.clip("evenodd"); g.restore(); g.lineWidth = 3.5; g.strokeStyle = "rgba(42,26,24,.9)"; g.fillStyle = O; g.save(); g.globalCompositeOperation = "destination-over"; g.fill(); g.restore(); g.stroke(); }
  ink(g, () => { g.beginPath(); g.ellipse(0, 110, 170, 120, 0, 0, 7); }, "#fbeedd", 6); { const Rf = C.rng(3); g.save(); g.beginPath(); g.ellipse(0, 110, 168, 118, 0, 0, 7); g.clip(); for (let i = 0; i < 160; i++) { const px = (Rf() - .5) * 320, py = 20 + Rf() * 200; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (Rf() - .5) * 6, py + 10 + Rf() * 10); g.lineWidth = 1.5; g.strokeStyle = "rgba(160,120,90,.3)"; g.stroke(); } g.restore(); }
  for (const sd of [-1, 1]) { ink(g, () => { g.beginPath(); g.ellipse(sd * 100, -50, 52, 46, 0, 0, 7); }, "#ffe14a", 6); g.beginPath(); g.ellipse(sd * 100, -46, 10, 32, 0, 0, 7); g.fillStyle = INK2; g.fill();
    g.save(); g.translate(sd * 100, -112); g.rotate(-.4 * sd); ink(g, () => { g.beginPath(); g.roundRect(-56, -12, 112, 24, 12); }, INK2, 3); g.restore(); }
  ink(g, () => { g.beginPath(); g.moveTo(-40, 40); g.lineTo(40, 40); g.lineTo(0, 76); g.closePath(); }, "#e86a7a", 5);
  const mo = 20 + 110 * roar; ink(g, () => { g.beginPath(); g.moveTo(-110, 100); g.quadraticCurveTo(0, 90, 110, 100); g.quadraticCurveTo(90, 100 + mo, 0, 104 + mo); g.quadraticCurveTo(-90, 100 + mo, -110, 100); g.closePath(); }, "#5a1520", 6);
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 80, 98); g.lineTo(sd * 64, 98 + 30 + 30 * roar); g.lineTo(sd * 48, 98); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); }
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sd * 140, 80 + i * 22); g.lineTo(sd * 270, 60 + i * 30); g.lineWidth = 4; g.strokeStyle = "rgba(26,18,24,.7)"; g.stroke(); }
  g.restore(); }
function colonToon(g, x, y, s, { t = 0, fast = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s); // el colon como personaje
  const P = spline([[-250, 330], [-280, 150], [-290, -80], [-220, -200], [0, -215], [220, -200], [290, -80], [280, 150], [230, 300], [120, 340], [40, 420]], 10);
  thick(g, P, 150, "#e88a8a"); g.save(); g.translate(-18, -10); g.globalAlpha = .5; thick(g, P.slice(5, -5), 30, "#ffc0b8"); g.restore();
  for (let i = 4; i < P.length - 3; i += 6) { const [ax, ay] = P[i - 1], [bx, by] = P[i + 1], ang = Math.atan2(by - ay, bx - ax) + Math.PI / 2, [cx, cy] = P[i];
    g.beginPath(); g.moveTo(cx + Math.cos(ang) * 70, cy + Math.sin(ang) * 70); g.quadraticCurveTo(cx + Math.cos(ang - 1.2) * 20, cy + Math.sin(ang - 1.2) * 20, cx - Math.cos(ang) * 70, cy - Math.sin(ang) * 70); g.lineWidth = 6; g.strokeStyle = "rgba(160,60,60,.6)"; g.stroke(); }
  // tenis en los extremos
  for (const [px, py, sd] of [[-250, 380, -1], [40, 470, 1]]) { const k = fast ? Math.sin(t * 30 + sd) * 20 : 0; g.save(); g.translate(px + k, py);
    ink(g, () => { g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-70, -50, -20, -50); g.lineTo(30, -40); g.quadraticCurveTo(90, -20, 90, 10); g.lineTo(-70, 10); g.closePath(); }, "#ffffff", 6);
    ink(g, () => { g.beginPath(); g.rect(-72, 4, 164, 20); }, "#e8413a", 5); g.restore(); }
  // cara en el transverso
  const wide = fast > .5; for (const sd of [-1, 1]) { ink(g, () => { g.beginPath(); g.ellipse(sd * 70, -220, 44, wide ? 54 : 46, 0, 0, 7); }, "#fff", 6);
    g.beginPath(); g.arc(sd * 70, -214, wide ? 13 : 18, 0, 7); g.fillStyle = INK2; g.fill();
    if (!fast) { g.fillStyle = "#e88a8a"; g.fillRect(sd * 70 - 46, -270, 92, 46); g.beginPath(); g.moveTo(sd * 70 - 44, -224); g.lineTo(sd * 70 + 44, -224); g.lineWidth = 6; g.strokeStyle = INK2; g.stroke(); }
    g.save(); g.translate(sd * 70, -290 + (fast ? -14 : 0)); g.rotate((fast ? -.25 : .1) * sd); ink(g, () => { g.beginPath(); g.roundRect(-40, -10, 80, 20, 10); }, "#1d191a", 3); g.restore(); }
  if (fast) ink(g, () => { g.beginPath(); g.ellipse(0, -150, 46, 34 * fast, 0, 0, 7); }, "#5a1520", 6);
  else { g.beginPath(); g.moveTo(-26, -150); g.quadraticCurveTo(0, -140, 26, -152); g.lineWidth = 7; g.strokeStyle = INK2; g.stroke(); }
  if (fast) sweatDrop(g, 200, -300 + 30 * ((t * 1.6) % 1), 1, fast);
  g.restore(); }
function crfToon(g, x, y, s, t, yell = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.1 * Math.sin(t * 3)); // la hormona como entrenador con megáfono
  ink(g, () => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(Math.cos(a) * 110, Math.sin(a) * 110); } g.closePath(); }, "#ffc542", 7);
  for (const sd of [-1, 1]) { ink(g, () => { g.beginPath(); g.ellipse(sd * 36, -20, 22, 26, 0, 0, 7); }, "#fff", 5); g.beginPath(); g.arc(sd * 36, -16, 9, 0, 7); g.fillStyle = INK2; g.fill();
    g.save(); g.translate(sd * 36, -58); g.rotate(.4 * sd); ink(g, () => { g.beginPath(); g.roundRect(-26, -7, 52, 14, 7); }, "#1d191a", 3); g.restore(); }
  ink(g, () => { g.beginPath(); g.ellipse(0, 40, 24, 10 + 16 * yell, 0, 0, 7); }, "#5a1520", 5);
  ink(g, () => { g.beginPath(); g.moveTo(90, 20); g.lineTo(250, -50); g.lineTo(250, 110); g.closePath(); }, "#e8413a", 6);
  if (yell > 0) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(260, 30, 50 + i * 40 + 20 * ((t * 3) % 1), -.6, .6); g.lineWidth = 9; g.strokeStyle = `rgba(255,255,255,${.7 * yell})`; g.stroke(); }
  g.restore(); }

// ================================================================ piezas científicas nuevas
const COLON = spline([[-300, 330], [-312, 180], [-320, 20], [-300, -160], [-240, -245], [-110, -268], [40, -258], [190, -272], [285, -220], [312, -90], [316, 80], [308, 240], [270, 330], [190, 372], [95, 362], [40, 410], [22, 480]], 10);
const DELGADO = (() => { const R = rng(31), P = [[-200, -170]]; for (let row = 0; row < 7; row++) { const y = -170 + row * 64, dir = row % 2 ? -1 : 1;
  for (let k = 1; k <= 4; k++) P.push([dir * (-200 + k * 100) + (R() - .5) * 40, y + (R() - .5) * 46 + (k % 2 ? 18 : -14)]); P.push([dir * 225, y + 32]); }
  P.push([-230, 300]); P.push([-262, 318]); return spline(P, 8); })();
function gut(g, x, y, s, { net = 0, t = 0, glow = 0, dim = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  if (glow > 0) { const gg = g.createRadialGradient(0, 60, 60, 0, 60, 520); gg.addColorStop(0, `rgba(255,60,40,${.45 * glow})`); gg.addColorStop(1, "rgba(255,60,40,0)"); g.fillStyle = gg; g.fillRect(-600, -500, 1200, 1100); }
  g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 30; g.shadowOffsetX = 10; g.shadowOffsetY = 16;
  tube(g, DELGADO, 50, "#ffd6cc", "#e59a94", "#c06a68"); g.restore(); tube(g, DELGADO, 50, "#ffd6cc", "#e59a94", "#c06a68");
  for (let i = 4; i < DELGADO.length - 2; i += 5) { const [ax, ay] = DELGADO[i - 1], [bx, by] = DELGADO[i + 1], an = Math.atan2(by - ay, bx - ax) + Math.PI / 2, [cx, cy] = DELGADO[i]; line(g, [[cx + Math.cos(an) * 22, cy + Math.sin(an) * 22], [cx - Math.cos(an) * 22, cy - Math.sin(an) * 22]], 1.2, "rgba(120,40,40,.35)"); }
  g.save(); g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 34; g.shadowOffsetX = 12; g.shadowOffsetY = 18; tube(g, COLON, 96, "#f2c2b0", "#c9837a", "#9a5650"); g.restore();
  tube(g, COLON, 96, "#f2c2b0", "#c9837a", "#9a5650");
  for (let i = 3; i < COLON.length - 3; i += 4) { const [ax, ay] = COLON[i - 1], [bx, by] = COLON[i + 1], an = Math.atan2(by - ay, bx - ax) + Math.PI / 2, [cx, cy] = COLON[i];
    g.beginPath(); g.moveTo(cx + Math.cos(an) * 46, cy + Math.sin(an) * 46); g.quadraticCurveTo(cx + Math.cos(an - .9) * 12, cy + Math.sin(an - .9) * 12, cx - Math.cos(an) * 46, cy - Math.sin(an) * 46); stroke(g, 2.2, "rgba(90,30,30,.45)"); }
  g.restore();
  if (net > 0) { g.save(); g.translate(x, y); g.scale(s, s); const R = rng(21), pts = [];
    for (const [P, n] of [[COLON, 40], [DELGADO, 34]]) for (let i = 0; i < n; i++) { const k = i / n, [px, py] = polyAt(P, k); pts.push([px + (R() - .5) * 50, py + (R() - .5) * 40, R()]); }
    g.save(); g.globalCompositeOperation = "lighter";
    pts.forEach(([px, py, r], i) => { const on = clamp((net * 1.25 - r) * 4); if (on <= 0) return;
      for (let j = i + 1; j < pts.length; j++) { const q = pts[j], d = Math.hypot(q[0] - px, q[1] - py); if (d < 95 && q[2] < net * 1.25) line(g, [[px, py], [q[0], q[1]]], 1.6, `rgba(255,210,90,${.35 * on})`); }
      glowDot(g, px, py, 7, "rgba(255,200,70,.8)", on * (.6 + .4 * Math.sin(t * 5 + i))); });
    g.restore(); g.restore(); }
}
function crfMol(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.globalCompositeOperation = "lighter";
  glowDot(g, 0, 0, 14, "rgba(255,170,40,.55)", 1); g.globalCompositeOperation = "source-over";
  g.beginPath(); for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3; g.lineTo(Math.cos(an) * 16, Math.sin(an) * 16); } g.closePath(); g.fillStyle = "rgba(255,197,66,.9)"; g.fill(); stroke(g, 2, "rgba(120,70,0,.8)");
  line(g, [[16, 0], [34, -10], [50, 0]], 3, "rgba(255,220,140,.9)"); g.restore(); }
function colonSection(g, S, u, speed, t) { // corte del colon: el contenido avanza y el agua sale a los capilares
  const y0 = 1020, h = 240, X0 = 40, X1 = 1040;
  // capilares arriba y abajo
  for (const yy of [y0 - h / 2 - 150, y0 + h / 2 + 150]) tube(g, spline([[X0 - 60, yy], [300, yy - 18], [600, yy + 16], [X1 + 60, yy - 8]], 12), 34, "#ff8a8a", "#c0303c", "#7a1420");
  // pared con pliegues (haustras)
  const wall = (side) => { const pts = []; for (let x = X0 - 60; x <= X1 + 60; x += 10) pts.push([x, y0 + side * (h / 2 + 18 * Math.max(0, Math.sin(x / 70)) ** 2)]); return pts; };
  for (const sd of [-1, 1]) { const inner = wall(sd); g.save(); g.beginPath(); inner.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.lineTo(X1 + 60, y0 + sd * (h / 2 + 90)); g.lineTo(X0 - 60, y0 + sd * (h / 2 + 90)); g.closePath();
    const wg = g.createLinearGradient(0, y0 + sd * h / 2, 0, y0 + sd * (h / 2 + 90)); wg.addColorStop(0, "#f3b0a6"); wg.addColorStop(.35, "#d47c78"); wg.addColorStop(1, "#8e4448"); g.fillStyle = wg; g.fill(); stroke(g, 2, "rgba(60,20,20,.6)");
    g.clip(); for (let x = X0; x < X1; x += 24) line(g, [[x, y0 + sd * (h / 2 + 10)], [x + 10 * sd, y0 + sd * (h / 2 + 30)]], 2, "rgba(255,230,225,.35)"); g.restore();
    line(g, inner, 3, "rgba(255,220,215,.7)"); }
  // luz del colon
  g.save(); g.beginPath(); g.rect(X0 - 60, y0 - h / 2 + 4, X1 - X0 + 120, h - 8); g.clip(); const lg = g.createLinearGradient(0, y0 - h / 2, 0, y0 + h / 2); lg.addColorStop(0, "#3a1a1c"); lg.addColorStop(.5, "#5a2a28"); lg.addColorStop(1, "#2a1012"); g.fillStyle = lg; g.fillRect(X0 - 60, y0 - h / 2, X1 - X0 + 120, h);
  // tránsito rápido: el contenido va líquido (capa de agua turbia con olas y estelas)
  if (speed > 0) { g.save(); g.globalAlpha = .85 * speed; g.beginPath(); g.moveTo(X0 - 60, y0 + h / 2); for (let x = X0 - 60; x <= X1 + 60; x += 12) g.lineTo(x, y0 - h * .32 + 14 * Math.sin(x / 40 - t * 12)); g.lineTo(X1 + 60, y0 + h / 2); g.closePath();
    const wg = g.createLinearGradient(0, y0 - h / 2, 0, y0 + h / 2); wg.addColorStop(0, "rgba(190,150,90,.75)"); wg.addColorStop(1, "rgba(120,80,40,.9)"); g.fillStyle = wg; g.fill();
    for (let i = 0; i < 14; i++) { const x = ((i * 97 + t * 900) % (X1 - X0 + 200)) + X0 - 100, y = y0 - 60 + (i * 37) % 160; line(g, [[x, y], [x - 90, y]], 4, "rgba(220,240,255,.5)"); } g.restore(); }
  // contenido: bolos que avanzan; con tránsito normal se secan, rápido siguen aguados
  const R = rng(8);
  for (let i = 0; i < 7; i++) { if (speed > .5 && i % 2) continue; const ph = ((S.pos || 0) * 1 + i / 7) % 1, x = X0 - 80 + ph * (X1 - X0 + 160), dry = speed < .5 ? clamp(ph * 1.2) : clamp(ph * .25), r = lerp(78, 58, dry), sq = 1 + .12 * Math.sin(t * 6 + i);
    const c0 = C.lerpColor("#c89a5a", "#7a4a26", dry), c1 = C.lerpColor("#a8783e", "#4a2a14", dry);
    g.save(); g.translate(x, y0 + 8 * Math.sin(i * 2)); g.scale(sq * (1 + .4 * (1 - dry) * speed), 1 / sq);
    const bg = g.createRadialGradient(-r * .3, -r * .3, 4, 0, 0, r); bg.addColorStop(0, c0); bg.addColorStop(1, c1); g.globalAlpha = lerp(.75, 1, dry); g.beginPath(); g.ellipse(0, 0, r * 1.3, r, 0, 0, 7); g.fillStyle = bg; g.fill();
    g.globalAlpha = 1; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc((R() - .5) * r * 1.6, (R() - .5) * r, 3 + R() * 4, 0, 7); g.fillStyle = "rgba(255,230,190,.25)"; g.fill(); }
    if (dry < .5) { g.beginPath(); g.ellipse(-r * .3, -r * .4, r * .4, r * .15, -.3, 0, 7); g.fillStyle = "rgba(200,235,255,.45)"; g.fill(); } g.restore(); }
  g.restore();
  // gotas de agua que salen hacia los capilares (muchas en tránsito normal, pocas en rápido)
  g.save(); g.globalCompositeOperation = "lighter"; const N = Math.round(lerp(26, 5, speed));
  for (let i = 0; i < N; i++) { const ph = (t * .45 + i / N) % 1, sd = i % 2 ? -1 : 1, x = X0 + 40 + ((i * 137) % 920), y = y0 + sd * lerp(20, h / 2 + 150, ph);
    glowDot(g, x, y, 6, "rgba(124,200,255,.7)", Math.sin(ph * Math.PI)); }
  g.restore(); }

// ================================================================ escenas
const HOOK = (ctx, t, u, S) => { // 3 planos: retortijón → examen/entrevista/cita → ¡al baño!
  const shot = u < 2.9 ? 0 : u < 5.4 ? 1 : 2;
  if (shot === 0) { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 16, 4);
    const z = lerp(1.05, 1.2, clamp(u / 2.9)), [sx, sy] = shake(u, 5 + 6 * ss(.5, .8, u)); ctx.save(); ctx.translate(540, 1250); ctx.scale(z, z); ctx.translate(-540, -1250);
    halo(ctx, 540 + sx, 1690, 330, "rgba(160,255,90,.35)", .6 + .3 * Math.sin(u * 8));
    barbudo(ctx, 540 + sx, 1010 + sy, 1, { t: u, body: true, look: [0, .6], lid: .2, brows: [20, 20], tilt: [.4, .4], mouth: u > 1.4 ? "grin" : "wavy", sweat: ss(.2, .6, u), arms: { L: [-120, 700], R: [120, 690] } });
    gurgle(ctx, 540 + sx, 1660, 1, u, ss(.3, .6, u)); ctx.restore(); }
  else if (shot === 1) { const sub = u < 3.82 ? 0 : u < 4.7 ? 1 : 2, v = u - [2.9, 3.82, 4.7][sub];
    bgToon(ctx, ["#2f5a46", "#3d2c40", "#5e2150"][sub], ["#0a1a12", "#110b14", "#140812"][sub], 540, 1100); bokeh(ctx, t, 14, 6 + sub);
    const z = lerp(1.12, 1.0, eOut(clamp(v / .5))), [sx, sy] = shake(u, 4); ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.rotate([.04, -.04, .03][sub]); ctx.translate(-540, -1150);
    const o = { t: u, body: true, sweat: 1, mouth: "grin", brows: [24, 24], tilt: [.4, .4], wide: true };
    if (sub === 0) { barbudo(ctx, 540 + sx, 1040 + sy, .92, { ...o, look: [.4, .7], arms: { L: [-250, 760], R: [240, 640] }, holdR: (hx, hy) => examen(ctx, hx + 30, hy - 150, 1, .15), holdL: (hx, hy) => lapiz(ctx, hx, hy - 60, .9, .5) }); }
    else if (sub === 1) { barbudo(ctx, 540 + sx, 1040 + sy, .92, { ...o, look: [-.3, 0], arms: { L: [-150, 520], R: [150, 520] } }); corbata(ctx, 540 + sx, 1040 + sy + 370 * .92, .92); ink(ctx, () => { ctx.beginPath(); ctx.roundRect(0, 1650, 1080, 300, 10); }, "#6a4630", 8); }
    else { barbudo(ctx, 540 + sx, 1040 + sy, .92, { ...o, mouth: "smirk", look: [.2, 0], arms: { L: [-250, 760], R: [250, 560] }, holdR: (hx, hy) => rosa(ctx, hx, hy - 100, 1.1, .25) });
      for (let i = 0; i < 5; i++) { const ph = (u * .6 + i / 5) % 1; ctx.save(); ctx.globalAlpha = .7 * Math.sin(ph * Math.PI); ctx.translate(160 + i * 190, 1500 - ph * 900); ctx.scale(.7, .7); ink(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.closePath(); }, "#ff5d8a", 6); ctx.restore(); } }
    gurgle(ctx, 540, 1700, .9, u, 1); ctx.restore(); }
  else { const v = u - 5.4; bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 9); // corre al baño
    const run = eIO(clamp((v - .1) / 1.7)), inside = ss(1.85, 2.25, v), slam = v > 2.35, [sx, sy] = slam ? shake(u, 10 * (1 - ss(2.4, 2.9, v))) : [0, 0];
    ctx.save(); ctx.translate(sx, sy); ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1640, 1300, 400); }, "#3a3048", 8);
    for (let i = 0; i < 9; i++) line(ctx, [[i * 140 - ((u * 400) % 140) * (1 - inside), 1660], [i * 140 + 40 - ((u * 400) % 140) * (1 - inside), 1900]], 4, "rgba(255,255,255,.08)");
    puerta(ctx, 800, 1260, .9, slam ? 0 : ss(1.3, 1.6, v), ss(.2, .6, v), u);
    speedLines(ctx, u, ss(.1, .3, v) * (1 - ss(1.6, 1.9, v)), 520, 1700, 1);
    if (!slam) { const bx = lerp(-260, 700, run), sc = lerp(.82, .55, inside); ctx.save(); ctx.globalAlpha = 1 - inside; ctx.translate(bx, 1230); ctx.rotate(.14 * (1 - ss(1.6, 1.9, v))); barbudo(ctx, 0, 0, sc, { t: u, body: true, mouth: "O", wide: true, brows: [30, 30], tilt: [.3, .3], look: [.9, 0], sweat: 1, arms: { L: [-330, 520 + 80 * Math.sin(u * 20)], R: [330, 520 - 80 * Math.sin(u * 20)] } }); ctx.restore(); }
    else { puff(ctx, 640, 1600, .9 + .3 * ss(2.35, 2.8, v), 1 - ss(2.6, 3.0, v)); }
    ctx.restore(); }
  flash(ctx, u, [2.9, 3.82, 4.7, 5.4]);
};
const GUT = (ctx, t, u, S) => { // el intestino y su red de neuronas
  bgDark(ctx, 1080); const z = lerp(1.12, 1.0, eOut(clamp(u / 1.6)));
  ctx.save(); ctx.translate(540, 1080); ctx.scale(z, z); ctx.translate(-540, -1080);
  gut(ctx, 540, 1040, 1.12, { net: ss(2.6, 5.4, u), t: u });
  ctx.restore();
  callout(ctx, 540 - 316 * 1.12, 1040 - 60 * 1.12, 110, 560, "colon", ss(1.4, 1.9, u), "#f2b3a6");
  callout(ctx, 540 + 150 * 1.12, 1040 + 60 * 1.12, 960, 560, "intestino delgado", ss(1.9, 2.4, u), "#ffc8be");
  callout(ctx, 540 + 200 * 1.12, 1040 + 200 * 1.12, 960, 1500, "sistema nervioso entérico", ss(3.2, 3.8, u), AMB);
  readout(ctx, 90, 1600, "NEURONAS EN EL INTESTINO", "200 a 600", "millones", ss(4.4, 4.9, u), AMB);
};
const BRAINGUT = (ctx, t, u, S) => { // conectado con el cerebro; el estrés suelta CRF
  bgDark(ctx, 1000); const nerv = ss(1.9, 2.6, u), crf = ss(3.8, 4.2, u);
  const stem = brainPt(540, 720, .5, BR.stem), P = spline([stem, [stem[0] + 60, 900], [520, 1080], [600, 1200], [560, 1290]], 14);
  if (nerv > 0) { nerve(ctx, P.slice(0, Math.max(2, Math.round(P.length * nerv))), 10, 1); impulses(ctx, P, u, 5, .6, nerv); }
  const red = ss(2.5, 3.0, u); if (red > 0) { ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, 540, 700, 90, "rgba(255,70,40,.45)", red * (.7 + .3 * Math.sin(u * 8))); ctx.restore(); }
  brainAt(ctx, S, 540, 720, .5);
  gut(ctx, 540, 1460, .62, { t: u, glow: ss(5.6, 7, u) * (.7 + .3 * Math.sin(u * 7)) });
  // CRF: del cerebro baja por la sangre hasta el colon
  const B = spline([[560, 760], [700, 900], [740, 1100], [700, 1300], [600, 1400]], 12);
  if (crf > 0) { line(ctx, B, 2, `rgba(255,197,66,${.25 * crf})`, [6, 10]); for (let i = 0; i < 9; i++) { const k = ((u - 3.8) * .32 + i / 9) % 1; const [px, py] = polyAt(B, k); crfMol(ctx, px + Math.sin(i * 3 + u * 2) * 14, py, .9, crf * Math.sin(k * Math.PI) ** .4); } }
  callout(ctx, P[Math.round(P.length * .45)][0], P[Math.round(P.length * .45)][1], 120, 1020, "nervio vago", ss(2.0, 2.5, u), "#d9c07a");
  callout(ctx, 540, 680, 900, 520, "cerebro en modo estrés", ss(2.8, 3.3, u), "#ff7a6a");
  callout(ctx, 735, 1080, 960, 1000, "CRF", ss(6.2, 6.6, u), AMB);
  readout(ctx, 90, 1170, "LIBERADORA DE CORTICOTROPINA", "CRF", "hormona del estrés", ss(6.3, 6.8, u), AMB);
};
const ACELERA = (ctx, t, u, S) => { // el colon recibe la orden: ¡acelera!
  const fast = ss(1.45, 1.6, u); bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); ctx.save(); ctx.globalAlpha = fast; bgToon(ctx, "#7a2432", "#1a0810", 540, 1100); ctx.restore(); bokeh(ctx, t, 16, 3);
  speedLines(ctx, u, fast, 500, 1800, 1); const [sx, sy] = shake(u, 6 * fast);
  colonToon(ctx, 600 + sx, 1250 + sy, .95, { t: u, fast });
  crfToon(ctx, 230, 780, .9 * eBack(clamp((u - .15) / .4)), u, ss(1.4, 1.55, u));
};
const AGUA_SC = (ctx, t, u, S) => { // tránsito normal vs acelerado
  bgDark(ctx, 1020); const fast = ss(4.4, 4.9, u); S.pos = .06 * Math.min(u, 4.4) + .5 * Math.max(0, u - 4.4); // posición del contenido
  colonSection(ctx, S, u, fast, u);
  callout(ctx, 300, 1020 - 120 - 40, 120, 560, "pared del colon", ss(.4, .9, u), "#f2b3a6");
  callout(ctx, 760, 1020 - 120 - 150, 960, 560, "capilares: se llevan el agua", ss(1.6, 2.1, u), "#ff8a8a");
  callout(ctx, 560, 1020, 960, 1520, "heces", ss(.9, 1.4, u), "#d9b080");
  { const a = ss(.3, .7, u); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.font = "26px PopB"; ctx.fillStyle = GRIS; ctx.textAlign = "left"; ctx.fillText("AGUA QUE SE ABSORBE", 90, 1580);
    ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(90, 1598, 440, 28); const w = 440 * lerp(lerp(.15, .9, ss(.5, 3.5, u)), .2, fast); const og = ctx.createLinearGradient(90, 0, 530, 0); og.addColorStop(0, "#4a8fd6"); og.addColorStop(1, AGUA); ctx.fillStyle = og; ctx.fillRect(90, 1598, w, 28); ctx.strokeStyle = "rgba(237,230,218,.6)"; ctx.lineWidth = 1.5; ctx.strokeRect(90, 1598, 440, 28); ctx.restore(); } }
  readout(ctx, 620, 1560, "TRÁNSITO", fast > .5 ? "rápido" : "normal", "", ss(.3, .7, u), fast > .5 ? "#ff7a6a" : "#7CFFB0");
};
const AGUADO = (ctx, t, u, S) => { // "sale aguado" — cara de horror
  bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1150); bokeh(ctx, t, 14, 12); const z = lerp(1.45, 1.6, eOut(clamp(u / .4))), [sx, sy] = shake(u, 5 * ss(.8, 1, u));
  for (let i = 0; i < 8; i++) { const ph = (u * .8 + i / 8) % 1; sweatDrop(ctx, 120 + i * 120, 600 + ph * 1200, 1.1, .6 * Math.sin(ph * Math.PI)); }
  barbudo(ctx, 540 + sx, 1180 + sy, z, { t: u, look: [0, .5], wide: true, brows: [30, 30], tilt: [.45, .45], mouth: u > .8 ? "wavy" : "O", sweat: 1 });
};
const PELEA = (ctx, t, u, S) => { // modo pelear o huir: el cuerpo manda la sangre a los músculos y frena la digestión
  bgDark(ctx, 1050); const bs = .78, bx = 540 - 260 * bs, by = 520, P = (p) => [bx + p[0] * bs, by + p[1] * bs];
  ctx.save(); ctx.globalAlpha = ss(.1, .6, u); ctx.translate(bx, by); ctx.scale(bs, bs); ctx.drawImage(S.body, 0, 0); ctx.restore();
  const mus = ss(3.2, 3.8, u), dig = ss(4.7, 5.2, u), hb = ss(2.2, 2.6, u), beat = Math.max(0, Math.sin(u * 14)) ** 3;
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (mus > 0) for (const p of [[128, 520], [392, 520], [210, 1000], [310, 1000], [208, 1200], [312, 1200]]) { const [x, y] = P(p); glowDot(ctx, x, y, 30, "rgba(255,70,50,.45)", mus * (.7 + .3 * Math.sin(u * 6 + x))); }
  if (hb > 0) { const [x, y] = P(BODY.heart); glowDot(ctx, x, y, 26 + 12 * beat, "rgba(255,50,50,.7)", hb); }
  { const [x, y] = P(BODY.brain); glowDot(ctx, x, y, 34, "rgba(255,180,60,.5)", ss(1.9, 2.3, u) * (.7 + .3 * Math.sin(u * 5))); }
  ctx.restore();
  { const [x, y] = P([260, 650]); ctx.save(); ctx.globalAlpha = lerp(.9, .35, dig) * ss(.3, .8, u); ctx.translate(x, y); ctx.scale(.28, .28); gut(ctx, 0, 0, 1, { t: u }); ctx.restore();
    if (dig > 0) { ctx.save(); ctx.globalAlpha = dig * .55; ctx.beginPath(); ctx.ellipse(x, y, 100, 90, 0, 0, 7); ctx.fillStyle = "rgba(40,50,70,.8)"; ctx.fill(); ctx.restore(); } }
  callout(ctx, ...P(BODY.heart), 920, 640, "corazón: late más rápido", ss(2.3, 2.8, u), "#ff7a6a");
  callout(ctx, ...P([310, 1000]), 940, 1240, "músculos: más sangre", ss(3.3, 3.8, u), "#ff9a7a");
  callout(ctx, ...P([230, 650]), 120, 1060, "digestión: en pausa", ss(4.8, 5.3, u), AZUL);
  readout(ctx, 90, 540, "RESPUESTA DE ESTRÉS", "pelear", "o huir", ss(1.9, 2.4, u), AMB);
};
const TIGRE = (ctx, t, u, S) => { // huye del tigre: vacía el tanque y sale disparado
  bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1000);
  ctx.save(); halo(ctx, 820, 640, 160, "rgba(255,240,200,.35)"); ink(ctx, () => { ctx.beginPath(); ctx.arc(820, 640, 64, 0, 7); }, "#fff2c8", 6); ctx.restore();
  ink(ctx, () => { ctx.beginPath(); ctx.moveTo(-100, 1560); for (let x = -100; x <= 1200; x += 60) ctx.lineTo(x, 1530 + 30 * Math.sin(x * .02 + 1) - (x % 120 ? 0 : 40)); ctx.lineTo(1200, 2000); ctx.lineTo(-100, 2000); ctx.closePath(); }, "#2e4a36", 7);
  const boost = ss(.4, .7, u), bx = lerp(540, 760, boost) + 20 * Math.sin(u * 18), [sx, sy] = shake(u, 4);
  speedLines(ctx, u, 1, 600, 1700, -1);
  if (boost > 0) puff(ctx, bx - 260 - 60 * boost, 1440, .6 + .5 * boost, (1 - ss(1.8, 2.6, u)) * .95, "#c9b48a");
  tigre(ctx, lerp(200, 280, ss(0, 2.9, u)) - 60 * boost + sx, 1330 + sy, .62, { roar: .5 + .5 * Math.abs(Math.sin(u * 5)), t: u });
  barbudo(ctx, bx, 1130 + 20 * Math.abs(Math.sin(u * 12)), .72, { t: u, body: true, mouth: boost > .5 ? "grin" : "O", wide: true, brows: [30, 30], tilt: [.3, .3], look: [-.9, 0], sweat: 1, arms: { L: [-330, 520 + 90 * Math.sin(u * 22)], R: [330, 520 - 90 * Math.sin(u * 22)] } });
};
const MONSTRUO = (ctx, t, u, S) => { // el cuerpo no distingue un tigre de un examen
  const m = ss(2.95, 3.1, u); bgToon(ctx, "#7a2432", "#1a0810", 540, 1100); bokeh(ctx, t, 14, 13);
  const [sx, sy] = shake(u, 4 + 6 * m);
  if (m < 1) { ctx.save(); ctx.globalAlpha = 1 - m; tigre(ctx, 330 + sx, 1100 + sy, .78, { roar: .6 + .4 * Math.abs(Math.sin(u * 4)), t: u }); ctx.restore(); }
  if (m > 0) { examen(ctx, 330 + sx, 1100 + sy, 1.35 * eBack(m), -.08, 1, u); }
  puff(ctx, 330, 1100, 1.2 + .4 * ss(2.9, 3.3, u), ss(2.85, 2.95, u) * (1 - ss(3.1, 3.5, u)), "#f4ecdc");
  barbudo(ctx, 830, 1220, .68, { t: u, body: true, mouth: "grin", wide: true, brows: [30, 30], tilt: [.45, .45], look: [-.9, .1], sweat: 1, arms: { L: [-260, 300], R: [200, 520] } });
};
const MEDICO = (ctx, t, u, S) => { // "si viene con dolor, coméntalo con tu médico"
  bgToon(ctx, "#3d2c40", "#110b14", 540, 1100); bokeh(ctx, t, 14, 15);
  const z = lerp(.95, 1.05, u / 4.25); ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
  const med = ss(3.2, 3.5, u);
  halo(ctx, 470, 1720, 260, "rgba(255,60,40,.5)", (.6 + .3 * Math.sin(u * 7)) * (1 - .5 * med));
  barbudo(ctx, 470, 1060, .92, { t: u, body: true, look: med ? [.9, .2] : [0, .6], lid: med ? 0 : .3, brows: med ? [20, 20] : [16, 16], tilt: [.4, .4], mouth: med ? "smile" : "grin", sweat: 1 - .5 * med, arms: { L: [-120, 700], R: [120, 690] } });
  gurgle(ctx, 470, 1700, .9, u, 1 - med);
  const b = eBack(clamp((u - 3.2) / .45)); if (b > 0) { halo(ctx, 900, 1250, 180 * b, "rgba(255,80,70,.45)"); maletin(ctx, 900, 1250, .8 * b); }
  ctx.restore();
};
const BANO = (ctx, t, u, S) => { // remate: ubica dónde está el baño
  bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 16, 17);
  ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1640, 1300, 400); }, "#3a3048", 8);
  const pt = eBack(clamp((u - 2.4) / .4)), wink = u > 3.2 && u < 3.9, glow = ss(2.4, 2.8, u);
  puerta(ctx, 790, 1260, .9, 0, glow, u);
  barbudo(ctx, 330, 1120, .72, { t: u, body: true, look: pt ? [.9, 0] : [0, 0], mouth: u > 2.4 ? "smile" : "smirk", brows: [10, 10], wink, sweat: .4 * (1 - glow), arms: { L: [-250, 760], R: [lerp(250, 520, pt), lerp(760, 380, pt)] } });
  if (glow > 0) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + u; ctx.save(); ctx.globalAlpha = glow * (.5 + .5 * Math.sin(u * 6 + i)); ctx.translate(790 + Math.cos(a) * 300, 1100 + Math.sin(a) * 380); ctx.rotate(a);
    ink(ctx, () => { ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 10 : 26, an = k * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); }, "#ffe14a", 4); ctx.restore(); }
};
// ================================================================ montaje
const SCN = [HOOK, GUT, BRAINGUT, ACELERA, AGUA_SC, AGUADO, PELEA, TIGRE, MONSTRUO, MEDICO, BANO];
const FOC = SCN.map(() => [540, 1100]);
const ZM = [[1, 1], [1, 1.04], [1, 1.05], [1, 1], [1, 1.04], [1, 1], [1, 1.04], [1, 1], [1, 1], [1, 1], [1, 1]];
function subtitulos(ctx, t) { // estilo barbudo: arriba, mayúsculas, palabra a palabra, palabra clave en verde lima
  let c = null; for (const ch of SUBS) if (t >= ch.s - .05) c = ch; if (!c || t > DUR - .5) return;
  const g = ctx.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, "rgba(0,0,0,.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470);
  ctx.font = "64px PopX"; const sp = 18, lines = [[]]; let lw = 0;
  for (const w of c.words) { const ww = ctx.measureText(w.w).width + (w.k ? 24 : 0); if (lw + ww > 920 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...w, ww }); lw += ww + sp; }
  lines.forEach((L2, li) => { const tot = L2.reduce((a, w) => a + w.ww, 0) + sp * (L2.length - 1); let x = 540 - tot / 2; const y = 210 + li * 88;
    for (const w of L2) { const said = t >= w.s - .03;
      if (w.k) { ctx.beginPath(); ctx.roundRect(x, y - 4, w.ww, 80, 10); ctx.fillStyle = said ? "#aef04e" : "rgba(174,240,78,.45)"; ctx.fill(); }
      ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.shadowColor = w.k ? "transparent" : "rgba(0,0,0,.6)"; ctx.shadowBlur = 8;
      ctx.fillStyle = w.k ? "#14210a" : (said ? "#ffffff" : "rgba(255,255,255,.45)"); ctx.fillText(w.w, x + (w.k ? 12 : 0), y + 2); ctx.shadowBlur = 0; x += w.ww + sp; } });
}
const SPEC = {
  name: "ejemplo_diarrea", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const body = makeBody(), bodyLit = C.createCanvas(body.width, body.height), bl = bodyLit.getContext("2d"); bl.drawImage(body, 0, 0); bl.globalCompositeOperation = "source-atop"; bl.fillStyle = "rgba(255,170,60,.55)"; bl.fillRect(0, 0, body.width, body.height);
    return { off, grain, brain: makeBrain(), body, bodyLit };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const toon = (kk) => [0, 3, 5, 7, 8, 9, 10].includes(kk);
    const draw = (c, kk, uu) => { const z = lerp(ZM[kk][0], ZM[kk][1], clamp(uu / LEN(kk))), F = FOC[kk]; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#111113"; c.fillRect(0, 0, W, H); c.translate(540, 1100); c.scale(z, z); c.translate(-F[0], -F[1]); SCN[kk](c, START[kk] + uu, uu, S); c.restore();
      { // pase de luz y grano en todas las escenas (cartoon realista + lámina)
        c.save(); c.globalCompositeOperation = "soft-light"; const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, "rgba(255,255,255,.35)"); lg.addColorStop(.5, "rgba(128,128,128,0)"); lg.addColorStop(1, "rgba(0,0,0,.5)"); c.fillStyle = lg; c.fillRect(0, 0, W, H); c.restore();
        c.save(); c.globalAlpha = .07; c.globalCompositeOperation = "overlay"; c.drawImage(S.grain, -((i * 37) % 256), -((i * 91) % 256)); c.restore(); } };
    draw(ctx, k, u);
    const TD = .7;
    if (k > 0 && u < TD) { const p = eIO(u / TD), oc = S.off.getContext("2d"); draw(oc, k - 1, LEN(k - 1) + u);
      for (let j = 0; j < 4; j++) { const sc = 1 + p * (.35 + j * .06); ctx.save(); ctx.globalAlpha = (1 - p) * (j ? .22 : .85); ctx.translate(540, 1100); ctx.scale(sc, sc); ctx.translate(-540, -1100); ctx.drawImage(S.off, 0, 0); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = .35 * Math.sin(p * Math.PI); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (t > DUR - .8) { const p = eIO((t - (DUR - .8)) / .8), oc = S.off.getContext("2d"); draw(oc, 0, 0); ctx.save(); ctx.globalAlpha = p; ctx.drawImage(S.off, 0, 0); ctx.restore(); }
    ctx.save(); const vg = ctx.createRadialGradient(540, 1000, 420, 540, 1000, 1250); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(.7, "rgba(0,0,0,.2)"); vg.addColorStop(1, "rgba(0,0,0,.6)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    subtitulos(ctx, t);
  },
};

if (process.argv[2] === "jpg") {
  const fs = await import("node:fs"); const a = +process.argv[3], b = +process.argv[4];
  fs.mkdirSync(path.join(HERE, "out/f"), { recursive: true });
  const c = C.createCanvas(W, H), ctx = c.getContext("2d"), S = await SPEC.setup(ctx);
  for (let i = a; i < b; i++) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#111113"; ctx.fillRect(0, 0, W, H); SPEC.frame(ctx, i / FPS, i, S);
    fs.writeFileSync(path.join(HERE, `out/f/${String(i).padStart(4, "0")}.jpg`), c.toBuffer("image/jpeg", 93)); }
} else run(SPEC);
