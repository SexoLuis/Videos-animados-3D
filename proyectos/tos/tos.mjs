// tos.mjs — "¿Por qué tosemos?" video de prueba de 30 s sin audio: ella → zoom extremo a donde está la enfermedad.
// Estilo cartoon-ciencia: barbudo cartoon en las partes cómicas + ilustración científica realista en los datos.
//   node diarrea.mjs sheet 1,4,7,12,20,25,30,35,40,44,47,51,57 | jpg A B
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const L = await import(path.join(HERE, "lamina.mjs"));
const { C, W, H, bgDark, callout, readout, arrowHead, glowDot, mottle, bez, polyAt, tube, makeBrain, brainAt, brainPt, BR, nerve, impulses, makeBody, BODY, vesselSection } = L;
const { clamp, lerp, ss, eOut, eIO, eBack, at, line, ellipse, stroke, fill, rng, rad } = C;
const { run } = await import(path.join(HERE, "kit/lib/film.mjs"));
const T = await import(path.join(HERE, "cartoon.mjs"));
const fs0 = await import("node:fs");
const SUBS = JSON.parse(fs0.readFileSync(path.join(HERE, "subtitulos.json"), "utf8"));
{ const { GlobalFonts } = await import(path.join(HERE, "kit/node_modules/@napi-rs/canvas/index.js")); GlobalFonts.registerFromPath(path.join(HERE, "fuentes/Poppins-ExtraBold.ttf"), "PopX"); }
const FPS = 30, DUR = 30;
const START = [0, 4, 18, 22, 25], LEN = (k) => (START[k + 1] ?? DUR) - START[k];
const AMB = "#FFD35A", ROSA = "#FF9A9A", AZUL = "#9FC3FF", CREMA = "#EDE6DA", GRIS = "#C9B79A";
// ================================================================ utilidades
const { barbudo, bgToon: bgToon0, bokeh, halo, maletin, ink, thick, sweatDrop, vol, shadeR } = T;
const shake = (u, a) => [Math.sin(u * 53) * a, Math.cos(u * 47) * a];
const AGUA = "#7cc8ff";
function spline(P, n = 12) { // Catmull-Rom → polilínea densa
  const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((d) => .5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3))); } }
  out.push(P[P.length - 1]); return out; }
const flash = (ctx, u, cuts) => { const f = Math.max(0, ...cuts.map((c) => 1 - Math.abs(u - c) / .09)); if (f > 0) { ctx.save(); ctx.globalAlpha = f * .85; ctx.fillStyle = "#fff"; ctx.fillRect(-600, -600, 2400, 3200); ctx.restore(); } };

const INK2 = "#1a1218";
function puff(g, x, y, s, a, col = "#d9c9a8") { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); for (const [px, py, r] of [[-80, 10, 60], [-20, -40, 70], [60, -10, 64], [90, 40, 50], [10, 50, 62], [-70, 60, 46]]) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } }, col, 7);
  g.restore(); }
function speedLines(g, t, a, y0 = 500, y1 = 1750, dir = -1) { if (a <= 0) return; g.save(); g.globalAlpha = a; const R = C.rng(5);
  for (let i = 0; i < 22; i++) { const y = y0 + R() * (y1 - y0), L = 120 + R() * 260, x = ((R() * 1400 - t * 2600 * (1 + R())) % 1400 + 1400) % 1400 - 160;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - dir * L, y); g.lineWidth = 6 + R() * 6; g.strokeStyle = "rgba(255,255,255,.55)"; g.lineCap = "round"; g.stroke(); } g.restore(); }
// ================================================================ piezas nuevas (mujeres y frío)
const { ella } = T;
const SKE = "#f5c09c";
function brazo(g, sx, sy, hx, hy, sleeve = "#8a5cd6", skin = SKE, w = 64) { // brazo de "ella" (manga + mano)
  const mx = (sx + hx) / 2 + (hx > sx ? 30 : -30), my = (sy + hy) / 2 + 40;
  thick(g, [[sx, sy], [mx, my]], w, sleeve); thick(g, [[mx, my], [hx, hy]], w * .8, skin);
  ink(g, () => { g.beginPath(); g.arc(hx, hy, w * .55, 0, 7); }, skin, 5); }
function narizFria(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  const gr = g.createRadialGradient(0, 70, 4, 0, 70, 46); gr.addColorStop(0, "rgba(230,70,80,.85)"); gr.addColorStop(1, "rgba(230,70,80,0)"); g.fillStyle = gr; g.fillRect(-50, 20, 100, 100);
  const bl = g.createLinearGradient(0, -240, 0, 260); bl.addColorStop(0, "rgba(120,170,255,.0)"); bl.addColorStop(1, "rgba(120,170,255,.22)"); g.beginPath(); g.ellipse(0, 10, 210, 246, 0, 0, 7); g.fillStyle = bl; g.fill(); g.restore(); }
function frost(g, a, t = 0) { if (a <= 0) return; g.save(); g.globalAlpha = a; // escarcha en los bordes
  for (const [x0, y0, x1, y1] of [[0, 0, 0, 260], [0, 1920, 0, 1660], [0, 0, 220, 0], [1080, 0, 860, 0]]) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, "rgba(220,240,255,.85)"); gr.addColorStop(1, "rgba(220,240,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); }
  const R = rng(9); for (let i = 0; i < 46; i++) { const side = i % 4, p = R(); let x = side === 0 ? 0 : side === 1 ? 1080 : p * 1080, y = side === 2 ? 1920 : side === 3 ? 440 : 440 + p * 1480;
    const L = 40 + R() * 90, an = side === 0 ? 0 : side === 1 ? Math.PI : side === 2 ? -Math.PI / 2 : Math.PI / 2; g.save(); g.translate(x, y); g.rotate(an + (R() - .5) * .8);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); for (let k = 1; k < 4; k++) { g.moveTo(L * k / 4, 0); g.lineTo(L * k / 4 + 18, -16); g.moveTo(L * k / 4, 0); g.lineTo(L * k / 4 + 18, 16); }
    g.lineWidth = 3; g.strokeStyle = "rgba(240,250,255,.9)"; g.lineCap = "round"; g.stroke(); g.restore(); } g.restore(); }
function nieve(g, t, a, seed = 4, n = 60) { if (a <= 0) return; const R = rng(seed); g.save(); g.globalAlpha = a;
  for (let i = 0; i < n; i++) { const x = (R() * 1180 + 40 * Math.sin(t + i)) % 1180 - 50, sp = 80 + R() * 140, y = 440 + ((R() * 1500 + t * sp) % 1500), r = 3 + R() * 6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "rgba(255,255,255,.85)"; g.fill(); } g.restore(); }
function copo(g, x, y, r, rot = 0, col = "#e8f6ff") { g.save(); g.translate(x, y); g.rotate(rot); g.lineCap = "round";
  for (let k = 0; k < 6; k++) { g.save(); g.rotate(k * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.moveTo(0, -r * .55); g.lineTo(-r * .25, -r * .78); g.moveTo(0, -r * .55); g.lineTo(r * .25, -r * .78); g.lineWidth = r * .16 + 4; g.strokeStyle = INK2; g.stroke(); g.lineWidth = r * .16; g.strokeStyle = col; g.stroke(); g.restore(); } g.restore(); }
function aireAC(g, x, y, s, t, blow = 1) { g.save(); g.translate(x, y); g.scale(s, s); // minisplit en la pared
  ink(g, () => { g.beginPath(); g.roundRect(-260, -80, 520, 160, 40); }, "#eef1f4", 6); ink(g, () => { g.beginPath(); g.roundRect(-230, 30, 460, 34, 14); }, "#c9d0d8", 4);
  g.beginPath(); g.arc(200, -30, 10, 0, 7); g.fillStyle = blow ? "#4ad0ff" : "#555"; g.fill();
  if (blow > 0) { g.globalAlpha = blow; for (let i = 0; i < 7; i++) { const ph = (t * 1.3 + i / 7) % 1, xx = -200 + i * 66; g.beginPath(); g.moveTo(xx, 80 + ph * 40); g.bezierCurveTo(xx + 40, 140 + ph * 200, xx - 40, 220 + ph * 260, xx + 10, 300 + ph * 380); g.lineWidth = 8 * (1 - ph); g.strokeStyle = "rgba(170,225,255,.7)"; g.lineCap = "round"; g.stroke(); } }
  g.restore(); }
function control(g, x, y, s, rot = 0, press = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ink(g, () => { g.beginPath(); g.roundRect(-34, -110, 68, 220, 22); }, "#e8e8ee", 5);
  ink(g, () => { g.beginPath(); g.roundRect(-22, -90, 44, 40, 6); }, "#2a3b4a", 3); g.fillStyle = "#7ad8ff"; g.font = "26px PopX"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("16°", 0, -70);
  ink(g, () => { g.beginPath(); g.arc(0, -10, 14 - 3 * press, 0, 7); }, "#ff5d5d", 3); for (let i = 0; i < 4; i++) ink(g, () => { g.beginPath(); g.arc(-12 + (i % 2) * 24, 30 + Math.floor(i / 2) * 30, 8, 0, 7); }, "#b8bcc8", 2); g.restore(); }
function reloj(g, x, y, s, ang) { g.save(); g.translate(x, y); g.scale(s, s); halo(g, 0, 0, 300, "rgba(255,230,170,.25)");
  ink(g, () => { g.beginPath(); g.arc(0, 0, 230, 0, 7); }, "#c89048", 7); ink(g, () => { g.beginPath(); g.arc(0, 0, 196, 0, 7); }, "#fbf6ea", 5);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; line(g, [[Math.cos(a) * 160, Math.sin(a) * 160], [Math.cos(a) * 184, Math.sin(a) * 184]], k % 3 ? 5 : 10, INK2); }
  thick(g, [[0, 0], [Math.cos(ang / 12 - 1.57) * 100, Math.sin(ang / 12 - 1.57) * 100]], 20, "#2a1a18"); thick(g, [[0, 0], [Math.cos(ang - 1.57) * 160, Math.sin(ang - 1.57) * 160]], 12, "#c8323c");
  ink(g, () => { g.beginPath(); g.arc(0, 0, 18, 0, 7); }, "#2a1a18", 3); g.restore(); }
function cobijaT(g, x, y, w, h, col, col2, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const B = () => { g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 50); };
  ink(g, B, col, 6); g.save(); B(); g.clip(); for (let i = -4; i < 12; i++) { g.beginPath(); g.moveTo(-w / 2 + i * 70, -h / 2); g.lineTo(-w / 2 + i * 70 + h * .6, h / 2); g.lineWidth = 22; g.strokeStyle = col2; g.stroke(); } shadeR(g, -w * .2, -h * .3, w * .8, .35, .25); g.restore();
  for (const fx of [-.25, .2]) { g.beginPath(); g.moveTo(w * fx, -h / 2 + 10); g.quadraticCurveTo(w * fx + 30, 0, w * fx - 10, h / 2 - 10); g.lineWidth = 5; g.strokeStyle = "rgba(26,18,24,.35)"; g.stroke(); }
  g.restore(); }
function burrito(g, x, y, s, t, col = "#3fa7a0", col2 = "rgba(255,255,255,.18)") { g.save(); g.translate(x, y); g.scale(s, s); // cobija envolviendo hasta el cuello
  const B = () => { g.beginPath(); g.moveTo(-340, 1000); g.bezierCurveTo(-380, 600, -330, 330, -200, 250); g.quadraticCurveTo(0, 330, 200, 250); g.bezierCurveTo(330, 330, 380, 600, 340, 1000); g.closePath(); };
  ink(g, B, col, 6); g.save(); B(); g.clip(); for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-400, 300 + i * 90); g.quadraticCurveTo(0, 260 + i * 90, 400, 300 + i * 90); g.lineWidth = 26; g.strokeStyle = i % 2 ? col2 : "rgba(0,0,0,.12)"; g.stroke(); } shadeR(g, -100, 400, 500, .4, .25); g.restore();
  ink(g, () => { g.beginPath(); g.moveTo(-210, 250); g.quadraticCurveTo(0, 350, 210, 250); g.quadraticCurveTo(140, 330, 20, 400); g.quadraticCurveTo(-60, 330, -210, 250); g.closePath(); }, col, 5);
  g.restore(); }
function escritorio(g, t, ice = 0) { ink(g, () => { g.beginPath(); g.rect(-60, 1460, 1200, 70); }, "#8a5a3a", 7); ink(g, () => { g.beginPath(); g.rect(-60, 1530, 1200, 420); }, "#6e4630", 7);
  ink(g, () => { g.beginPath(); g.roundRect(600, 1040, 400, 290, 16); }, "#2a2f3a", 7); ink(g, () => { g.beginPath(); g.roundRect(620, 1060, 360, 250, 8); }, "#5ab0e8", 4);
  g.save(); g.beginPath(); g.roundRect(620, 1060, 360, 250, 8); g.clip(); for (let i = 0; i < 6; i++) line(g, [[650, 1100 + i * 32], [650 + 120 + (i * 53) % 160, 1100 + i * 32]], 10, "rgba(255,255,255,.55)"); g.restore();
  ink(g, () => { g.beginPath(); g.rect(775, 1330, 50, 80); }, "#3a3f4a", 5); ink(g, () => { g.beginPath(); g.roundRect(700, 1410, 200, 50, 10); }, "#3a3f4a", 5);
  ink(g, () => { g.beginPath(); g.roundRect(120, 1380, 120, 90, 14); }, "#f2ece0", 5); ink(g, () => { g.beginPath(); g.ellipse(180, 1386, 60, 14, 0, 0, 7); }, "#5a3218", 3); // taza
  if (ice > 0) { g.save(); g.globalAlpha = ice; carambanos(g, 600, 1040, 400, 9, t); carambanos(g, -60, 1460, 1200, 18, t + 1); ink(g, () => { g.beginPath(); g.ellipse(180, 1386, 60, 14, 0, 0, 7); }, "#cfeaff", 3); g.restore(); } }
function carambanos(g, x, y, w, n, t = 0) { const R = rng(Math.round(x + w)); for (let i = 0; i < n; i++) { const cx = x + (i + .5) * w / n, L = 40 + R() * 90, bw = w / n * .45;
  ink(g, () => { g.beginPath(); g.moveTo(cx - bw, y); g.lineTo(cx + bw, y); g.lineTo(cx + 2, y + L); g.closePath(); }, "#d8f0ff", 3);
  const d = (t * .7 + R()) % 1; if (d > .7) { g.beginPath(); g.arc(cx + 2, y + L + (d - .7) * 300, 5, 0, 7); g.fillStyle = "rgba(200,235,255,.9)"; g.fill(); } } }
function congelador(g, t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; // interior del congelador
  const bg = g.createLinearGradient(0, 300, 0, 1920); bg.addColorStop(0, "#dff2ff"); bg.addColorStop(1, "#8fc4ea"); g.fillStyle = bg; g.fillRect(-200, -200, 1480, 2400);
  for (const y of [760, 1500]) { ink(g, () => { g.beginPath(); g.rect(-60, y, 1200, 26); }, "#f4fbff", 5); }
  for (const [x, y] of [[90, 700], [230, 700], [880, 700], [990, 700]]) ink(g, () => { g.beginPath(); g.roundRect(x - 55, y - 60, 110, 60, 8); }, "#bfe2ff", 4);
  for (const [x, y, r] of [[120, 1440, 60], [960, 1430, 70]]) { ink(g, () => { g.beginPath(); g.ellipse(x, y, r * 1.3, r, 0, 0, 7); }, "#7fd27a", 4); }
  carambanos(g, -60, 786, 1200, 16, t); g.restore(); }
function microscopio(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.roundRect(-150, 160, 300, 60, 18); }, "#3a4256", 6); ink(g, () => { g.beginPath(); g.moveTo(60, 160); g.quadraticCurveTo(140, 0, 60, -120); g.lineTo(20, -100); g.quadraticCurveTo(90, 10, 10, 160); g.closePath(); }, "#e8ecf2", 5);
  ink(g, () => { g.beginPath(); g.roundRect(-110, 40, 160, 24, 8); }, "#3a4256", 4); g.save(); g.translate(-10, -60); g.rotate(-.5); ink(g, () => { g.beginPath(); g.roundRect(-30, -150, 60, 220, 14); }, "#f3f5f8", 5); ink(g, () => { g.beginPath(); g.roundRect(-36, -180, 72, 40, 10); }, "#3a4256", 4); ink(g, () => { g.beginPath(); g.roundRect(-18, 70, 36, 50, 6); }, "#c8cdd6", 4); g.restore();
  g.restore(); }
function ventana(g, x, y, w, h, t, sun = 1) { ink(g, () => { g.beginPath(); g.roundRect(x, y, w, h, 14); }, "#7ec8ff", 8);
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 14); g.clip(); const sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, "#5ab8ff"); sk.addColorStop(1, "#ffe3a0"); g.fillStyle = sk; g.fillRect(x, y, w, h);
  if (sun) { const sx = x + w * .7, sy = y + h * .32; halo(g, sx, sy, 170, "rgba(255,230,120,.7)"); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + t * .5; line(g, [[sx + Math.cos(a) * 70, sy + Math.sin(a) * 70], [sx + Math.cos(a) * 105, sy + Math.sin(a) * 105]], 9, "#ffd34a"); } ink(g, () => { g.beginPath(); g.arc(sx, sy, 58, 0, 7); }, "#ffd84a", 4); }
  ink(g, () => { g.beginPath(); g.ellipse(x + w * .3, y + h, w * .5, 70, 0, 0, 7); }, "#5cb85a", 4); g.restore();
  g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); g.lineWidth = 8; g.strokeStyle = INK2; g.stroke(); }
function termometroT(g, x, y, s, lvl, col = "#ff5a4a") { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.roundRect(-34, -260, 68, 300, 34); }, "#f4f6fa", 5);
  ink(g, () => { g.beginPath(); g.arc(0, 60, 56, 0, 7); }, col, 5); g.beginPath(); g.roundRect(-14, 40 - 280 * lvl, 28, 280 * lvl, 14); g.fillStyle = col; g.fill();
  for (let i = 0; i < 6; i++) line(g, [[20, -220 + i * 40], [34, -220 + i * 40]], 4, "rgba(26,18,24,.6)"); g.restore(); }
function termostato(g, x, y, s, ang, t) { g.save(); g.translate(x, y); g.scale(s, s); halo(g, 0, 0, 380, "rgba(140,200,255,.25)");
  ink(g, () => { g.beginPath(); g.arc(0, 0, 300, 0, 7); }, "#e8ecf2", 7); ink(g, () => { g.beginPath(); g.arc(0, 0, 250, 0, 7); }, "#232a36", 5);
  for (let k = 0; k <= 20; k++) { const a = -Math.PI * 1.25 + k / 20 * Math.PI * 1.5, c = k < 10 ? `rgb(${255},${120 + k * 8},${80 + k * 8})` : `rgb(${120 - (k - 10) * 6},${200},${255})`; line(g, [[Math.cos(a) * 205, Math.sin(a) * 205], [Math.cos(a) * 235, Math.sin(a) * 235]], 9, c); }
  g.save(); g.rotate(ang); line(g, [[0, 0], [0, -180]], 14, "#ffffff"); g.restore();
  const hot = clamp(1 - ang / 2.3); ink(g, () => { g.beginPath(); g.arc(0, 0, 110, 0, 7); }, `rgb(${Math.round(lerp(120, 255, hot))},${Math.round(lerp(200, 140, hot))},${Math.round(lerp(255, 90, hot))})`, 5);
  if (ang > 1.6) copo(g, 0, 0, 70 * ss(1.6, 2.2, ang), t); g.restore(); }
function pinguino(g, x, y, s, t, { wave = 0, look = [0, 0] } = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.05 * Math.sin(t * 3));
  const B = () => { g.beginPath(); g.moveTo(0, -300); g.bezierCurveTo(150, -300, 180, -60, 170, 120); g.bezierCurveTo(160, 260, 100, 300, 0, 300); g.bezierCurveTo(-100, 300, -160, 260, -170, 120); g.bezierCurveTo(-180, -60, -150, -300, 0, -300); g.closePath(); };
  ink(g, B, "#22283a", 6); ink(g, () => { g.beginPath(); g.moveTo(0, -150); g.bezierCurveTo(110, -150, 130, 0, 120, 120); g.bezierCurveTo(110, 240, 60, 280, 0, 280); g.bezierCurveTo(-60, 280, -110, 240, -120, 120); g.bezierCurveTo(-130, 0, -110, -150, 0, -150); g.closePath(); }, "#f4f2ee", 4);
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 160, -20); g.rotate(sd * (.3 + (sd > 0 ? wave * (.6 + .4 * Math.sin(t * 10)) : 0))); ink(g, () => { g.beginPath(); g.ellipse(sd * 30, 90, 36, 120, sd * -.2, 0, 7); }, "#22283a", 5); g.restore(); }
  for (const ex of [-52, 52]) { ink(g, () => { g.beginPath(); g.arc(ex, -190, 34, 0, 7); }, "#fff", 4); g.beginPath(); g.arc(ex + look[0] * 10, -186 + look[1] * 10, 16, 0, 7); g.fillStyle = "#120c0c"; g.fill(); g.beginPath(); g.arc(ex - 6 + look[0] * 10, -194, 6, 0, 7); g.fillStyle = "#fff"; g.fill(); }
  ink(g, () => { g.beginPath(); g.moveTo(-40, -130); g.quadraticCurveTo(0, -150, 40, -130); g.lineTo(0, -80); g.closePath(); }, "#ffa63a", 4);
  for (const sd of [-1, 1]) ink(g, () => { g.beginPath(); g.ellipse(sd * 60, 300, 60, 22, 0, 0, 7); }, "#ffa63a", 4);
  ink(g, () => { g.beginPath(); g.roundRect(-140, -60, 280, 50, 20); }, "#e85a6a", 4); ink(g, () => { g.beginPath(); g.roundRect(70, -30, 50, 130, 16); }, "#e85a6a", 4); // bufanda
  g.restore(); }
function iceberg(g, t) { const sk = g.createLinearGradient(0, 300, 0, 1500); sk.addColorStop(0, "#0d1e3a"); sk.addColorStop(1, "#3a6a9a"); g.fillStyle = sk; g.fillRect(-200, -200, 1480, 2400);
  for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = .35; g.beginPath(); for (let x = -100; x <= 1180; x += 20) g.lineTo(x, 600 + i * 70 + 60 * Math.sin(x / 160 + t * .6 + i)); g.lineTo(1180, 900); g.lineTo(-100, 900); g.closePath(); const ag = g.createLinearGradient(0, 520, 0, 900); ag.addColorStop(0, i === 1 ? "rgba(180,120,255,.8)" : "rgba(90,255,170,.8)"); ag.addColorStop(1, "rgba(90,255,170,0)"); g.fillStyle = ag; g.fill(); g.restore(); }
  for (let i = 0; i < 40; i++) { const R = rng(i + 3); g.beginPath(); g.arc(R() * 1080, 450 + R() * 400, 2, 0, 7); g.fillStyle = `rgba(255,255,255,${.4 + .4 * Math.sin(t * 3 + i)})`; g.fill(); }
  ink(g, () => { g.beginPath(); g.rect(-100, 1560, 1300, 500); }, "#1e4a78", 6);
  ink(g, () => { g.beginPath(); g.moveTo(-40, 1600); g.lineTo(80, 1250); g.lineTo(260, 1180); g.lineTo(520, 1220); g.lineTo(760, 1160); g.lineTo(1000, 1260); g.lineTo(1120, 1600); g.closePath(); }, "#e6f4ff", 6);
  g.save(); g.beginPath(); g.moveTo(-40, 1600); g.lineTo(80, 1250); g.lineTo(260, 1180); g.lineTo(520, 1220); g.lineTo(760, 1160); g.lineTo(1000, 1260); g.lineTo(1120, 1600); g.closePath(); g.clip(); g.fillStyle = "rgba(120,180,230,.4)"; g.beginPath(); g.moveTo(520, 1220); g.lineTo(700, 1600); g.lineTo(1120, 1600); g.lineTo(1000, 1260); g.lineTo(760, 1160); g.closePath(); g.fill(); g.restore(); }
function estrogeno(g, x, y, s, a, rot = 0) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s); // esqueleto esteroide (4 anillos)
  const hex = (cx, cy) => Array.from({ length: 6 }, (_, k) => [cx + 40 * Math.cos(k * Math.PI / 3 + Math.PI / 6), cy + 40 * Math.sin(k * Math.PI / 3 + Math.PI / 6)]);
  const rings = [hex(-104, 20), hex(-35, -20), hex(34, 20)], pent = Array.from({ length: 5 }, (_, k) => [100 + 36 * Math.cos(k * 2 * Math.PI / 5 + Math.PI), -10 + 36 * Math.sin(k * 2 * Math.PI / 5 + Math.PI)]);
  g.save(); g.globalCompositeOperation = "lighter"; glowDot(g, 0, 0, 60, "rgba(255,120,200,.35)", .6); g.restore();
  for (const P of [...rings, pent]) { g.beginPath(); P.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.lineWidth = 6; g.strokeStyle = "#ffb0dc"; g.stroke(); }
  for (const P of [...rings, pent]) for (const [px, py] of P) { g.beginPath(); g.arc(px, py, 7, 0, 7); g.fillStyle = "#4a4a58"; g.fill(); stroke(g, 1, "rgba(255,255,255,.5)"); }
  for (const [px, py, c] of [[-160, 50, "#ff5a5a"], [150, -40, "#ff5a5a"]]) { g.beginPath(); g.arc(px, py, 11, 0, 7); g.fillStyle = c; g.fill(); }
  g.restore(); }
function musculo(g, bx, by, bs, wk, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; // fibras musculares sobre la silueta
  for (const [x, y, rx, ry] of [[132, 440, 22, 90], [388, 440, 22, 90], [210, 930, 34, 120], [310, 930, 34, 120], [205, 1200, 26, 100], [315, 1200, 26, 100]]) {
    const X = bx + x * bs, Y = by + y * bs, RX = rx * bs * wk, RY = ry * bs; g.save(); g.beginPath(); g.ellipse(X, Y, RX, RY, 0, 0, 7); const gr = g.createRadialGradient(X - RX * .3, Y - RY * .3, 2, X, Y, RY); gr.addColorStop(0, "#ff8a8a"); gr.addColorStop(1, "#a8202e"); g.fillStyle = gr; g.fill(); g.clip();
    for (let k = -4; k <= 4; k++) line(g, [[X + k * RX / 4, Y - RY], [X + k * RX / 5, Y + RY]], 1.4, "rgba(255,220,220,.45)"); g.restore(); }
  g.restore(); }
function calorOlas(g, x, y, w, t, a, n = 5) { if (a <= 0) return; g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const ph = (t * .6 + i / n) % 1, xx = x - w / 2 + (i + .5) * w / n;
  g.beginPath(); for (let k = 0; k <= 20; k++) { const yy = y - ph * 260 - k * 9; g.lineTo(xx + 12 * Math.sin(k * .7 + t * 5 + i), yy); } g.lineWidth = 7; g.strokeStyle = `rgba(255,150,60,${.8 * Math.sin(ph * Math.PI)})`; g.lineCap = "round"; g.stroke(); } g.restore(); }

// ================================================================ piezas nuevas (depresión posparto)
function bebe(g, x, y, s, t = 0, { cry = 0, sleep = 1 } = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.25);
  const B = () => { g.beginPath(); g.ellipse(0, 40, 190, 120, 0, 0, 7); }; ink(g, B, "#f3e6c8", 6); g.save(); B(); g.clip(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-200 + i * 70, -80); g.quadraticCurveTo(-170 + i * 70, 40, -210 + i * 70, 170); g.lineWidth = 5; g.strokeStyle = "rgba(160,120,80,.3)"; g.stroke(); } g.restore();
  ink(g, () => { g.beginPath(); g.arc(-110, 0, 92, 0, 7); }, "#f2c6a4", 5); // cara
  ink(g, () => { g.beginPath(); g.arc(-110, -20, 104, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(-110, -70, -214, -20); g.closePath(); }, "#ffd2e0", 4); // gorrito
  if (sleep && !cry) for (const ex of [-145, -75]) { g.beginPath(); g.moveTo(ex - 16, 6); g.quadraticCurveTo(ex, 18, ex + 16, 6); g.lineWidth = 5; g.strokeStyle = INK2; g.lineCap = "round"; g.stroke(); }
  if (cry) { for (const ex of [-145, -75]) { g.beginPath(); g.moveTo(ex - 16, 10); g.lineTo(ex + 16, 2); g.lineWidth = 5; g.strokeStyle = INK2; g.stroke(); } ink(g, () => { g.beginPath(); g.ellipse(-110, 50, 22, 18 + 6 * Math.sin(t * 14), 0, 0, 7); }, "#7a2030", 4); }
  else { g.beginPath(); g.arc(-110, 46, 8, 0, Math.PI); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); }
  for (const ex of [-160, -60]) { const gr = g.createRadialGradient(ex, 34, 2, ex, 34, 24); gr.addColorStop(0, "rgba(240,110,110,.55)"); gr.addColorStop(1, "rgba(240,110,110,0)"); g.fillStyle = gr; g.fillRect(ex - 26, 8, 52, 52); }
  g.restore(); }
function ojeras(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  for (const ex of [-90, 90]) { const gr = g.createRadialGradient(ex, 70, 4, ex, 70, 60); gr.addColorStop(0, "rgba(110,70,120,.55)"); gr.addColorStop(1, "rgba(110,70,120,0)"); g.fillStyle = gr; g.fillRect(ex - 64, 40, 128, 70);
    g.beginPath(); g.moveTo(ex - 44, 70); g.quadraticCurveTo(ex, 92, ex + 44, 70); g.lineWidth = 4; g.strokeStyle = "rgba(90,50,80,.6)"; g.stroke(); }
  for (let i = 0; i < 9; i++) { const a0 = -2.6 + i * .32; g.beginPath(); g.moveTo(Math.cos(a0) * 250, -90 + Math.sin(a0) * 250); g.quadraticCurveTo(Math.cos(a0) * 330, -90 + Math.sin(a0) * 320, Math.cos(a0 + .12) * 360, -90 + Math.sin(a0 + .1) * 350); g.lineWidth = 6; g.strokeStyle = "#3b2420"; g.lineCap = "round"; g.stroke(); } // pelos parados
  g.restore(); }
function lagrimas(g, x, y, s, t, a, big = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  for (const sd of [-1, 1]) { const ex = sd * 90; if (big > .5) { g.beginPath(); g.moveTo(ex - 30, 50); g.bezierCurveTo(ex - 40 + sd * -20, 200, ex + sd * 140, 300, ex + sd * 200, 520); g.lineTo(ex + sd * 250, 520); g.bezierCurveTo(ex + sd * 180, 300, ex + 40, 200, ex + 30, 50); g.closePath(); const gr = g.createLinearGradient(0, 50, 0, 520); gr.addColorStop(0, "rgba(120,200,255,.95)"); gr.addColorStop(1, "rgba(120,200,255,.2)"); g.fillStyle = gr; g.fill(); g.lineWidth = 3; g.strokeStyle = "rgba(30,90,160,.6)"; g.stroke(); }
    for (let k = 0; k < 3; k++) { const ph = (t * 1.4 + k / 3 + (sd > 0 ? .5 : 0)) % 1; sweatDrop(g, ex + sd * (20 + ph * 90 * big), 70 + ph * 300 * big, .7, Math.sin(ph * Math.PI)); } }
  g.restore(); }
function cuchara(g, x, y, s, rot, col = "#cfd6e0", deco = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  thick(g, [[0, 0], [0, 260]], 30, col); ink(g, () => { g.beginPath(); g.ellipse(0, -60, 62, 90, 0, 0, 7); }, col, 5);
  g.save(); g.beginPath(); g.ellipse(-16, -80, 18, 40, -.2, 0, 7); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); g.restore();
  if (deco) ink(g, () => { g.beginPath(); g.arc(0, 220, 26, 0, 7); }, "#ff8ab0", 4); g.restore(); }
function nubeLluvia(g, x, y, s, t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + i / 14) % 1, xx = -150 + (i * 37) % 300; g.beginPath(); g.moveTo(xx, 40 + ph * 380); g.lineTo(xx - 8, 70 + ph * 380); g.lineWidth = 5; g.strokeStyle = `rgba(140,180,255,${.8 * (1 - ph)})`; g.lineCap = "round"; g.stroke(); }
  const CL = [[-130, 10, 70], [-50, -40, 90], [60, -30, 84], [140, 10, 64], [0, 30, 80]]; for (const [px, py, r] of CL) { g.beginPath(); g.arc(px, py, r + 4, 0, 7); g.fillStyle = "#2a1a18"; g.fill(); } for (const [px, py, r] of CL) { g.beginPath(); g.arc(px, py, r, 0, 7); g.fillStyle = "#5a6478"; g.fill(); } g.save(); g.beginPath(); for (const [px, py, r] of CL) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } g.clip(); shadeR(g, -40, -40, 220, .45, .3); g.restore(); g.restore(); }
function corazon(g, x, y, s, crack = 0, t = 0, col = "#ff5d7a") { g.save(); g.translate(x, y); g.scale(s, s);
  const half = (sd) => { g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(sd * 60, -150, sd * 200, -90, sd * 170, 20); g.bezierCurveTo(sd * 140, 110, sd * 40, 170, 0, 220); g.lineTo(sd * 20 * 0, 160); g.lineTo(sd * 30, 90); g.lineTo(-sd * 20, 30); g.lineTo(sd * 20, -20); g.closePath(); };
  if (crack < .02) { ink(g, () => { g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(60, -150, 200, -90, 170, 20); g.bezierCurveTo(140, 110, 40, 170, 0, 220); g.bezierCurveTo(-40, 170, -140, 110, -170, 20); g.bezierCurveTo(-200, -90, -60, -150, 0, -60); g.closePath(); }, col, 5); g.restore(); return; }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * crack * 70, crack * crack * 40); g.rotate(sd * crack * .35); ink(g, () => half(sd), col, 5); g.restore(); }
  g.restore(); }
function icono(g, kind, x, y, s, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s * (.6 + .4 * a), s * (.6 + .4 * a));
  halo(g, 0, 0, 150, "rgba(255,255,255,.12)"); ink(g, () => { g.beginPath(); g.arc(0, 0, 100, 0, 7); }, "#2a2236", 5);
  if (kind === "ansiedad") { g.beginPath(); for (let k = 0; k < 60; k++) { const an = k * .5, r = 20 + 50 * ((k * 37) % 13) / 13; g.lineTo(Math.cos(an + t * 3) * r, Math.sin(an + t * 3) * r * .8); } g.lineWidth = 6; g.strokeStyle = "#ffd35a"; g.stroke(); }
  else if (kind === "irrita") { for (const [rx, ry] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.beginPath(); g.moveTo(rx * 10, ry * 40); g.quadraticCurveTo(rx * 10, ry * 10, rx * 40, ry * 10); g.lineWidth = 18; g.strokeStyle = "#ff4a4a"; g.lineCap = "round"; g.stroke(); } }
  else if (kind === "culpa") { ink(g, () => { g.beginPath(); g.moveTo(-60, 50); g.lineTo(60, 50); g.lineTo(44, -20); g.lineTo(-44, -20); g.closePath(); }, "#7a8090", 4); ink(g, () => { g.beginPath(); g.arc(0, -36, 18, 0, 7); }, null, 6); g.fillStyle = "#fff"; g.font = "38px PopX"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("kg", 0, 18); }
  else if (kind === "bateria") { ink(g, () => { g.beginPath(); g.roundRect(-60, -34, 110, 68, 10); }, "#2a2236", 5); ink(g, () => { g.beginPath(); g.roundRect(50, -14, 14, 28, 4); }, "#cfd6e0", 3); g.beginPath(); g.roundRect(-52, -26, 22 * (.5 + .5 * Math.sin(t * 6) ** 2), 52, 6); g.fillStyle = "#ff4a4a"; g.fill(); }
  else if (kind === "interes") { ink(g, () => { g.beginPath(); g.ellipse(-10, 24, 40, 30, -.3, 0, 7); }, "#9a9aa6", 4); thick(g, [[14, 10], [50, -60]], 12, "#9a9aa6"); for (const dy of [-40, -20, 0]) line(g, [[-70, dy], [70, dy + 10]], 4, "rgba(200,200,210,.3)"); line(g, [[-60, 60], [60, -60]], 10, "#ff4a4a"); }
  g.restore(); }
function manosAbrazo(g, p, t) { if (p <= 0) return; // brazos de alguien más que la cubren con una manta
  for (const sd of [-1, 1]) { const sx = 540 + sd * 700, ex = 540 + sd * lerp(700, 250, eOut(p)); thick(g, [[sx, 1420], [ex, 1360]], 70, "#3a6ea8"); ink(g, () => { g.beginPath(); g.ellipse(ex - sd * 20, 1350, 50, 40, 0, 0, 7); }, "#d9a07c", 5); } }
function chal(g, x, y, s, col = "#e8b83a") { g.save(); g.translate(x, y); g.scale(s, s); // chal sobre los hombros
  for (const sd of [-1, 1]) { const P = () => { g.beginPath(); g.moveTo(sd * 40, 300); g.quadraticCurveTo(sd * 200, 280, sd * 310, 360); g.lineTo(sd * 320, 780); g.lineTo(sd * 150, 780); g.quadraticCurveTo(sd * 120, 520, sd * 40, 300); g.closePath(); };
    ink(g, P, col, 6); g.save(); P(); g.clip(); for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(sd * (20 + i * 30), 280); g.lineTo(sd * (20 + i * 30) + sd * 80, 800); g.lineWidth = 12; g.strokeStyle = "rgba(255,255,255,.18)"; g.stroke(); } shadeR(g, sd * 200, 400, 360, .4, .25); g.restore();
    for (let k = 0; k < 6; k++) line(g, [[sd * (155 + k * 28), 780], [sd * (155 + k * 28), 820]], 6, col); }
  g.restore(); }
function taza2(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.arc(70, 10, 38, -1.2, 1.2); }, null, 14); ink(g, () => { g.beginPath(); g.moveTo(-70, -60); g.lineTo(70, -60); g.lineTo(60, 70); g.quadraticCurveTo(0, 90, -60, 70); g.closePath(); }, "#ffd88a", 5);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-26 + i * 26, -80); g.bezierCurveTo(-6 + i * 26, -110 - 6 * Math.sin(t * 4 + i), -46 + i * 26, -132, -26 + i * 26, -160); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.45)"; g.stroke(); } g.restore(); }
function cama(g) { ink(g, () => { g.beginPath(); g.rect(-60, 1450, 1200, 520); }, "#3e4a7a", 7); ink(g, () => { g.beginPath(); g.roundRect(-20, 1380, 1120, 120, 50); }, "#e8e6f2", 6); }
function cocina(g) { ink(g, () => { g.beginPath(); g.rect(-60, 1460, 1200, 60); }, "#d8cfc2", 6); ink(g, () => { g.beginPath(); g.rect(-60, 1520, 1200, 460); }, "#9a6a46", 7);
  for (let i = 0; i < 4; i++) ink(g, () => { g.beginPath(); g.roundRect(20 + i * 270, 1570, 240, 300, 10); }, "#a87650", 4);
  for (let x = 0; x < 1080; x += 90) for (let y = 480; y < 1460; y += 90) { g.beginPath(); g.rect(x, y, 90, 90); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.06)"; g.stroke(); } }

// ================================================================ piezas nuevas (granos premenstruales)
const { chocoToon } = T;
function glandulaToon(g, x, y, s, t, pump = 0) { sombraSuelo(g, x + 20 * s, y + 210 * s, 260 * s, .5); g.save(); g.translate(x, y); g.scale(s * (1 + .06 * pump * Math.sin(t * 14)), s * (1 - .06 * pump * Math.sin(t * 14)));
  const B = () => { g.beginPath(); for (const [px, py, r] of [[-90, 20, 100], [80, 20, 100], [0, -40, 110], [0, 90, 100]]) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } };
  for (const [px, py, r] of [[-90, 20, 100], [80, 20, 100], [0, -40, 110], [0, 90, 100]]) { g.beginPath(); g.arc(px, py, r + 4, 0, 7); g.fillStyle = "#2a1a18"; g.fill(); }
  B(); g.fillStyle = "#f2c45a"; g.fill(); g.save(); B(); g.clip(); shadeR(g, -60, -80, 260, .4, .35); { const R2 = rng(61); for (let i = 0; i < 60; i++) { const px = -180 + R2() * 360, py = -150 + R2() * 330, r = 6 + R2() * 14; const dg = g.createRadialGradient(px - r * .3, py - r * .3, 1, px, py, r); dg.addColorStop(0, "rgba(255,250,220,.75)"); dg.addColorStop(.7, "rgba(255,220,120,.35)"); dg.addColorStop(1, "rgba(160,100,20,.45)"); g.beginPath(); g.arc(px, py, r, 0, 7); g.fillStyle = dg; g.fill(); } } g.restore(); for (const [px, py, r] of [[-90, 20, 100], [80, 20, 100], [0, -40, 110], [0, 90, 100]]) { g.save(); g.translate(px, py); brillo(g, () => { g.beginPath(); g.arc(0, 0, r, 0, 7); }, r, { spec: .55, sh: .25, caus: "rgba(255,250,200,.25)" }); g.restore(); }
  caraK(g, 120, { mouth: pump > .3 ? "o" : "smile", open: 1 + pump, brow: pump > .3 ? 1 : 0, blink: (t % 3) < .1 });
  sweatDrop(g, 140, -100, 1, pump); g.restore(); }
function calendario(g, x, y, s, t, mark = 1, sticker = 0) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.roundRect(-300, -320, 600, 640, 24); }, "#fbf6ea", 6); ink(g, () => { g.beginPath(); g.roundRect(-300, -320, 600, 110, [24, 24, 0, 0]); }, "#d9506a", 6);
  for (const sd of [-1, 1]) ink(g, () => { g.beginPath(); g.roundRect(sd * 160 - 14, -350, 28, 70, 12); }, "#8a8f9a", 4);
  g.font = "34px PopX"; g.textAlign = "center"; g.textBaseline = "middle"; for (let d = 1; d <= 28; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), cx = -255 + c * 85, cy = -150 + r * 105; g.fillStyle = d === 26 ? "#d9506a" : "#4a3a3a"; g.fillText(String(d), cx, cy); }
  if (mark > 0) { const cx = -255 + 4 * 85, cy = -150 + 3 * 105; g.save(); g.globalAlpha = mark; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.lineWidth = 8; g.strokeStyle = "#d9506a"; g.stroke(); g.restore(); g.save(); g.translate(cx + 2 * 85 * 0 + 85, cy); g.scale(mark, mark); g.beginPath(); g.moveTo(0, -36); g.bezierCurveTo(26, -4, 30, 30, 0, 32); g.bezierCurveTo(-30, 30, -26, -4, 0, -36); g.fillStyle = "#d8283a"; g.fill(); g.restore(); }
  if (sticker > 0) { const cx = -255 + 3 * 85, cy = -150 + 3 * 105; g.save(); g.translate(cx, cy - 10); granoToon(g, 0, 0, .22 * sticker, t, { mood: "grin" }); g.restore(); }
  g.restore(); }
function confeti(g, t, a, seed = 3) { if (a <= 0) return; const Rr = rng(seed); g.save(); g.globalAlpha = a;
  for (let i = 0; i < 70; i++) { const x = Rr() * 1080, sp = 200 + Rr() * 300, y = 300 + ((Rr() * 1400 + t * sp) % 1500); g.save(); g.translate(x + 30 * Math.sin(t * 2 + i), y); g.rotate(t * 5 + i); g.fillStyle = ["#ff5d8a", "#ffe14a", "#5dd6ff", "#7CFFB0", "#b98aff"][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); } g.restore(); }
function espejo(g, x, y, w, h) { ink(g, () => { g.beginPath(); g.roundRect(x - w / 2 - 30, y - h / 2 - 30, w + 60, h + 60, 60); }, "#c8924e", 7); g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 40); g.clip(); const mg = g.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2); mg.addColorStop(0, "#cfe6f2"); mg.addColorStop(1, "#7aa2b8"); g.fillStyle = mg; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore(); }
function espejoBrillo(g, x, y, w, h) { g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 40); g.clip(); g.globalAlpha = .25; for (const dx of [-.3, -.15]) { g.beginPath(); g.moveTo(x + w * dx, y - h / 2); g.lineTo(x + w * dx + 80, y - h / 2); g.lineTo(x + w * dx - 200, y + h / 2); g.lineTo(x + w * dx - 280, y + h / 2); g.closePath(); g.fillStyle = "#fff"; g.fill(); } g.restore(); }
function boleto(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const B = () => { g.beginPath(); g.moveTo(-160, -70); g.lineTo(160, -70); g.arc(160, 0, 24, -Math.PI / 2, Math.PI / 2, true); g.lineTo(160, 70); g.lineTo(-160, 70); g.arc(-160, 0, 24, Math.PI / 2, -Math.PI / 2, true); g.closePath(); };
  ink(g, B, "#ffd35a", 5); g.setLineDash([10, 10]); line(g, [[80, -66], [80, 66]], 4, "rgba(42,26,24,.6)"); g.setLineDash([]);
  ink(g, () => { g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 18 : 42, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(-40 + Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); }, "#ff5d8a", 4); g.restore(); }
function pielDetalle(g, top, ep, X, swell, t) { const R = rng(77);
  for (let i = 0; i < 46; i++) { const x = i * 24 + R() * 10, y = top + 6 * Math.sin(x / 50) + 2 + R() * 10; g.beginPath(); g.ellipse(x, y, 16 + R() * 10, 2.5, (R() - .5) * .2, 0, 7); g.fillStyle = "rgba(255,235,215,.45)"; g.fill(); g.lineWidth = .8; g.strokeStyle = "rgba(140,80,60,.35)"; g.stroke(); } // capa córnea
  for (let x = 0; x <= 1080; x += 14) { const y = top + ep + 16 * Math.sin(x / 40) - 8; g.beginPath(); g.ellipse(x, y, 7, 9, 0, 0, 7); g.fillStyle = "rgba(120,60,70,.35)"; g.fill(); if ((x / 14) % 5 === 0) { g.beginPath(); g.arc(x, y - 6, 3, 0, 7); g.fillStyle = "rgba(70,30,20,.6)"; g.fill(); } } // capa basal y melanina
  g.save(); for (let i = 0; i < 70; i++) { const x0 = R() * 1080, y0 = top + ep + 60 + R() * 700; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 40, y0 - 14, x0 + 80, y0 + 14, x0 + 120, y0 + (R() - .5) * 20); g.lineWidth = 3 + R() * 3; g.strokeStyle = `rgba(250,${190 + R() * 30 | 0},190,.22)`; g.stroke(); } g.restore(); // colágeno
  for (let k = 0; k < 9; k++) { const cx = 60 + k * 120 + (k > 3 ? 70 : 0); if (Math.abs(cx - X) < 120) continue; const b = top + ep + 16 * Math.sin(cx / 40); // asas capilares con glóbulos rojos
    const P = () => { g.beginPath(); g.moveTo(cx - 18, b + 140); g.bezierCurveTo(cx - 20, b - 10, cx + 20, b - 10, cx + 18, b + 140); };
    P(); g.lineWidth = 9 + 4 * swell; g.strokeStyle = `rgba(200,40,50,${.4 + .3 * swell})`; g.stroke(); P(); g.lineWidth = 3; g.strokeStyle = "rgba(255,190,190,.4)"; g.stroke();
    for (let j = 0; j < 5; j++) { const q = ((t * .4 + j / 5 + k * .13) % 1), tt = q, xx = (1 - tt) ** 3 * (cx - 18) + 3 * (1 - tt) ** 2 * tt * (cx - 20) + 3 * (1 - tt) * tt * tt * (cx + 20) + tt ** 3 * (cx + 18), yy = (1 - tt) ** 3 * (b + 140) + 3 * (1 - tt) ** 2 * tt * (b - 10) + 3 * (1 - tt) * tt * tt * (b - 10) + tt ** 3 * (b + 140); g.beginPath(); g.ellipse(xx, yy, 5, 3.5, 0, 0, 7); g.fillStyle = "#b0101e"; g.fill(); } }
  if (swell > 0) for (let i = 0; i < 26; i++) { const a = R() * 7, d = 60 + R() * 200, x = X + Math.cos(a) * d * 1.4, y = top + ep + 60 + Math.abs(Math.sin(a)) * d; g.save(); g.globalAlpha = swell; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = "rgba(240,220,240,.8)"; g.fill(); for (const [dx, dy] of [[-3, -2], [3, 0], [0, 4]]) { g.beginPath(); g.arc(x + dx, y + dy, 2.6, 0, 7); g.fillStyle = "rgba(110,50,140,.85)"; g.fill(); } g.restore(); } // neutrófilos
  { const gr = g.createRadialGradient(X, top + ep, 20, X, top + ep, 380); gr.addColorStop(0, `rgba(230,40,50,${.3 * swell})`); gr.addColorStop(1, "rgba(230,40,50,0)"); g.fillStyle = gr; g.fillRect(X - 400, top - 20, 800, 760); }
  g.save(); g.filter = "blur(6px)"; g.beginPath(); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, top + 6 * Math.sin(x / 50) - 4); g.lineWidth = 10; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); g.restore(); }
// corte de piel: folículo con glándula sebácea
function pielCorte(g, S, u, { swell = 0, sebum = 0, bact = 0, t = 0, close = 0 } = {}) {
  const top = 760 - swell * 50, ep = 120 + swell * 60, X = 540; // epidermis más gruesa cuando se hincha
  { const sk = g.createLinearGradient(0, top, 0, 1700); sk.addColorStop(0, "#f2c8b0"); sk.addColorStop(.25, "#e8a890"); sk.addColorStop(1, "#b8685e"); g.fillStyle = sk; g.beginPath(); g.moveTo(0, top); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, top + 6 * Math.sin(x / 50)); g.lineTo(1080, 1720); g.lineTo(0, 1720); g.closePath(); g.fill(); }
  const R = rng(5); for (let i = 0; i < 380; i++) { const x = R() * 1080, y = top + ep + R() * (1720 - top - ep); g.beginPath(); g.ellipse(x, y, 3 + R() * 3, 1.5, R() * 3, 0, 7); g.fillStyle = "rgba(120,40,40,.25)"; g.fill(); }
  for (let i = 0; i < 160; i++) { const x = R() * 1080, y = top + 14 + R() * (ep - 20); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = "rgba(120,60,60,.35)"; g.fill(); }
  g.beginPath(); for (let x = 0; x <= 1080; x += 10) g.lineTo(x, top + ep + 16 * Math.sin(x / 40)); g.lineWidth = 3; g.strokeStyle = "rgba(150,60,60,.6)"; g.stroke();
  g.beginPath(); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, top + 6 * Math.sin(x / 50)); g.lineWidth = 8; g.strokeStyle = "rgba(255,230,210,.7)"; g.stroke();
  pielDetalle(g, top, ep, X, swell, t);
  // folículo
  const open = lerp(44, 8, close), wB = 70, yB = 1480, F = (side, k) => X + side * lerp(open, wB, Math.pow(k, .7));
  g.beginPath(); for (let k = 0; k <= 1; k += .05) g.lineTo(F(-1, k), lerp(top, yB, k)); for (let k = 1; k >= 0; k -= .05) g.lineTo(F(1, k), lerp(top, yB, k)); g.closePath(); g.fillStyle = "#8a3a3a"; g.fill(); stroke(g, 3, "rgba(60,20,20,.8)");
  // sebo dentro del folículo
  if (sebum > 0) { g.save(); g.beginPath(); for (let k = 0; k <= 1; k += .05) g.lineTo(F(-1, k) + 6, lerp(top, yB, k)); for (let k = 1; k >= 0; k -= .05) g.lineTo(F(1, k) - 6, lerp(top, yB, k)); g.closePath(); g.clip(); const lvl = lerp(yB, top + 20, sebum); const sg = g.createLinearGradient(0, lvl, 0, yB); sg.addColorStop(0, "#ffe27a"); sg.addColorStop(1, "#e8b440"); g.fillStyle = sg; g.fillRect(X - 120, lvl, 240, yB - lvl); g.restore(); }
  // pelo
  line(g, [[X, yB - 40], [X + 4, top - 10], [X + 30, top - 260]], 8, "#3b2420"); for (let k = 0; k < 14; k++) { const q = k / 14, px = lerp(X + 4, X + 28, q), py = lerp(top - 10, top - 250, q); line(g, [[px - 4, py], [px + 3, py - 6]], 1.4, "rgba(200,160,140,.5)"); } g.save(); g.filter = "blur(2px)"; line(g, [[X - 2, yB - 40], [X + 2, top - 10], [X + 26, top - 260]], 2, "rgba(255,230,210,.35)"); g.restore();
  // glándulas sebáceas a los lados
  for (const sd of [-1, 1]) { const gx = X + sd * 150, gy = 1260; g.save(); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 20; for (const [dx, dy, r] of [[0, 0, 70], [sd * 50, 50, 56], [sd * 20, -50, 52]]) { const gg = g.createRadialGradient(gx + dx - 15, gy + dy - 15, 5, gx + dx, gy + dy, r); gg.addColorStop(0, "#fff0b0"); gg.addColorStop(1, "#d8a840"); g.beginPath(); g.arc(gx + dx, gy + dy, r, 0, 7); g.fillStyle = gg; g.fill(); } g.restore();
    for (const [dx, dy, r] of [[0, 0, 70], [sd * 50, 50, 56], [sd * 20, -50, 52]]) { g.beginPath(); g.arc(gx + dx, gy + dy, r, 0, 7); stroke(g, 2, "rgba(120,80,20,.7)"); for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(gx + dx + Math.cos(k) * r * .5, gy + dy + Math.sin(k * 1.3) * r * .5, 6, 0, 7); g.fillStyle = "rgba(160,110,40,.35)"; g.fill(); } }
    line(g, [[gx - sd * 30, gy - 30], [X + sd * 30, 1220]], 18, "#e8b440"); }
  if (sebum > 0) impulses(g, [[X - 120, 1230], [X - 30, 1220], [X, 1100], [X, top + 30]], t, 4, .5, Math.min(1, sebum * 2), "rgba(255,220,90,.95)");
  if (bact > 0) for (let i = 0; i < 10; i++) { const k = .15 + (i * .07) % .6, y = lerp(top, yB, k), x = X + Math.sin(i * 2.3 + t * 2) * 22; g.save(); g.globalAlpha = bact; g.translate(x, y); g.rotate(i + t); g.beginPath(); g.roundRect(-14, -6, 28, 12, 6); g.fillStyle = "#b07ad8"; g.fill(); stroke(g, 1.5, "rgba(60,20,80,.8)"); g.restore(); }
  return { top, ep, X, yB }; }

// ================================================================ 3 versiones (VAR=1 cine cálido, 2 pop vibrante, 3 neón nocturno)
const VAR = +(process.env.VAR || 1);
const VL = { 1: { hair: "#3b2420", shirt: "#e86a9a", shirtS: "#c84e7e", rim: "rgba(255,200,160,.6)", acc: "" },
             2: { hair: "#4a2418", shirt: "#ffc83a", shirtS: "#e0a020", rim: "rgba(255,240,200,.65)", acc: "diadema" },
             3: { hair: "#1e1416", shirt: "#2fb5a8", shirtS: "#1f8a80", rim: "rgba(120,230,255,.75)", acc: "aretes" } }[VAR];
let TNOW = 0;
function bgToon(g, c0, c1, cx = 540, cy = 1000) { const t = TNOW;
  if (VAR === 3) { c0 = "#1a1d3a"; c1 = "#05060f"; }
  bgToon0(g, c0, c1, cx, cy);
  if (VAR === 1) { const lg = g.createRadialGradient(120, 380, 20, 120, 380, 1100); lg.addColorStop(0, "rgba(255,200,130,.22)"); lg.addColorStop(1, "rgba(255,200,130,0)"); g.fillStyle = lg; g.fillRect(-600, -600, 2280, 3120); }
  if (VAR === 2) { g.save(); g.globalCompositeOperation = "soft-light"; g.translate(cx, cy - 150); g.rotate(t * .12); for (let k = 0; k < 18; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2200, k * Math.PI / 9, k * Math.PI / 9 + Math.PI / 18); g.closePath(); g.fillStyle = "rgba(255,255,255,.28)"; g.fill(); } g.restore();
    g.save(); g.globalAlpha = .07; g.fillStyle = "#fff"; for (let y = 440; y < 1920; y += 26) for (let x = (y / 26 % 2) * 13; x < 1080; x += 26) { const r = 2.6 * (1 - Math.abs(y - cy) / 1500); if (r > .3) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } g.restore(); }
  if (VAR === 3) { g.save(); g.globalCompositeOperation = "screen"; const hz = 1480;
    for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(540 + k * 40, hz); g.lineTo(540 + k * 260, 2000); g.lineWidth = 2; g.strokeStyle = "rgba(80,220,255,.22)"; g.stroke(); }
    for (let j = 0; j < 9; j++) { const y = hz + Math.pow(((j + (t * .6) % 1) / 9), 1.8) * 520; g.beginPath(); g.moveTo(-600, y); g.lineTo(1700, y); g.lineWidth = 2; g.strokeStyle = `rgba(255,70,200,${.08 + .22 * (j / 9)})`; g.stroke(); }
    halo(g, 900, 520, 700, "rgba(255,60,200,.16)"); halo(g, 120, 1200, 700, "rgba(60,200,255,.14)"); g.restore(); } }
function postVar(c, S) { // gradación de color y resplandor de cada versión
  const b = S.bloom.getContext("2d"); b.save(); b.clearRect(0, 0, 270, 480); b.filter = "blur(5px) brightness(.85) contrast(2.2)"; b.drawImage(c.canvas, 0, 0, 270, 480); b.restore();
  if (VAR === 1) { c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .22; c.drawImage(S.bloom, 0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = "soft-light"; c.fillStyle = "rgba(255,165,80,.28)"; c.fillRect(0, 0, W, H); c.restore(); }
  if (VAR === 2) { const p = S.post.getContext("2d"); p.save(); p.filter = "saturate(1.35) contrast(1.07)"; p.drawImage(c.canvas, 0, 0); p.restore(); c.drawImage(S.post, 0, 0); c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .12; c.drawImage(S.bloom, 0, 0, W, H); c.restore(); }
  if (VAR === 3) { const p = S.post.getContext("2d"); p.save(); p.filter = "saturate(1.2) contrast(1.12)"; p.drawImage(c.canvas, 0, 0); p.restore(); c.drawImage(S.post, 0, 0);
    c.save(); c.globalCompositeOperation = "soft-light"; const tg = c.createLinearGradient(0, H, 0, 0); tg.addColorStop(0, "rgba(0,150,180,.45)"); tg.addColorStop(1, "rgba(255,120,60,.25)"); c.fillStyle = tg; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = "screen"; c.globalAlpha = .32; c.drawImage(S.bloom, 0, 0, W, H); c.restore(); } }
function accesorio(g, o) { // dibujado en coordenadas locales de "ella"
  if (VL.acc === "diadema") { g.save(); g.beginPath(); g.ellipse(0, -30, 250, 262, 0, -2.75, -.39); g.lineWidth = 30; g.strokeStyle = "#2a1a18"; g.lineCap = "round"; g.stroke(); g.lineWidth = 22; g.strokeStyle = "#ff4f7a"; g.stroke(); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.45)"; g.beginPath(); g.ellipse(-4, -36, 246, 258, 0, -2.6, -1.2); g.stroke();
    for (let k = 0; k < 7; k++) { const a = -2.6 + k * .3; g.beginPath(); g.arc(Math.cos(a) * 250, -30 + Math.sin(a) * 262, 5, 0, 7); g.fillStyle = "#fff4c0"; g.fill(); } g.restore(); }
  if (VL.acc === "aretes") for (const sd of [-1, 1]) { const x = sd * 214, y = 82 + 4 * Math.sin((o.t || 0) * 4 + sd); g.save(); g.beginPath(); g.arc(x, y + 22, 22, 0, 7); g.lineWidth = 9; g.strokeStyle = "#2a1a18"; g.stroke(); g.lineWidth = 5; const gg = g.createLinearGradient(x - 22, y, x + 22, y + 44); gg.addColorStop(0, "#fff3b0"); gg.addColorStop(1, "#c8901e"); g.strokeStyle = gg; g.stroke(); g.restore(); } }
// transiciones por versión
const TRANS_V = { 1: [null, "whip", "zoom", "whip", "zoom", "leak", "whip", "zoom", "leak", "whip"],
                  2: [null, "iris", "wipe", "whip", "iris", "wipe", "iris", "wipe", "whip", "iris"],
                  3: [null, "glitch", "streak", "glitch", "zoom", "streak", "glitch", "streak", "zoom", "glitch"] }[VAR];
function transExtra(ctx, TT, p, S, u) { // transiciones nuevas (v2 y v3); devuelve false si no la maneja
  if (TT === "iris") { ctx.drawImage(S.off, 0, 0); const r = eIO(p) * 1300; ctx.save(); ctx.beginPath(); ctx.arc(540, 1100, Math.max(1, r), 0, 7); ctx.clip(); ctx.drawImage(S.off2, 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(540, 1100, Math.max(1, r), 0, 7); ctx.lineWidth = 26; ctx.strokeStyle = "#ffc83a"; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = "#ff4f7a"; ctx.stroke(); ctx.restore(); return true; }
  if (TT === "wipe") { const x = lerp(-700, 1800, eIO(p)); ctx.drawImage(S.off, 0, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(-800, 0); ctx.lineTo(x, 0); ctx.lineTo(x - 600, H); ctx.lineTo(-800, H); ctx.closePath(); ctx.clip(); ctx.drawImage(S.off2, 0, 0); ctx.restore();
    for (const [dx, col] of [[0, "#ffc83a"], [40, "#ff4f7a"], [80, "#5dd6ff"]]) { ctx.beginPath(); ctx.moveTo(x + dx, 0); ctx.lineTo(x + dx + 30, 0); ctx.lineTo(x + dx - 570, H); ctx.lineTo(x + dx - 600, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } return true; }
  if (TT === "glitch") { const R = rng(Math.floor(u * 60) + 1), src = p < .5 ? S.off : S.off2, k = Math.sin(p * Math.PI); ctx.drawImage(src, 0, 0);
    for (let i = 0; i < 14; i++) { const y = R() * H, h = 20 + R() * 120, dx = (R() - .5) * 260 * k; ctx.drawImage(R() < .5 ? S.off : S.off2, 0, y, W, h, dx, y, W, h); }
    ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = .45 * k; ctx.filter = "sepia(1) saturate(6) hue-rotate(150deg)"; ctx.drawImage(src, 14 * k, 0); ctx.filter = "sepia(1) saturate(6) hue-rotate(270deg)"; ctx.drawImage(src, -14 * k, 0); ctx.restore(); return true; }
  if (TT === "streak") { ctx.drawImage(S.off, 0, 0); ctx.save(); ctx.globalAlpha = eIO(p); ctx.drawImage(S.off2, 0, 0); ctx.restore(); const k = Math.sin(p * Math.PI);
    ctx.save(); ctx.globalCompositeOperation = "screen"; const y = 1100; const lg = ctx.createLinearGradient(0, y - 300 * k, 0, y + 300 * k); lg.addColorStop(0, "rgba(80,220,255,0)"); lg.addColorStop(.5, `rgba(200,250,255,${.95 * k})`); lg.addColorStop(1, "rgba(255,70,200,0)"); ctx.fillStyle = lg; ctx.fillRect(0, y - 300, W, 600);
    ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, y - 3, W, 6); ctx.restore(); return true; }
  return false; }

// ================================================================ realismo: piel, luz, sombras y ambientes
const INK = "#2a1a18";
let _PORO = null;
function texPoros() { if (_PORO) return _PORO; const c = C.createCanvas(220, 220), g = c.getContext("2d"), R = rng(41);
  for (let i = 0; i < 520; i++) { const x = R() * 220, y = R() * 220, r = .6 + R() * 1.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = `rgba(120,50,40,${.10 + R() * .22})`; g.fill(); g.beginPath(); g.arc(x - r * .5, y - r * .5, r * .5, 0, 7); g.fillStyle = "rgba(255,240,230,.18)"; g.fill(); }
  for (let i = 0; i < 60; i++) { const x = R() * 220, y = R() * 220; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y + R() * 6, x + 18 + R() * 10, y + R() * 4); g.lineWidth = .8; g.strokeStyle = "rgba(140,70,60,.12)"; g.stroke(); }
  return (_PORO = c); }
let _TELA = null;
function texTela() { if (_TELA) return _TELA; const c = C.createCanvas(64, 64), g = c.getContext("2d");
  for (let y = 0; y < 64; y += 4) { g.fillStyle = "rgba(255,255,255,.05)"; g.fillRect(0, y, 64, 1.5); } for (let x = 0; x < 64; x += 4) { g.fillStyle = "rgba(0,0,0,.06)"; g.fillRect(x, 0, 1.5, 64); } return (_TELA = c); }
function pat(g, c, a, op = "source-over") { g.save(); g.globalAlpha = a; g.globalCompositeOperation = op; g.fillStyle = g.createPattern(c, "repeat"); g.fillRect(-1400, -1400, 2800, 2800); g.restore(); }
const blurPx = (g, px) => { const m = g.getTransform(); return `blur(${(px * (Math.hypot(m.a, m.b) || 1)).toFixed(1)}px)`; };
function sombraSuelo(g, x, y, w, a = .45) { g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, w); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.6, `rgba(0,0,0,${a * .45})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.translate(x, y); g.scale(1, .22); g.translate(-x, -y); g.beginPath(); g.arc(x, y, w, 0, 7); g.fill(); g.restore(); }
function luz(g, x, y, r, col, a = 1) { g.save(); g.globalCompositeOperation = "screen"; halo(g, x, y, r, col, a); g.restore(); }
function rayos(g, t, x, y, col = "255,230,190", a = .12, n = 6, ang = 1.15, spread = .5) { g.save(); g.globalCompositeOperation = "screen"; g.filter = "blur(14px)";
  for (let k = 0; k < n; k++) { const a0 = ang + (k / (n - 1) - .5) * spread + .03 * Math.sin(t * .7 + k), w = .025 + .02 * ((k * 7) % 3), len = 2200;
    const gr = g.createLinearGradient(x, y, x + Math.cos(a0) * len, y + Math.sin(a0) * len); gr.addColorStop(0, `rgba(${col},${a * (0.7 + .3 * Math.sin(t * 1.3 + k * 2))})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a0 - w) * len, y + Math.sin(a0 - w) * len); g.lineTo(x + Math.cos(a0 + w) * len, y + Math.sin(a0 + w) * len); g.closePath(); g.fillStyle = gr; g.fill(); } g.restore(); }
function polvo(g, t, n = 40, seed = 9, col = "255,236,210") { const R = rng(seed); g.save(); g.globalCompositeOperation = "screen";
  for (let i = 0; i < n; i++) { const x = (R() * 1080 + t * (6 + R() * 14)) % 1080, y = 450 + ((R() * 1400 - t * (4 + R() * 10)) % 1400 + 1400) % 1400, r = .8 + R() * 2.4, a = .25 + .35 * Math.sin(t * 2 + i);
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = `rgba(${col},${Math.max(0, a)})`; g.fill(); } g.restore(); }
function bruma(g, y0, y1, col = "200,190,230", a = .18) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.5, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = gr; g.fillRect(-600, y0, 2280, y1 - y0); g.restore(); }
// brillo de material (gelatina/plástico): luz arriba-izquierda, reflejo de borde y cáustica abajo-derecha
function brillo(g, B, r, { spec = .55, rim = "rgba(255,255,255,.35)", caus = "rgba(255,255,255,.25)", sh = .35 } = {}) {
  g.save(); B(); g.clip();
  g.save(); g.filter = blurPx(g, r * .06); g.translate(r * .1, r * .12); B(); g.lineWidth = r * .22; g.strokeStyle = `rgba(20,8,20,${sh})`; g.stroke(); g.restore();
  g.save(); g.filter = blurPx(g, r * .03); B(); g.lineWidth = r * .07; g.strokeStyle = rim; g.stroke(); g.restore();
  { const gr = g.createRadialGradient(r * .35, r * .45, 0, r * .35, r * .45, r * .55); gr.addColorStop(0, caus); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(-r * 2, -r * 2, r * 4, r * 4); }
  g.save(); g.filter = blurPx(g, r * .05); g.beginPath(); g.ellipse(-r * .38, -r * .5, r * .34, r * .14, -.5, 0, 7); g.fillStyle = `rgba(255,255,255,${spec * .7})`; g.fill(); g.restore();
  g.beginPath(); g.ellipse(-r * .46, -r * .56, r * .12, r * .05, -.5, 0, 7); g.fillStyle = `rgba(255,255,255,${spec})`; g.fill();
  g.beginPath(); g.arc(-r * .2, -r * .62, r * .03, 0, 7); g.fillStyle = `rgba(255,255,255,${spec})`; g.fill(); g.restore(); }
// ---------------------------------------------------------------- "ella" con piel, pelo y ropa más realistas
function ellaReal(g, x, y, s, o = {}) {
  const HR = o.hair || "#3b2420", rim = o.rim || "rgba(255,200,170,.55)";
  g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.filter = blurPx(g, 40); g.beginPath(); g.ellipse(40, 520, 330, 120, 0, 0, 7); g.fillStyle = "rgba(0,0,0,.35)"; g.fill(); g.restore(); g.restore(); // sombra del cuerpo
  ella(g, x, y, s, o);
  g.save(); g.translate(x, y); g.scale(s, s);
  const face = () => { g.beginPath(); g.ellipse(0, 10, 210, 246, 0, 0, 7); };
  const hairP = () => { g.beginPath(); g.moveTo(-250, -60); g.bezierCurveTo(-300, -380, 300, -380, 250, -60); g.bezierCurveTo(290, 150, 300, 330, 250, 470); g.lineTo(-250, 470); g.bezierCurveTo(-300, 330, -290, 150, -250, -60); g.closePath(); };
  const torso = () => { g.beginPath(); g.moveTo(-280, 760); g.lineTo(-282, 440); g.quadraticCurveTo(-270, 330, -140, 312); g.lineTo(140, 312); g.quadraticCurveTo(270, 330, 282, 440); g.lineTo(280, 760); g.closePath(); };
  // cuello: sombra de la barbilla
  g.save(); g.beginPath(); g.roundRect(-56, 200, 112, 120, 30); g.clip(); g.beginPath(); g.rect(-400, 0, 800, 600); g.moveTo(210, 10); g.ellipse(0, 10, 210, 246, 0, 0, 7); g.clip("evenodd"); { const gr = g.createLinearGradient(0, 220, 0, 300); gr.addColorStop(0, "rgba(90,30,20,.55)"); gr.addColorStop(1, "rgba(90,30,20,0)"); g.fillStyle = gr; g.fillRect(-60, 200, 120, 120); } g.restore();
  // playera: tela, pliegues y sombra de la cabeza
  g.save(); torso(); g.clip(); pat(g, texTela(), 1);
  g.save(); g.filter = blurPx(g, 30); g.beginPath(); g.ellipse(30, 330, 230, 60, 0, 0, 7); g.fillStyle = "rgba(40,10,20,.4)"; g.fill();
  for (const [a, b, c2, d] of [[-220, 520, -150, 760], [-120, 470, -60, 760], [150, 480, 210, 760], [40, 560, 70, 760]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c2) / 2 + 30, (b + d) / 2, c2, d); g.lineWidth = 22; g.strokeStyle = "rgba(40,10,25,.22)"; g.stroke(); g.beginPath(); g.moveTo(a - 16, b); g.quadraticCurveTo((a + c2) / 2 + 14, (b + d) / 2, c2 - 16, d); g.lineWidth = 10; g.strokeStyle = "rgba(255,235,240,.12)"; g.stroke(); }
  g.restore(); g.setLineDash([6, 8]); g.beginPath(); g.moveTo(-96, 328); g.quadraticCurveTo(0, 418, 96, 328); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); g.setLineDash([]);
  g.save(); g.filter = blurPx(g, 14); torso(); g.lineWidth = 34; const rg = g.createLinearGradient(120, 0, 290, 0); rg.addColorStop(0, "rgba(255,210,220,0)"); rg.addColorStop(1, rim); g.strokeStyle = rg; g.stroke(); g.restore(); g.restore();
  // pelo: brillo anisotrópico y mechones sueltos
  g.save(); hairP(); g.moveTo(210, 10); g.ellipse(0, 10, 210, 246, 0, 0, 7); g.clip("evenodd"); g.beginPath(); g.rect(-400, -500, 800, 812); g.clip(); g.save(); g.filter = blurPx(g, 10); for (const [r, a] of [[270, .16], [235, .1]]) { g.beginPath(); g.ellipse(0, -30, r, r * 1.08, 0, -2.55, -.6); g.lineWidth = 26; g.strokeStyle = `rgba(255,228,205,${a})`; g.stroke(); } g.restore();
  { const Rh = rng(11); for (let i = 0; i < 90; i++) { const x0 = -260 + Rh() * 520, y0 = -290 + Rh() * 120; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 * 1.1, y0 + 200, x0 * 1.05 + (Rh() - .5) * 30, y0 + 460 + Rh() * 200); g.lineWidth = .8 + Rh() * 1.2; g.strokeStyle = Rh() < .6 ? "rgba(255,215,190,.16)" : "rgba(0,0,0,.3)"; g.stroke(); } }
  g.save(); g.filter = blurPx(g, 12); hairP(); g.lineWidth = 30; const hr = g.createLinearGradient(150, 0, 300, 0); hr.addColorStop(0, "rgba(255,200,170,0)"); hr.addColorStop(1, rim); g.strokeStyle = hr; g.stroke(); g.restore(); g.restore();
  { const Rh = rng(13); for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, y0 = -300 + Rh() * 300; g.beginPath(); g.moveTo(sd * (200 + Rh() * 40), y0); g.quadraticCurveTo(sd * (290 + Rh() * 30), y0 + 60, sd * (300 + Rh() * 30), y0 + 160); g.lineWidth = 1; g.strokeStyle = "rgba(60,36,30,.3)"; g.stroke(); } }
  // piel: poros, pecas, nariz, ojeras, luz de borde
  g.save(); face(); g.clip(); pat(g, texPoros(), .3, "multiply");
  { const Rf = rng(17); for (let i = 0; i < 46; i++) { const sd = Rf() < .5 ? -1 : 1, px = sd * (30 + Rf() * 120), py = 30 + Rf() * 70 - Math.abs(px) * .15; g.beginPath(); g.arc(px, py, 1.6 + Rf() * 2.2, 0, 7); g.fillStyle = `rgba(150,80,50,${.18 + Rf() * .2})`; g.fill(); } }
  g.save(); g.filter = blurPx(g, 10); g.beginPath(); g.ellipse(18, 62, 14, 34, .1, 0, 7); g.fillStyle = "rgba(120,50,35,.22)"; g.fill(); g.beginPath(); g.ellipse(-8, 30, 7, 28, 0, 0, 7); g.fillStyle = "rgba(255,245,235,.35)"; g.fill();
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 90, 66, 56, 16, 0, 0, 7); g.fillStyle = "rgba(110,50,60,.12)"; g.fill(); }
  g.beginPath(); g.ellipse(-70, -150, 80, 30, -.2, 0, 7); g.fillStyle = "rgba(255,250,240,.16)"; g.fill(); g.beginPath(); g.ellipse(0, 200, 60, 20, 0, 0, 7); g.fillStyle = "rgba(255,245,235,.14)"; g.fill(); g.restore();
  g.beginPath(); g.ellipse(-3, 80, 4, 2.5, 0, 0, 7); g.ellipse(18, 82, 4, 2.5, 0, 0, 7); g.fillStyle = "rgba(90,30,25,.35)"; g.fill();
  g.save(); g.filter = blurPx(g, 16); face(); g.lineWidth = 46; const fr = g.createLinearGradient(90, 0, 215, 0); fr.addColorStop(0, "rgba(255,190,160,0)"); fr.addColorStop(1, rim); g.strokeStyle = fr; g.stroke();
  face(); g.lineWidth = 40; const fs2 = g.createLinearGradient(-215, 0, -100, 0); fs2.addColorStop(0, "rgba(120,40,40,.35)"); fs2.addColorStop(1, "rgba(120,40,40,0)"); g.strokeStyle = fs2; g.stroke(); g.restore();
  g.restore(); accesorio(g, o); g.restore(); }
// ---------------------------------------------------------------- piezas realistas
function granoEn(g, x, y, s, a = 1) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(s * a, s * a); // grano sobre la piel (pápula + pústula)
  { const R = rng(3); for (let k = 0; k < 5; k++) { const ox = (R() - .5) * 30, oy = (R() - .5) * 24, rr = 50 + R() * 30, gr = g.createRadialGradient(ox, oy, 2, ox, oy, rr); gr.addColorStop(0, "rgba(215,55,55,.28)"); gr.addColorStop(1, "rgba(215,55,55,0)"); g.fillStyle = gr; g.fillRect(-90, -90, 180, 180); }
    for (let k = 0; k < 6; k++) { const an = R() * 7; g.beginPath(); g.moveTo(Math.cos(an) * 30, Math.sin(an) * 26); g.quadraticCurveTo(Math.cos(an + .3) * 46, Math.sin(an + .3) * 42, Math.cos(an + .1) * 62, Math.sin(an + .1) * 56); g.lineWidth = 1; g.strokeStyle = "rgba(190,40,50,.35)"; g.stroke(); } }
  g.save(); g.filter = blurPx(g, 5); g.beginPath(); g.ellipse(6, 10, 38, 30, 0, 0, 7); g.fillStyle = "rgba(70,10,10,.4)"; g.fill(); g.restore();
  { const dg = g.createRadialGradient(-12, -12, 2, 0, 0, 40); dg.addColorStop(0, "#f7a08e"); dg.addColorStop(.55, "#e0604f"); dg.addColorStop(1, "#a8302c"); g.beginPath(); g.ellipse(0, 0, 36, 30, 0, 0, 7); g.fillStyle = dg; g.fill(); g.lineWidth = 1.6; g.strokeStyle = "rgba(42,26,24,.5)"; g.stroke(); }
  { const hg = g.createRadialGradient(-4, -9, 1, 0, -4, 17); hg.addColorStop(0, "#fffdf0"); hg.addColorStop(.55, "#f6e3a4"); hg.addColorStop(.85, "#e8c070"); hg.addColorStop(1, "rgba(232,150,90,.6)"); g.beginPath(); g.ellipse(0, -4, 16, 14, 0, 0, 7); g.fillStyle = hg; g.fill(); }
  g.save(); g.filter = blurPx(g, 2); g.beginPath(); g.ellipse(-8, -12, 9, 5, -.5, 0, 7); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); g.restore(); g.beginPath(); g.arc(-7, -12, 2.6, 0, 7); g.fillStyle = "#fff"; g.fill();
  g.beginPath(); g.ellipse(14, 12, 14, 6, .5, 0, 7); g.fillStyle = "rgba(255,200,190,.25)"; g.fill(); g.restore(); }
function granoToon(g, x, y, s, t, { mood = "grin", look = [0, 0], legs = 0, hat = 0, wave = 0 } = {}) {
  sombraSuelo(g, x + 20 * s, y + (legs ? 290 : 200) * s, 260 * s, .5);
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.05 * Math.sin(t * 3));
  if (legs) for (const sd of [-1, 1]) { const ph = Math.sin(t * 10 + (sd > 0 ? Math.PI : 0)) * legs; thick(g, [[sd * 60, 150], [sd * 60 + ph * 40, 260]], 30, "#e06a5e"); ink(g, () => { g.beginPath(); g.ellipse(sd * 60 + ph * 40 + 20, 270, 46, 22, 0, 0, 7); }, "#2a2236", 4); g.beginPath(); g.ellipse(sd * 60 + ph * 40 + 6, 260, 16, 6, 0, 0, 7); g.fillStyle = "rgba(255,255,255,.35)"; g.fill(); }
  const B = () => { g.beginPath(); g.moveTo(-210, 170); g.bezierCurveTo(-220, -40, -120, -170, 0, -170); g.bezierCurveTo(120, -170, 220, -40, 210, 170); g.closePath(); };
  halo(g, 0, 40, 320, "rgba(255,70,70,.28)");
  { const bg = g.createRadialGradient(-70, -60, 20, 0, 20, 260); bg.addColorStop(0, "#ff9a86"); bg.addColorStop(.55, "#e2604f"); bg.addColorStop(1, "#9a2a2a"); B(); g.fillStyle = bg; g.fill(); }
  g.save(); B(); g.clip(); pat(g, texPoros(), .9, "multiply");
  { const R = rng(23); for (let k = 0; k < 9; k++) { let px = -170 + R() * 340, py = 40 + R() * 120; g.beginPath(); g.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (R() - .5) * 60; py -= 20 + R() * 20; g.lineTo(px, py); } g.lineWidth = 1.6; g.strokeStyle = "rgba(150,20,40,.35)"; g.stroke(); } }
  g.save(); g.filter = blurPx(g, 16); B(); g.lineWidth = 50; g.strokeStyle = "rgba(255,120,100,.35)"; g.stroke(); g.translate(30, 34); B(); g.lineWidth = 70; g.strokeStyle = "rgba(60,0,10,.35)"; g.stroke(); g.restore(); g.restore();
  B(); g.lineWidth = 3.6; g.strokeStyle = INK; g.stroke();
  // cabeza de pus translúcida
  { const P = () => { g.beginPath(); g.ellipse(0, -118, 86, 60, 0, 0, 7); }; g.save(); g.filter = blurPx(g, 10); P(); g.fillStyle = "rgba(255,220,150,.6)"; g.fill(); g.restore();
    const hg = g.createRadialGradient(-20, -140, 4, 0, -112, 92); hg.addColorStop(0, "#fffdf2"); hg.addColorStop(.5, "#f8e6a8"); hg.addColorStop(.85, "#e9c46e"); hg.addColorStop(1, "#d79a5a"); P(); g.fillStyle = hg; g.fill(); P(); g.lineWidth = 2.4; g.strokeStyle = "rgba(42,26,24,.6)"; g.stroke();
    g.save(); g.filter = blurPx(g, 4); g.beginPath(); g.ellipse(-30, -142, 30, 14, -.3, 0, 7); g.fillStyle = "rgba(255,255,255,.75)"; g.fill(); g.restore(); g.beginPath(); g.ellipse(-36, -146, 10, 5, -.3, 0, 7); g.fillStyle = "#fff"; g.fill(); g.beginPath(); g.arc(40, -96, 5, 0, 7); g.fillStyle = "rgba(255,255,255,.6)"; g.fill(); }
  for (const ex of [-60, 60]) { ink(g, () => { g.beginPath(); g.ellipse(ex, 10, 34, 40, 0, 0, 7); }, "#fff", 4); const ix = ex + look[0] * 12, iy = 14 + look[1] * 12, ig = g.createRadialGradient(ix, iy, 4, ix, iy, 21); ig.addColorStop(0, "#5a2a18"); ig.addColorStop(1, "#120c0c"); g.beginPath(); g.arc(ix, iy, 21, 0, 7); g.fillStyle = ig; g.fill(); g.beginPath(); g.arc(ix, iy, 11, 0, 7); g.fillStyle = "#050303"; g.fill(); g.beginPath(); g.arc(ix - 7, iy - 8, 6, 0, 7); g.fillStyle = "#fff"; g.fill(); g.beginPath(); g.arc(ix + 7, iy + 6, 2.5, 0, 7); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 60, -42); g.rotate(sd * (mood === "grin" ? -.3 : .1)); g.beginPath(); g.roundRect(-30, -7, 60, 14, 7); g.fillStyle = INK2; g.fill(); g.restore(); }
  if (mood === "grin") { ink(g, () => { g.beginPath(); g.moveTo(-60, 80); g.quadraticCurveTo(0, 150, 60, 80); g.closePath(); }, "#5a1520", 4); g.beginPath(); g.rect(-40, 80, 80, 14); g.fillStyle = "#fff"; g.fill(); g.beginPath(); g.ellipse(0, 118, 22, 9, 0, 0, 7); g.fillStyle = "#c84a5a"; g.fill(); }
  else if (mood === "smug") { g.beginPath(); g.moveTo(-40, 96); g.quadraticCurveTo(10, 110, 50, 82); g.lineWidth = 7; g.strokeStyle = INK2; g.lineCap = "round"; g.stroke(); }
  else { g.beginPath(); g.arc(0, 100, 16, 0, Math.PI); g.lineWidth = 6; g.strokeStyle = INK2; g.stroke(); }
  if (hat) { g.save(); g.translate(30, -170); g.rotate(.25); ink(g, () => { g.beginPath(); g.moveTo(-50, 0); g.lineTo(0, -130); g.lineTo(50, 0); g.closePath(); }, "#7b3fc4", 4); g.restore(); }
  if (wave) { g.save(); g.translate(200, 20); g.rotate(-.6 + .4 * Math.sin(t * 9)); thick(g, [[0, 0], [70, -90]], 28, "#e8705f"); g.restore(); }
  g.restore(); }
function gotaGrasa(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); const P = () => { g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(30, -6, 34, 34, 0, 36); g.bezierCurveTo(-34, 34, -30, -6, 0, -40); g.closePath(); };
  g.save(); g.filter = blurPx(g, 4); g.translate(6, 8); P(); g.fillStyle = "rgba(60,30,0,.35)"; g.fill(); g.restore();
  const gr = g.createRadialGradient(-6, -4, 2, 0, 10, 40); gr.addColorStop(0, "#fff1b0"); gr.addColorStop(.5, "#ffcf4a"); gr.addColorStop(1, "#c88a18"); P(); g.fillStyle = gr; g.fill(); P(); g.lineWidth = 2; g.strokeStyle = "rgba(42,26,24,.7)"; g.stroke();
  g.beginPath(); g.ellipse(4, 24, 14, 6, 0, 0, 7); g.fillStyle = "rgba(255,250,210,.6)"; g.fill(); g.beginPath(); g.ellipse(-9, -2, 5, 10, -.2, 0, 7); g.fillStyle = "rgba(255,255,255,.9)"; g.fill(); g.restore(); }
function bacteriaToon(g, x, y, s, t, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.2 * Math.sin(t * 6 + k));
  const col = [["#c49af0", "#7a40b8"], ["#a6dc8e", "#4f9a3a"], ["#8ee0e6", "#2f9aa6"]][k % 3], B = () => { g.beginPath(); g.roundRect(-110, -60, 220, 120, 60); };
  g.beginPath(); for (let i = 0; i <= 40; i++) { const px = -110 - i * 6, py = Math.sin(i * .4 - t * 14 + k) * 14 * (i / 40); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.lineWidth = 3; g.strokeStyle = "rgba(42,26,24,.8)"; g.stroke(); // flagelo
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 108, Math.sin(a) * 58); g.lineTo(Math.cos(a) * 128, Math.sin(a) * 74 + 3 * Math.sin(t * 10 + i)); g.lineWidth = 1.2; g.strokeStyle = "rgba(42,26,24,.55)"; g.stroke(); } // pili
  { const gr = g.createRadialGradient(-40, -30, 6, 0, 0, 130); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); B(); g.fillStyle = gr; g.fill(); }
  g.save(); B(); g.clip(); { const R = rng(31 + k); for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(-95 + R() * 190, -48 + R() * 96, 1.5 + R() * 2.5, 0, 7); g.fillStyle = `rgba(40,10,50,${.12 + R() * .15})`; g.fill(); } g.beginPath(); g.moveTo(-50, 30); for (let i = 0; i < 8; i++) g.quadraticCurveTo(-40 + i * 14, 20 + (i % 2 ? 16 : -16), -30 + i * 14, 34); g.lineWidth = 2; g.strokeStyle = "rgba(40,10,50,.25)"; g.stroke(); } g.restore();
  brillo(g, B, 110, { spec: .6, sh: .4 }); B(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.roundRect(-102, -52, 204, 104, 52); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,255,255,.3)"; g.stroke();
  for (const ex of [-34, 34]) { ink(g, () => { g.beginPath(); g.arc(ex, -12, 20, 0, 7); }, "#fff", 3); g.beginPath(); g.arc(ex, -8, 9, 0, 7); g.fillStyle = "#120c0c"; g.fill(); g.beginPath(); g.arc(ex - 3, -12, 3, 0, 7); g.fillStyle = "#fff"; g.fill(); }
  ink(g, () => { g.beginPath(); g.moveTo(-40, 50); g.lineTo(40, 50); g.lineTo(0, 110); g.closePath(); }, "#ffffff", 3);
  const chew = Math.abs(Math.sin(t * 12 + k)); ink(g, () => { g.beginPath(); g.ellipse(0, 24, 22, 6 + 10 * chew, 0, 0, 7); }, "#5a1520", 3);
  g.save(); g.translate(110, 0); g.rotate(-.8 + .3 * Math.sin(t * 8 + k)); line(g, [[0, 0], [0, -110]], 9, "#8a919c"); line(g, [[-2, 0], [-2, -110]], 3, "#f4f7fb"); for (const dx of [-12, 0, 12]) line(g, [[dx, -110], [dx, -140]], 5, "#cfd6e0"); g.restore();
  g.restore(); }
function chocoBrillo(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const B = () => { g.beginPath(); g.moveTo(-90, -160); g.lineTo(40, -160); g.arc(70, -150, 32, Math.PI * 1.05, Math.PI * .5, true); g.arc(92, -108, 22, Math.PI * 1.3, Math.PI * .5, true); g.lineTo(90, 40); g.lineTo(-90, 40); g.closePath(); };
  g.save(); B(); g.clip(); g.save(); g.filter = blurPx(g, 6); g.beginPath(); g.moveTo(-90, -40); g.lineTo(-40, -160); g.lineTo(-10, -160); g.lineTo(-70, 40); g.lineTo(-90, 40); g.closePath(); g.fillStyle = "rgba(255,230,200,.2)"; g.fill(); g.restore();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { g.beginPath(); g.moveTo(-74 + c * 84, -82 + r * 74); g.lineTo(-8 + c * 84, -82 + r * 74); g.lineWidth = 3; g.strokeStyle = "rgba(20,5,0,.45)"; g.stroke(); }
  { const R = rng(5); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(70 + R() * 30, -150 + R() * 70, 2 + R() * 3, 0, 7); g.fillStyle = "rgba(40,15,5,.5)"; g.fill(); } } g.restore();
  g.save(); B(); g.clip(); g.beginPath(); g.rect(-100, 40, 200, 140); g.restore();
  g.save(); g.beginPath(); g.rect(-96, 40, 192, 130); g.clip(); { const R = rng(8); for (let i = 0; i < 26; i++) { const px = -96 + R() * 192, py = 50 + R() * 110; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 20 * (R() - .5), py + 26 * (R() - .5)); g.lineWidth = 2; g.strokeStyle = R() < .5 ? "rgba(255,255,255,.45)" : "rgba(0,0,0,.18)"; g.stroke(); } } g.restore();
  g.restore(); }
function discoBola(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line(g, [[0, -400], [0, -110]], 5, "#9aa2ae"); halo(g, 0, 0, 300, "rgba(255,255,255,.22)");
  g.beginPath(); g.arc(0, 0, 110, 0, 7); g.save(); g.clip(); g.fillStyle = "#3a4050"; g.fillRect(-120, -120, 240, 240);
  for (let r = -6; r < 6; r++) for (let c = -7; c < 7; c++) { const cy = r * 20 + 10, w = Math.sqrt(Math.max(0, 1 - (cy / 110) ** 2)), cx = (c * 20 + 10 + (t * 30) % 20) * w; if (Math.abs(cx) > 110 * w) continue;
    const l = Math.max(0, Math.sin(t * 6 + r * 1.7 + c * 2.3)) ** 3, sh = .35 + .65 * (1 - Math.hypot(cx + 40, cy + 40) / 220); const v = Math.round(90 + 165 * Math.min(1, sh * .7 + l * .6));
    g.fillStyle = `rgb(${v},${v + 4},${Math.min(255, v + 18)})`; g.fillRect(cx - 9 * w, cy - 9, 18 * w, 18); }
  const sg = g.createRadialGradient(-40, -40, 10, 0, 0, 115); sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(1, "rgba(0,0,20,.55)"); g.fillStyle = sg; g.fillRect(-120, -120, 240, 240); g.restore();
  g.beginPath(); g.arc(0, 0, 110, 0, 7); g.lineWidth = 3; g.strokeStyle = INK2; g.stroke();
  for (let k = 0; k < 4; k++) { const ph = (t * 1.6 + k * .27) % 1, a = k * 1.9, px = Math.cos(a) * 70, py = Math.sin(a) * 60, f = Math.sin(ph * Math.PI) ** 4; if (f < .05) continue; g.save(); g.globalCompositeOperation = "lighter"; g.translate(px, py); g.rotate(.3); for (const [w, h] of [[40, 3], [3, 40]]) { g.beginPath(); g.ellipse(0, 0, w * f, h, 0, 0, 7); g.fillStyle = `rgba(255,255,255,${.9 * f})`; g.fill(); } g.restore(); }
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; g.filter = "blur(10px)"; for (let k = 0; k < 7; k++) { const a = t * 1.2 + k * .9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 1400, y + 1200 + Math.sin(a) * 300); g.lineTo(x + Math.cos(a + .06) * 1400, y + 1200 + Math.sin(a + .06) * 300); g.closePath(); g.fillStyle = ["rgba(255,90,170,.16)", "rgba(90,200,255,.16)", "rgba(255,220,90,.16)"][k % 3]; g.fill(); } g.restore();
  { const R = rng(12); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 46; i++) { const a = R() * 7 + t * (.3 + R() * .3), d = 300 + R() * 700, px = x + Math.cos(a) * d, py = y + 500 + Math.sin(a) * d * .9; const gr = g.createRadialGradient(px, py, 0, px, py, 9); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(px - 9, py - 9, 18, 18); } g.restore(); } }
// ---------------------------------------------------------------- ambientes
function bano(g, t) { // pared de azulejo con luz cálida de tocador
  g.fillStyle = "#2b3c44"; g.fillRect(-600, -600, 2280, 3120);
  for (let r = -2; r < 18; r++) for (let c = -2; c < 10; c++) { const x = c * 130 + (r % 2) * 0, y = 330 + r * 130; const tg = g.createLinearGradient(x, y, x + 124, y + 124); tg.addColorStop(0, "#5d7c88"); tg.addColorStop(1, "#46636e"); g.fillStyle = tg; g.fillRect(x + 3, y + 3, 124, 124); g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(x + 6, y + 6, 118, 8); }
  const lg = g.createRadialGradient(540, 520, 40, 540, 700, 1300); lg.addColorStop(0, "rgba(255,214,160,.45)"); lg.addColorStop(.4, "rgba(255,200,150,.12)"); lg.addColorStop(1, "rgba(0,0,0,.6)"); g.fillStyle = lg; g.fillRect(-600, -600, 2280, 3120);
  ink(g, () => { g.beginPath(); g.roundRect(330, 520, 420, 44, 20); }, "#d8d2c4", 4); luz(g, 540, 560, 420, "rgba(255,226,170,.55)"); g.beginPath(); g.roundRect(350, 548, 380, 12, 6); g.fillStyle = "#fff6dc"; g.fill(); }
function fiestaPiso(g, t, y0 = 1540) { // piso de pista con reflejos de colores
  g.save(); g.beginPath(); g.rect(-600, y0, 2280, 1000); g.clip(); g.fillStyle = "#140a1e"; g.fillRect(-600, y0, 2280, 1000);
  for (let r = 0; r < 7; r++) { const ya = y0 + Math.pow(r / 7, 1.6) * 420, yb = y0 + Math.pow((r + 1) / 7, 1.6) * 420; for (let c = -6; c <= 6; c++) { const sp = (q) => 540 + c * (90 + q * 1.1) + (c * (yb - y0) * 0) , xa = 540 + c * (80 + (ya - y0) * .9), xb = 540 + (c + 1) * (80 + (ya - y0) * .9), xc = 540 + (c + 1) * (80 + (yb - y0) * .9), xd = 540 + c * (80 + (yb - y0) * .9);
    const on = .5 + .5 * Math.sin(t * 5 + c * 1.3 + r * 2.1); g.beginPath(); g.moveTo(xa, ya); g.lineTo(xb, ya); g.lineTo(xc, yb); g.lineTo(xd, yb); g.closePath(); g.fillStyle = ["255,93,138", "93,214,255", "255,225,74", "185,138,255"].map((q) => `rgba(${q},${.12 + .45 * on})`)[(c + r + 12) % 4]; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(0,0,0,.6)"; g.stroke(); } }
  const sg = g.createLinearGradient(0, y0, 0, y0 + 300); sg.addColorStop(0, "rgba(10,4,16,.75)"); sg.addColorStop(1, "rgba(10,4,16,0)"); g.fillStyle = sg; g.fillRect(-600, y0, 2280, 300); g.restore();
  bruma(g, y0 - 300, y0 + 200, "220,180,255", .14); }
function mantel(g, t, y = 1380) { // mesa con mantel a cuadros y vela
  g.save(); g.filter = "blur(16px)"; g.beginPath(); g.ellipse(560, y + 420, 560, 60, 0, 0, 7); g.fillStyle = "rgba(0,0,0,.5)"; g.fill(); g.restore();
  for (const lx of [130, 950]) ink(g, () => { g.beginPath(); g.rect(lx - 18, y + 70, 36, 330); }, "#7a4a2a", 4);
  const P = () => { g.beginPath(); g.moveTo(40, y - 10); g.lineTo(1040, y - 10); g.lineTo(1060, y + 140); g.lineTo(20, y + 140); g.closePath(); };
  P(); g.fillStyle = "#f4ede0"; g.fill(); g.save(); P(); g.clip(); for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(200,50,50,.28)"; g.fillRect(20 + i * 70, y - 10, 35, 160); } for (let j = 0; j < 5; j++) { g.fillStyle = "rgba(200,50,50,.28)"; g.fillRect(0, y - 10 + j * 35, 1080, 17); }
  pat(g, texTela(), 1); const sg = g.createLinearGradient(0, y - 10, 0, y + 140); sg.addColorStop(0, "rgba(255,240,220,.25)"); sg.addColorStop(.25, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(40,10,0,.35)"); g.fillStyle = sg; g.fillRect(0, y - 10, 1080, 160); g.restore(); P(); g.lineWidth = 3.6; g.strokeStyle = INK; g.stroke(); }
function vela(g, x, y, t) { const f = 1 + .08 * Math.sin(t * 23) + .05 * Math.sin(t * 37); luz(g, x, y - 90, 520 * f, "rgba(255,190,110,.35)"); ink(g, () => { g.beginPath(); g.roundRect(x - 22, y - 90, 44, 90, 6); }, "#f6efe0", 4);
  g.save(); g.translate(x, y - 96); g.scale(f, f); const fg = g.createRadialGradient(0, -14, 2, 0, -14, 30); fg.addColorStop(0, "#fffbe0"); fg.addColorStop(.5, "#ffcc55"); fg.addColorStop(1, "rgba(255,120,40,0)"); g.beginPath(); g.moveTo(0, -50); g.quadraticCurveTo(18, -14, 0, 4); g.quadraticCurveTo(-18, -14, 0, -50); g.fillStyle = fg; g.fill(); g.restore(); }
function foco(g, x, y, w, col = "255,240,210", a = .22) { g.save(); g.globalCompositeOperation = "screen"; g.filter = "blur(18px)"; const gr = g.createLinearGradient(x, -200, x, y); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},${a * .4})`); g.beginPath(); g.moveTo(x - 60, -200); g.lineTo(x + 60, -200); g.lineTo(x + w, y); g.lineTo(x - w, y); g.closePath(); g.fillStyle = gr; g.fill(); g.beginPath(); g.ellipse(x, y, w, w * .2, 0, 0, 7); g.fillStyle = `rgba(${col},${a * 1.2})`; g.fill(); g.restore(); }
function tejidoFondo(g, t) { const R = rng(51); g.save(); g.filter = "blur(6px)"; for (let i = 0; i < 26; i++) { const x = R() * 1080, y = 420 + R() * 1500 + 20 * Math.sin(t * .5 + i), r = 50 + R() * 110; const gr = g.createRadialGradient(x - r * .3, y - r * .3, 4, x, y, r); gr.addColorStop(0, "rgba(255,190,200,.16)"); gr.addColorStop(.8, "rgba(200,90,120,.10)"); gr.addColorStop(1, "rgba(200,90,120,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.beginPath(); g.arc(x + r * .1, y, r * .22, 0, 7); g.fillStyle = "rgba(120,40,80,.14)"; g.fill(); } g.restore(); }

// ================================================================ bacterias en el bufé (animación detallada)
function corazonB(g, x, y, r, col = "#ff3b5c") { g.save(); g.translate(x, y); g.scale(r / 20, r / 20); g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-26, 0, -18, -20, 0, -8); g.bezierCurveTo(18, -20, 26, 0, 0, 18); g.fillStyle = col; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(-8, -6, 4, 2.5, -.6, 0, 7); g.fillStyle = "rgba(255,255,255,.8)"; g.fill(); g.restore(); }
function cubierto(g, x, y, ang, kind, drop = 0) { g.save(); g.translate(x, y); g.rotate(ang); // apunta en +x
  if (kind === "fork") { line(g, [[0, 0], [58, 0]], 9, "#7d8592"); line(g, [[2, -2], [58, -2]], 3, "#f2f5fa"); line(g, [[56, -12], [60, 12]], 7, "#9aa2ae"); for (const d of [-10, 0, 10]) line(g, [[58, d], [86, d]], 4.5, "#cfd6e0");
    if (drop > 0) { g.save(); g.translate(84, 0); g.rotate(-ang); gotaGrasa(g, 0, -4, .55 * drop); g.restore(); } }
  else { line(g, [[0, 0], [40, 0]], 11, "#6b4a32"); g.beginPath(); g.moveTo(40, -7); g.lineTo(96, -5); g.quadraticCurveTo(104, 2, 96, 7); g.lineTo(40, 7); g.closePath(); const kg = g.createLinearGradient(0, -7, 0, 7); kg.addColorStop(0, "#f4f7fb"); kg.addColorStop(1, "#8a929e"); g.fillStyle = kg; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
// o: {sq, look:[x,y], bib, rub, eat (fase 0-1 o -1), heart, drool, stretch, blink, brow, chew}
function aroma(g, x, y, t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; for (let j = 0; j < 3; j++) { const ph = (t * .5 + j / 3) % 1; g.beginPath(); for (let i = 0; i <= 20; i++) { const yy = y - i * 9 - ph * 40, xx = x + (j - 1) * 22 + Math.sin(i * .5 + t * 3 + j) * 12; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.lineWidth = 5; g.strokeStyle = `rgba(255,220,120,${.5 * (1 - ph)})`; g.lineCap = "round"; g.stroke(); } g.restore(); }
const BUFE = (ctx, t, u, S) => { bgToon(ctx, "#4a2a1a", "#120804", 540, 1100); bokeh(ctx, t, 14, 13); rayos(ctx, u, 1180, 300, "255,200,140", .1, 5, 2.1, .4); // las bacterias encuentran bufé libre
  const XS = [330, 540, 750], SEAT = [1226, 1214, 1226], PEEK = 1352, KC = [0, 1, 3]; ctx.save(); ctx.translate(540, 1480); ctx.scale(1.8, 1.8); ctx.translate(-540, -1370);
  const drops = (i) => { const st = 2.95 + i * .13, n = u < st ? 3 : 3 - Math.min(3, Math.floor((u - st) * 1.5 + .4)); return n; };
  const state = (i) => { const jt = 1.45 + i * .14, jp = clamp((u - jt) / .45), land = u - jt - .45;
    const px = jp <= 0 ? XS[i] + 105 : lerp(XS[i] + 105, XS[i], eOut(jp)), y = jp <= 0 ? PEEK + 6 * Math.sin(u * 4 + i) : jp < 1 ? lerp(PEEK, SEAT[i], jp) - Math.sin(jp * Math.PI) * 170 : SEAT[i];
    const sq = jp > 0 && jp < 1 ? -.25 * Math.sin(jp * Math.PI) : land > 0 ? .55 * Math.exp(-land * 7) * Math.cos(land * 26) : 0;
    const o = { sq, look: u < 1.4 ? [Math.sin(u * 2 + i) * .6, .9] : [0, .9], brow: u < 1.4 ? 0 : 1, blink: ((u * 1.3 + i * .37) % 2.2) < .09 };
    if (u > 2.45 + i * .06) o.bib = eOut(clamp((u - 2.45 - i * .06) / .3));
    if (u > 2.6 && u < 3.05) { o.heart = eBack(clamp((u - 2.6) / .2)); o.rub = 1; o.drool = ss(2.65, 3.0, u); o.grin = 1; }
    const st = 2.95 + i * .13; if (u > st) o.eat = ((u - st) * 1.5) % 1;
    return [y, o, jp, px]; };
  for (let i = 0; i < 3; i++) { const [y, o, , px] = state(i); // detrás de la mesa
    if (i === 2 && u > 3.45) { const sp = clamp((u - 3.45) / .5); if (sp < .6) o.stretch = .35 * ss(0, .6, sp); else { const q = eBack(clamp((sp - .6) / .4)); bacteriaChef(ctx, XS[i] - 120 * q, y - 170 * q, .42 * q, u + 1, 2, { look: [-.6, .6], grin: 1, sq: .2 * Math.sin(u * 20) * (1 - q) }); if (q < 1) { ctx.save(); ctx.globalAlpha = 1 - q; glowDot(ctx, XS[i] - 60, y - 40, 50, "rgba(255,255,255,.8)", 1); ctx.restore(); } } }
    bacteriaChef(ctx, px, y, .78, u, KC[i], o); }
  mantel(ctx, u, 1380); vela(ctx, 435, 1352, u);
  for (let i = 0; i < 3; i++) { const px = XS[i] - 2; ink(ctx, () => { ctx.beginPath(); ctx.ellipse(px, 1370, 90, 26, 0, 0, 7); }, "#e8ecf2", 4); ctx.beginPath(); ctx.ellipse(px, 1370, 60, 14, 0, 0, 7); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(120,130,150,.5)"; ctx.stroke(); ctx.beginPath(); ctx.ellipse(px - 30, 1358, 24, 5, 0, 0, 7); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill();
    const n = drops(i); for (let k = 0; k < n; k++) gotaGrasa(ctx, px - 30 + k * 30, 1340 - (k % 2) * 18, .7);
    aroma(ctx, px, 1310, u + i, (1 - ss(2.4, 2.9, u)) * ss(.1, .5, u) * (n > 0)); }
  for (let i = 0; i < 3; i++) { const st = 2.95 + i * .13; if (u < st + .4) continue; const ph = ((u - st) * 1.5) % 1; if (ph > .6 && ph < .8) { const q = (ph - .6) / .2, R = rng(i * 7 + Math.floor((u - st) * 1.5)); for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (R() - .5) * 2.4; ctx.save(); ctx.globalAlpha = 1 - q; gotaGrasa(ctx, XS[i] + 4 * .78 + Math.cos(a) * 90 * q, SEAT[i] + 22 + Math.sin(a) * 70 * q + 120 * q * q, .22); ctx.restore(); } } } // migajas al masticar
  if (u > 3.75) { const q = clamp((u - 3.75) / .5); ctx.save(); ctx.globalAlpha = 1 - ss(.7, 1, q); const bx = XS[1] + 20, by = SEAT[1] - 30 - 120 * eOut(q), br = 16 + 30 * eOut(q); ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fillStyle = "rgba(190,240,170,.25)"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(220,255,210,.8)"; ctx.stroke(); ctx.beginPath(); ctx.ellipse(bx - br * .4, by - br * .4, br * .25, br * .12, -.6, 0, 7); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill(); ctx.restore(); } // eructo
  ctx.restore(); luz(ctx, 360, 1200, 700, "rgba(255,180,100,.18)"); polvo(ctx, u, 30, 13, "255,220,170"); };

// ================================================================ elenco "cuerpo y criaturas": acabado 3D suave con cara kawaii
function caraK(g, R, o = {}) { // cara centrada en (0,0) de un cuerpo de radio R
  const lk = o.look || [0, 0], ey = -.05 * R, ex = .27 * R, erx = .1 * R, ery = .13 * R, my = .17 * R;
  g.save(); g.filter = blurPx(g, R * .05); for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * .47 * R, .17 * R, .14 * R, .08 * R, 0, 0, 7); g.fillStyle = "rgba(255,95,125,.55)"; g.fill(); } g.restore();
  if (o.mask) { g.save(); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = R * .08 * Math.hypot(g.getTransform().a, g.getTransform().b); g.beginPath(); g.moveTo(-.66 * R, ey - .14 * R); g.quadraticCurveTo(0, ey - .3 * R, .66 * R, ey - .14 * R); g.lineTo(.64 * R, ey + .13 * R); g.quadraticCurveTo(0, ey + .02 * R, -.64 * R, ey + .13 * R); g.closePath(); g.fillStyle = "#1c1420"; g.fill(); g.restore();
    g.beginPath(); g.ellipse(-.2 * R, ey - .22 * R, .25 * R, .05 * R, -.2, 0, 7); g.fillStyle = "rgba(255,255,255,.18)"; g.fill(); }
  for (const sd of [-1, 1]) { const x = sd * ex + lk[0] * .05 * R, y = ey + lk[1] * .04 * R;
    if (o.blink) { g.beginPath(); g.arc(sd * ex, ey - .02 * R, erx, .15 * Math.PI, .85 * Math.PI); g.lineWidth = .035 * R; g.strokeStyle = o.mask ? "#e8e0f0" : "#1a0f12"; g.lineCap = "round"; g.stroke(); continue; }
    if (o.heart > 0) { corazonB(g, sd * ex, ey, .16 * R * o.heart); continue; }
    if (o.mask) { g.beginPath(); g.ellipse(sd * ex, ey, erx * 1.55, ery * 1.2, 0, 0, 7); g.fillStyle = "#f4eef8"; g.fill(); }
    const eg = g.createRadialGradient(x - erx * .3, y - ery * .3, 1, x, y, ery * 1.1); eg.addColorStop(0, "#3a2a30"); eg.addColorStop(1, "#0c0608");
    g.beginPath(); g.ellipse(x, y, erx, ery, 0, 0, 7); g.fillStyle = eg; g.fill();
    g.beginPath(); g.arc(x - erx * .35, y - ery * .4, erx * .42, 0, 7); g.fillStyle = "#fff"; g.fill(); g.beginPath(); g.arc(x + erx * .35, y + ery * .38, erx * .18, 0, 7); g.fillStyle = "rgba(255,255,255,.8)"; g.fill(); }
  if (o.brow) for (const sd of [-1, 1]) { g.save(); g.translate(sd * ex, ey - ery - .1 * R); g.rotate(sd * .35 * o.brow); g.beginPath(); g.moveTo(-.08 * R, .01 * R); g.quadraticCurveTo(0, -.03 * R, .08 * R, .01 * R); g.lineWidth = .032 * R; g.strokeStyle = "#2a1418"; g.lineCap = "round"; g.stroke(); g.restore(); }
  const m = o.mouth || "smile", dark = "#5a1a26";
  if (m === "smile" || m === "smug") { g.beginPath(); if (m === "smile") g.arc(0, my - .07 * R, .09 * R, .18 * Math.PI, .82 * Math.PI); else { g.moveTo(-.08 * R, my); g.quadraticCurveTo(.02 * R, my + .05 * R, .1 * R, my - .04 * R); } g.lineWidth = .03 * R; g.strokeStyle = dark; g.lineCap = "round"; g.stroke(); }
  else if (m === "flat") { g.beginPath(); g.moveTo(-.06 * R, my); g.lineTo(.06 * R, my); g.lineWidth = .03 * R; g.strokeStyle = dark; g.lineCap = "round"; g.stroke(); }
  else { const P = () => { g.beginPath(); if (m === "open") { const ww = .13 * R, h = .14 * R; g.moveTo(-ww, my - .03 * R); g.quadraticCurveTo(0, my - .01 * R, ww, my - .03 * R); g.quadraticCurveTo(ww * .9, my + h, 0, my + h); g.quadraticCurveTo(-ww * .9, my + h, -ww, my - .03 * R); g.closePath(); }
      else { const op = o.open ?? 1, ww = (m === "yell" ? .15 : .065) * R, hh = (m === "yell" ? .16 : .08 * op) * R; g.ellipse(0, my + hh * .5, ww, Math.max(.01 * R, hh), 0, 0, 7); } };
    P(); g.fillStyle = dark; g.fill(); g.save(); P(); g.clip(); g.beginPath(); g.ellipse(0, my + .17 * R, .1 * R, .07 * R, 0, 0, 7); g.fillStyle = "#ef6a80"; g.fill(); if (m !== "o") { g.fillStyle = "#fff"; g.fillRect(-.12 * R, my - .05 * R, .24 * R, .04 * R); } g.restore(); }
  if (o.chew > 0) for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * .24 * R, my + .02 * R, .07 * R * (1 + o.chew * .8), 0, 7); g.fillStyle = o.cheekCol || "rgba(255,150,160,.8)"; g.fill(); g.beginPath(); g.arc(sd * .24 * R - .02 * R, my - .01 * R, .02 * R, 0, 7); g.fillStyle = "rgba(255,255,255,.6)"; g.fill(); } }
function esferaGrumosa(g, R, [c0, c1, c2], { n = 70, bump = .16, seed = 1 } = {}) { // bolita de grumos con luz arriba-izquierda
  const base = g.createRadialGradient(-.35 * R, -.4 * R, .05 * R, 0, 0, 1.05 * R); base.addColorStop(0, c0); base.addColorStop(.55, c1); base.addColorStop(1, c2);
  g.beginPath(); g.arc(0, 0, R * .97, 0, 7); g.fillStyle = base; g.fill();
  const P = []; for (let i = 0; i < n; i++) { const r = Math.sqrt((i + .5) / n) * R * .93, a = i * 2.39996 + seed; P.push([Math.cos(a) * r, Math.sin(a) * r, r]); } P.sort((A, B) => B[2] - A[2]);
  for (const [x, y, r] of P) { const k = r / R, sz = bump * R * (1 - .3 * k * k), ang = Math.atan2(y, x), sh = clamp((x * .6 + y * .8) / R, -1, 1);
    const path = () => { g.beginPath(); g.ellipse(x, y, sz * (1 - .45 * k * k), sz, ang, 0, 7); };
    const gg = g.createRadialGradient(x - sz * .35, y - sz * .4, sz * .1, x, y, sz * 1.05); gg.addColorStop(0, c0); gg.addColorStop(.65, c1); gg.addColorStop(1, c2);
    path(); g.fillStyle = gg; g.fill(); path(); g.fillStyle = `rgba(40,0,25,${Math.max(0, sh) * .38 + k ** 4 * .15})`; g.fill(); if (sh < 0) { path(); g.fillStyle = `rgba(255,255,255,${-sh * .16})`; g.fill(); } }
  g.save(); g.filter = blurPx(g, R * .06); g.beginPath(); g.ellipse(-.38 * R, -.45 * R, .22 * R, .12 * R, -.6, 0, 7); g.fillStyle = "rgba(255,255,255,.45)"; g.fill(); g.restore(); }
function miembro(g, pts, w, col, colD) { const P = () => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); }; g.lineCap = "round"; g.lineJoin = "round";
  P(); g.lineWidth = w + 3; g.strokeStyle = colD; g.stroke(); P(); g.lineWidth = w; g.strokeStyle = col; g.stroke(); g.save(); g.translate(-w * .18, -w * .18); P(); g.lineWidth = w * .3; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); g.restore(); }
function bolita(g, x, y, r, col, colD) { const gg = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); gg.addColorStop(0, "#fff"); gg.addColorStop(.25, col); gg.addColorStop(1, colD); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gg; g.fill(); }
function gorroFiesta(g, x, y, h, rot = .2) { g.save(); g.translate(x, y); g.rotate(rot); const P = () => { g.beginPath(); g.moveTo(-h * .34, 0); g.quadraticCurveTo(0, h * .08, h * .34, 0); g.lineTo(0, -h); g.closePath(); };
  P(); g.fillStyle = "#ff7eb3"; g.fill(); g.save(); P(); g.clip(); for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(-h, -i * h * .2); g.lineTo(h, -i * h * .2 - h * .5); g.lineWidth = h * .07; g.strokeStyle = "#ffd84a"; g.stroke(); } const sg = g.createLinearGradient(-h * .34, 0, h * .34, 0); sg.addColorStop(0, "rgba(255,255,255,.35)"); sg.addColorStop(.5, "rgba(255,255,255,0)"); sg.addColorStop(1, "rgba(60,0,40,.35)"); g.fillStyle = sg; g.fillRect(-h, -h, 2 * h, 2 * h); g.restore();
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; g.beginPath(); g.moveTo(0, -h); g.lineTo(Math.cos(a) * h * .14, -h + Math.sin(a) * h * .14); g.lineWidth = h * .035; g.strokeStyle = "#ff4f9a"; g.stroke(); } bolita(g, 0, -h, h * .07, "#ff6fb0", "#c02a70"); g.restore(); }
function corona(g, x, y, w, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const h = w * .42, gold = g.createLinearGradient(-w / 2, -h, w / 2, 0); gold.addColorStop(0, "#fff3a8"); gold.addColorStop(.4, "#f2c230"); gold.addColorStop(1, "#a8700e");
  g.beginPath(); g.moveTo(-w / 2, 0); for (let k = 0; k <= 4; k++) { const px = -w / 2 + k * w / 4; g.lineTo(px, -h); if (k < 4) g.lineTo(px + w / 8, -h * .45); } g.lineTo(w / 2, 0); g.closePath(); g.fillStyle = gold; g.fill(); g.lineWidth = w * .015; g.strokeStyle = "#7a4a08"; g.stroke();
  g.beginPath(); g.roundRect(-w / 2 - w * .02, -h * .2, w * 1.04, h * .3, w * .03); g.fillStyle = gold; g.fill(); g.stroke();
  for (let k = 0; k <= 4; k++) bolita(g, -w / 2 + k * w / 4, -h, w * .05, "#fff0a0", "#b8800e");
  [["#e8283c", "#7a0010"], ["#2e7cf6", "#0a2a80"], ["#e8283c", "#7a0010"]].forEach(([a, b], i) => bolita(g, (i - 1) * w * .3, -h * .05, w * .055, a, b)); bolita(g, 0, -h * .55, w * .07, "#b44ef0", "#4a0a80"); g.restore(); }
// ---- hormonas (reemplaza a las hexagonales)
function hormonaToon(g, x, y, s, t, kind, { mood = "grin", hat = 0, mega = 0, look = [0, 0], dance = 0 } = {}) {
  const jump = Math.abs(Math.sin(t * 8)) * 30 * dance; sombraSuelo(g, x + 20 * s, y + 225 * s, 170 * s, .5);
  g.save(); g.translate(x, y - jump); g.scale(s, s); g.rotate(dance * .12 * Math.sin(t * 8));
  const C3 = kind === "e" ? ["#ffd9e4", "#f590b0", "#b9466c"] : ["#e4e8ff", "#96a8f4", "#4b58b6"], CL = C3[1], CD = C3[2], R = 140;
  for (const sd of [-1, 1]) { const sw = dance ? Math.sin(t * 8 + (sd > 0 ? Math.PI : 0)) * 16 : 0; miembro(g, [[sd * 48, 100], [sd * 56 + sw, 195]], 28, CL, CD); g.save(); g.translate(sd * 66 + sw, 205); g.beginPath(); g.ellipse(0, 0, 30, 16, 0, 0, 7); const fg = g.createRadialGradient(-8, -6, 2, 0, 0, 30); fg.addColorStop(0, C3[0]); fg.addColorStop(1, CD); g.fillStyle = fg; g.fill(); g.restore(); }
  for (const sd of [-1, 1]) { if (mega && sd > 0) { miembro(g, [[115, 20], [150, 40], [118, 22]], 24, CL, CD); continue; } const wv = dance ? Math.sin(t * 9 + sd) * 40 : 6 * Math.sin(t * 3 + sd); miembro(g, [[sd * 118, 10], [sd * 168, -16 - wv]], 24, CL, CD); bolita(g, sd * 172, -20 - wv, 17, CL, CD); }
  esferaGrumosa(g, R, C3, { n: 46, bump: .2, seed: kind === "e" ? 1 : 2.3 });
  caraK(g, R, { look, t, mouth: mood === "grin" ? "open" : mood === "yell" ? "yell" : "smile", brow: mood === "yell" ? -1 : 0, blink: ((t + (kind === "e" ? 0 : .8)) % 3.4) < .1 });
  if (hat === 1) gorroFiesta(g, 30, -118, 150, .22);
  else if (hat === 2) { g.save(); g.translate(0, -125); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 150, 30, 0, 0, 7); }, "#e8c05a", 4); ink(g, () => { g.beginPath(); g.moveTo(-90, 0); g.bezierCurveTo(-80, -110, 80, -110, 90, 0); g.closePath(); }, "#f2d47a", 4); ink(g, () => { g.beginPath(); g.rect(-90, -26, 180, 22); }, "#ff5d8a", 3); g.restore(); }
  else if (kind === "p") corona(g, 0, -122, 150, -.08);
  if (mega) { g.save(); g.translate(150, 20); g.rotate(-.25); ink(g, () => { g.beginPath(); g.moveTo(0, -30); g.lineTo(150, -90); g.lineTo(150, 90); g.lineTo(0, 30); g.closePath(); }, "#ff5a4a", 5); ink(g, () => { g.beginPath(); g.roundRect(-40, -34, 46, 68, 10); }, "#3a3f4a", 4);
    for (let k = 0; k < 3; k++) { const ph = (t * 2 + k / 3) % 1; g.beginPath(); g.arc(160, 0, 40 + ph * 160, -.6, .6); g.lineWidth = 8; g.strokeStyle = `rgba(255,230,120,${1 - ph})`; g.stroke(); } g.restore(); }
  g.restore(); }
// ---- bacterias del elenco (bufé)
function cuerpoBact(g, sp, t, k) { // devuelve [semiancho, radio de cara]
  if (sp === "bacilo") { const w = 68, h = 100, B = () => { g.beginPath(); g.roundRect(-w, -h, 2 * w, 2 * h, w); }; const gg = g.createRadialGradient(-30, -50, 6, 0, 0, 130); gg.addColorStop(0, "#d9f59a"); gg.addColorStop(.55, "#8cc63e"); gg.addColorStop(1, "#3f6e18"); B(); g.fillStyle = gg; g.fill();
    g.save(); B(); g.clip(); const R2 = rng(70 + k); for (let i = 0; i < 90; i++) { const px = -w + R2() * 2 * w, py = -h + R2() * 2 * h, r = 5 + R2() * 7, sh = clamp((px * .6 + py * .4) / 80, -1, 1); const bg = g.createRadialGradient(px - r * .4, py - r * .4, 1, px, py, r); bg.addColorStop(0, "rgba(235,255,190,.55)"); bg.addColorStop(1, `rgba(40,80,10,${.25 + .2 * Math.max(0, sh)})`); g.beginPath(); g.arc(px, py, r, 0, 7); g.fillStyle = bg; g.fill(); }
    g.filter = blurPx(g, 14); B(); g.lineWidth = 40; g.strokeStyle = "rgba(20,50,0,.35)"; g.translate(14, 10); g.stroke(); g.restore(); g.save(); g.filter = blurPx(g, 6); g.beginPath(); g.ellipse(-34, -62, 16, 30, -.3, 0, 7); g.fillStyle = "rgba(255,255,255,.45)"; g.fill(); g.restore(); return [w, 95]; }
  if (sp === "mascara") { const R = 84; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + .1; g.beginPath(); g.moveTo(Math.cos(a - .07) * R * .92, Math.sin(a - .07) * R * .92); g.lineTo(Math.cos(a) * (R + 16), Math.sin(a) * (R + 16)); g.lineTo(Math.cos(a + .07) * R * .92, Math.sin(a + .07) * R * .92); g.closePath(); g.fillStyle = "#6a3aa0"; g.fill(); bolita(g, Math.cos(a) * (R + 16), Math.sin(a) * (R + 16), 4, "#a070d8", "#4a1a78"); }
    esferaGrumosa(g, R, ["#d2b4f4", "#8a58c8", "#45206e"], { n: 110, bump: .1, seed: 5 }); return [R, R]; }
  const R = 84; g.save(); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, L = 50 + 10 * Math.sin(i * 3.1); g.beginPath(); g.moveTo(Math.cos(a) * R * .95, Math.sin(a) * R * .95); for (let j = 1; j <= 8; j++) { const q = j / 8, rr = R * .95 + L * q, wv = Math.sin(t * 9 + i + q * 5) * .12 * q; g.lineTo(Math.cos(a + wv) * rr, Math.sin(a + wv) * rr); } g.lineWidth = 2.6; g.strokeStyle = "rgba(200,235,110,.9)"; g.lineCap = "round"; g.stroke(); } g.restore();
  { const gg = g.createRadialGradient(-.35 * R, -.4 * R, 4, 0, 0, R * 1.05); gg.addColorStop(0, "#e2f8a8"); gg.addColorStop(.5, "#86c63c"); gg.addColorStop(1, "#356a14"); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = gg; g.fill(); }
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip(); const R2 = rng(80 + k); for (let i = 0; i < 70; i++) { const a = R2() * 7, d = Math.sqrt(R2()) * R, px = Math.cos(a) * d, py = Math.sin(a) * d; g.beginPath(); g.ellipse(px, py, 4 + R2() * 7, 3 + R2() * 5, R2() * 3, 0, 7); g.fillStyle = R2() < .5 ? "rgba(40,90,10,.28)" : "rgba(230,255,170,.3)"; g.fill(); } g.restore();
  g.save(); g.filter = blurPx(g, 6); g.beginPath(); g.ellipse(-.38 * R, -.45 * R, .22 * R, .12 * R, -.6, 0, 7); g.fillStyle = "rgba(255,255,255,.5)"; g.fill(); g.restore(); return [R, R]; }
// o: {sq, look, bib, rub, eat, heart, drool, stretch, blink, brow, grin}
function bacteriaChef(g, x, y, s, t, k, o = {}) {
  const SP = ["mascara", "cilios", "cilios", "bacilo"][k % 4], CA = { mascara: ["#9a6ad6", "#4a2378"], cilios: ["#92cc46", "#3f7a1a"], bacilo: ["#9fd04a", "#4a7a1e"] }[SP], sq = o.sq || 0, st = o.stretch || 0;
  g.save(); g.translate(x, y); g.scale(s * (1 + sq * .25), s * (1 - sq * .25)); g.translate(0, sq * 30); g.rotate(.06 * Math.sin(t * 5 + k));
  g.save(); g.scale(1 + st, 1); const [W0, R] = cuerpoBact(g, SP, t, k); g.restore(); const W2 = W0 * (1 + st);
  if (st > 0) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-40 * st, sd * R * .98); g.quadraticCurveTo(0, sd * (R - 60 * st), 40 * st, sd * R * .98); g.lineWidth = 4; g.strokeStyle = "rgba(30,20,30,.6)"; g.stroke(); }
  if (o.bib > 0) { g.save(); g.translate(0, .36 * R - 40 * (1 - o.bib)); g.globalAlpha = Math.min(1, o.bib * 2); const P = () => { g.beginPath(); g.moveTo(-56, 6); g.lineTo(56, 6); g.lineTo(44, 96); g.quadraticCurveTo(0, 108, -44, 96); g.closePath(); }; P(); g.fillStyle = "#fbf8f2"; g.fill(); g.save(); P(); g.clip(); for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(210,50,60,.35)"; g.fillRect(-60 + i * 22, 0, 11, 120); g.fillRect(-60, 14 + i * 22, 130, 11); } pat(g, texTela(), 1); shadeR(g, -10, 40, 80, .35, .2); g.restore(); P(); g.lineWidth = 2; g.strokeStyle = "rgba(42,26,24,.7)"; g.stroke();
    for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 60, 4, 12, 8, sd * .5, 0, 7); g.fillStyle = "#fbf8f2"; g.fill(); } g.restore(); }
  const eat = o.eat ?? -1, open = eat >= 0 ? ss(.4, .5, eat) * (1 - ss(.58, .64, eat)) : 0, chew = eat >= 0 ? ss(.62, .66, eat) * Math.abs(Math.sin(t * 14 + k)) * (1 - ss(.9, 1, eat)) : 0;
  g.save(); g.translate(0, SP === "bacilo" ? -18 : 0); caraK(g, R, { look: o.look, blink: o.blink, heart: o.heart, mask: SP === "mascara", brow: o.brow ? .6 : 0, chew, cheekCol: CA[0], mouth: open > .05 ? "o" : o.grin ? "open" : "smile", open: .5 + 1.6 * open });
  if (o.drool > 0) { const dl = 10 + 40 * o.drool, dx = .1 * R, dy = .26 * R; g.beginPath(); g.moveTo(dx, dy); g.quadraticCurveTo(dx + 4, dy + dl * .6, dx + 2, dy + dl); g.lineWidth = 4; g.strokeStyle = "rgba(190,230,255,.85)"; g.stroke(); g.beginPath(); g.arc(dx + 2, dy + 2 + dl, 6, 0, 7); g.fillStyle = "rgba(190,230,255,.9)"; g.fill(); } g.restore();
  let HR = [120, 60], aR = -1.3, HL = [-122, 60], aL = -1.85, drop = 0;
  if (o.rub > 0) { const w = Math.sin(t * 22) * 10; HR = [22 + w, 74]; HL = [-22 + w, 74]; aR = -1.2; aL = -1.95; }
  if (eat >= 0) { const P0 = [120, 60], P1 = [25, 91], P2 = [95, 24], e = eIO;
    if (eat < .3) { const q = e(eat / .3); HR = mix(P0, P1, q); aR = lerp(-1.3, 1.75, q); }
    else if (eat < .55) { const q = e((eat - .3) / .25); HR = mix(P1, P2, q); aR = lerp(1.75, Math.PI, q); drop = 1; }
    else { const q = e(clamp((eat - .55) / .3)); HR = mix(P2, P0, q); aR = lerp(Math.PI, -1.3, q); drop = eat < .6 ? 1 : 0; }
    HL = [-122, 66 + 10 * Math.sin(eat * 6.28)]; }
  cubierto(g, HL[0], HL[1], aL, "knife"); miembro(g, [[-W2 + 12, 18], [(-W2 + HL[0]) / 2 - 20, (18 + HL[1]) / 2 + 16], HL], 15, CA[0], CA[1]); bolita(g, HL[0], HL[1], 14, CA[0], CA[1]);
  cubierto(g, HR[0], HR[1], aR, "fork", drop); miembro(g, [[W2 - 12, 18], [(W2 + HR[0]) / 2 + 20, (18 + HR[1]) / 2 + 16], HR], 15, CA[0], CA[1]); bolita(g, HR[0], HR[1], 14, CA[0], CA[1]);
  g.restore(); }
// ---- Reina Útero y macrófago aspiradora
function reinaUtero(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y + 8 * Math.sin(t * 2.4)); g.scale(s, s); g.rotate(.05 * Math.sin(t * 1.7));
  const C0 = "#ffd8dc", C1 = "#f09aa6", C2 = "#b9505f";
  for (const sd of [-1, 1]) { const wv = 8 * Math.sin(t * 3 + sd), P = () => { g.beginPath(); g.moveTo(sd * 80, -80); g.bezierCurveTo(sd * 150, -150, sd * 230, -120, sd * 225, -30 + wv); }; g.lineCap = "round";
    P(); g.lineWidth = 34; g.strokeStyle = C2; g.stroke(); P(); g.lineWidth = 27; g.strokeStyle = C1; g.stroke(); g.save(); g.translate(-4, -5); P(); g.lineWidth = 8; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); g.restore();
    for (let f = 0; f < 5; f++) { const a = Math.PI / 2 + (f - 2) * .32; miembro(g, [[sd * 225, -30 + wv], [sd * 225 + Math.cos(a) * 26 * sd, -30 + wv + Math.sin(a) * 26]], 9, C1, C2); }
    g.save(); g.translate(sd * 168, 40); esferaGrumosa(g, 40, ["#ffe2e6", "#f2a8b4", "#b85a6a"], { n: 22, bump: .22, seed: sd > 0 ? 4 : 7 }); g.restore();
    miembro(g, [[sd * 95, -40], [sd * 140, 24]], 10, C1, C2); }
  const B = () => { g.beginPath(); g.moveTo(-108, -80); g.bezierCurveTo(-112, -150, 112, -150, 108, -80); g.bezierCurveTo(104, 10, 46, 70, 32, 120); g.lineTo(34, 225); g.quadraticCurveTo(0, 240, -34, 225); g.lineTo(-32, 120); g.bezierCurveTo(-46, 70, -104, 10, -108, -80); g.closePath(); };
  g.save(); g.filter = blurPx(g, 12); g.translate(10, 14); B(); g.fillStyle = "rgba(60,0,20,.35)"; g.fill(); g.restore();
  { const gg = g.createRadialGradient(-40, -90, 10, 0, -20, 220); gg.addColorStop(0, C0); gg.addColorStop(.5, C1); gg.addColorStop(1, C2); B(); g.fillStyle = gg; g.fill(); }
  g.save(); B(); g.clip(); g.beginPath(); g.moveTo(-74, -30); g.quadraticCurveTo(0, -10, 74, -30); g.quadraticCurveTo(30, 40, 10, 110); g.lineTo(10, 228); g.lineTo(-10, 228); g.lineTo(-10, 110); g.quadraticCurveTo(-30, 40, -74, -30); g.closePath(); g.fillStyle = "rgba(200,70,95,.3)"; g.fill(); g.lineWidth = 3; g.strokeStyle = "rgba(160,50,70,.35)"; g.stroke();
  g.filter = blurPx(g, 16); B(); g.lineWidth = 40; g.strokeStyle = "rgba(90,10,30,.3)"; g.translate(16, 12); g.stroke(); g.restore();
  g.save(); g.filter = blurPx(g, 8); g.beginPath(); g.ellipse(-55, -105, 30, 14, -.4, 0, 7); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.restore();
  B(); g.lineWidth = 2.5; g.strokeStyle = "rgba(120,40,50,.55)"; g.stroke();
  g.save(); g.translate(0, -72); caraK(g, 105, { mouth: o.mouth || "open", blink: (t % 3.1) < .1, look: o.look }); g.restore();
  corona(g, 0, -126, 150, .06); g.restore(); }
function macrofago(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.04 * Math.sin(t * 2));
  const N = 9, L = (i) => 150 + 22 * Math.sin(t * 2.2 + i * 1.7), A = (i) => i / N * Math.PI * 2 + .2 + .06 * Math.sin(t * 1.5 + i);
  const B = () => { g.beginPath(); g.arc(0, 0, 112, 0, 7); for (let i = 0; i < N; i++) { const a = A(i), l = L(i), tx = Math.cos(a) * l, ty = Math.sin(a) * l, px = -Math.sin(a), py = Math.cos(a); g.moveTo(Math.cos(a) * 90 + px * 34, Math.sin(a) * 90 + py * 34); g.quadraticCurveTo(Math.cos(a) * (l - 30) + px * 10, Math.sin(a) * (l - 30) + py * 10, tx + px * 20, ty + py * 20); g.arc(tx, ty, 22, a + Math.PI / 2, a - Math.PI / 2, true); g.quadraticCurveTo(Math.cos(a) * (l - 30) - px * 10, Math.sin(a) * (l - 30) - py * 10, Math.cos(a) * 90 - px * 34, Math.sin(a) * 90 - py * 34); g.closePath(); } };
  g.save(); g.filter = blurPx(g, 14); g.translate(12, 16); B(); g.fillStyle = "rgba(40,20,0,.35)"; g.fill(); g.restore();
  { const gg = g.createRadialGradient(-50, -60, 10, 0, 0, 190); gg.addColorStop(0, "rgba(255,246,225,.97)"); gg.addColorStop(.6, "rgba(232,208,160,.95)"); gg.addColorStop(1, "rgba(176,140,80,.95)"); B(); g.fillStyle = gg; g.fill("nonzero"); }
  g.save(); B(); g.clip(); const R2 = rng(91); for (let i = 0; i < 80; i++) { const a = R2() * 7, d = 40 + R2() * 120; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, 2 + R2() * 4, 0, 7); g.fillStyle = R2() < .6 ? "rgba(150,110,50,.35)" : "rgba(255,250,235,.5)"; g.fill(); } g.filter = blurPx(g, 12); B(); g.lineWidth = 26; g.strokeStyle = "rgba(255,250,235,.5)"; g.stroke(); g.restore();
  B(); g.lineWidth = 2.5; g.strokeStyle = "rgba(110,80,30,.6)"; g.stroke();
  { const ng = g.createRadialGradient(-18, -22, 6, 0, 0, 66); ng.addColorStop(0, "#fbecd6"); ng.addColorStop(.7, "#e2c49a"); ng.addColorStop(1, "#b08850"); g.beginPath(); g.arc(0, 0, 64, 0, 7); g.fillStyle = ng; g.fill(); g.lineWidth = 3; g.strokeStyle = "rgba(120,80,30,.6)"; g.stroke(); }
  caraK(g, 64, { mouth: o.mouth || "smile", blink: (t % 2.9) < .1, look: [.5, -.3] });
  const H = () => { g.beginPath(); g.moveTo(96, 40); g.bezierCurveTo(220, 150, 300, 60, 300, -40); }; g.lineCap = "round"; H(); g.lineWidth = 30; g.strokeStyle = "#1e2228"; g.stroke(); H(); g.lineWidth = 24; g.strokeStyle = "#4a515c"; g.stroke(); g.setLineDash([4, 10]); H(); g.lineWidth = 24; g.strokeStyle = "#2a2e36"; g.stroke(); g.setLineDash([]); g.save(); g.translate(-4, -6); H(); g.lineWidth = 5; g.strokeStyle = "rgba(255,255,255,.3)"; g.stroke(); g.restore();
  g.save(); g.translate(300, -40); g.rotate(-.35); const mg = g.createLinearGradient(-30, 0, 30, 0); mg.addColorStop(0, "#c8cfd8"); mg.addColorStop(.5, "#f4f7fb"); mg.addColorStop(1, "#6a727e"); g.beginPath(); g.moveTo(-14, 10); g.lineTo(14, 10); g.lineTo(42, -70); g.lineTo(-42, -70); g.closePath(); g.fillStyle = mg; g.fill(); g.lineWidth = 3; g.strokeStyle = "#2a2e36"; g.stroke(); g.fillStyle = "#1e2228"; g.fillRect(-42, -76, 84, 10); g.restore();
  bolita(g, 120, 70, 22, "#efd9b0", "#a88850"); g.restore(); }

// ================================================================ escenas
// "¿Por qué tosemos?" — video de prueba (30 s, sin audio): ella → zoom extremo al bronquio → virus → nervio vago → cerebro → tos
const ELLA = (ctx, x, y, s, o = {}) => { const t = o.t || 0, blink = !o.wink && !o.lid && ((t + x * .001) % 3.3) < .11; ellaReal(ctx, x, y + Math.sin(t * 2.2) * 5 * s, s, { hair: VL.hair, shirt: VL.shirt, shirtS: VL.shirtS, rim: VL.rim, ...o, lid: blink ? .92 : o.lid }); };
const C0 = [540, 1100];
const mix = (A, B, p) => A.map((a, i) => lerp(a, B[i], p));
const punch = (u, c, d = .45, a = .14) => u >= c ? a * (1 - eOut(clamp((u - c) / d))) : 0; // golpe de zoom que se asienta
const keyed = (K, u) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return lerp(K[i - 1][1], K[i][1], eIO((u - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
const tosP = (u, times, d = .45) => Math.max(0, ...times.map((c) => ss(c - .06, c, u) * (1 - ss(c + .08, c + d, u)))); // pulso de tosido

// ---------------------------------------------------------------- elenco nuevo: virus villano y cerebro con audífonos
function esfera(n, ry, rx = .35) { const P = []; for (let i = 0; i < n; i++) { const yv = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - yv * yv), th = i * 2.39996, px = Math.cos(th) * r, pz = Math.sin(th) * r;
  const X = px * Math.cos(ry) + pz * Math.sin(ry), Z0 = -px * Math.sin(ry) + pz * Math.cos(ry), Y = yv * Math.cos(rx) - Z0 * Math.sin(rx), Z = yv * Math.sin(rx) + Z0 * Math.cos(rx); P.push([X, Y, Z]); } return P; }
const luzV = (X, Y, Z) => Math.max(0, -.5 * X - .6 * Y + .62 * Z);
const mixC = (a, b, p) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(p)))).join(",")})`; };
function virusV(g, x, y, s, t, o = {}) { const R = 100, m = o.mouth || "open", shock = m === "o";
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.translate(24, 46); g.filter = blurPx(g, 24); g.beginPath(); g.ellipse(0, 0, R * 1.35, R * 1.1, 0, 0, 7); g.fillStyle = "rgba(8,0,18,.55)"; g.fill(); g.restore();
  g.rotate((o.rot || 0) + .06 * Math.sin(t * 3 + x * .01));
  const ry = t * .45 + (o.seed || 0), SP = esfera(26, ry);
  const pico = ([X, Y, Z]) => { if (Z > .55) return; const lit = .25 + .75 * luzV(X, Y, Z), L = 1.42 + .05 * Math.sin(t * 5 + X * 9), per = 1 + .18 * Z;
    const bx = X * R * .9, by = Y * R * .9, tx = X * R * L, ty = Y * R * L, nx = -Y, ny = X, nl = Math.hypot(nx, ny) || 1, w0 = 9 * per / nl, w1 = 4.5 * per / nl;
    g.lineCap = "round"; const st = [[bx, by], [tx * .97, ty * .97]];
    line(g, st, 17 * per, "#12001f"); line(g, st, 13 * per, mixC("#2a0a48", "#9a55dd", lit)); g.save(); g.translate(-2.5 * per, -2.5 * per); line(g, st, 4.5 * per, `rgba(235,200,255,${.15 + .55 * lit})`); g.restore();
    g.save(); g.translate(2.5 * per, 2.5 * per); line(g, st, 3 * per, "rgba(10,0,25,.45)"); g.restore();
    const hr = 13 * per; for (const k of [-1, 0, 1]) { const ang = Math.atan2(ty, tx) + k * 1.9, cx = tx + Math.cos(ang) * hr * .55 * (k ? 1 : .3), cy = ty + Math.sin(ang) * hr * .55 * (k ? 1 : .3);
      const hg = g.createRadialGradient(cx - hr * .35, cy - hr * .4, hr * .1, cx, cy, hr); hg.addColorStop(0, mixC("#ff9cc4", "#fff0f6", lit)); hg.addColorStop(.35, mixC("#8a0f45", "#ff2f7a", lit)); hg.addColorStop(1, mixC("#2a0016", "#6a0632", lit));
      g.beginPath(); g.arc(cx, cy, hr * (k ? .78 : .9), 0, 7); g.fillStyle = hg; g.fill(); g.lineWidth = 1.5; g.strokeStyle = "rgba(25,0,15,.85)"; g.stroke(); }
    g.beginPath(); g.arc(tx - hr * .3, ty - hr * .45, hr * .16, 0, 7); g.fillStyle = `rgba(255,255,255,${.35 + .6 * lit})`; g.fill(); };
  const back = SP.filter((p) => p[2] < 0).sort((a, b) => a[2] - b[2]), front = SP.filter((p) => p[2] >= 0).sort((a, b) => a[2] - b[2]);
  back.forEach(pico);
  // cuerpo: envoltura con volumen
  g.save(); g.shadowColor = "rgba(255,60,190,.55)"; g.shadowBlur = 40 * Math.hypot(g.getTransform().a, g.getTransform().b); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = "#3a0f5e"; g.fill(); g.restore();
  const bg = g.createRadialGradient(-.38 * R, -.42 * R, .04 * R, -.05 * R, -.05 * R, 1.08 * R); bg.addColorStop(0, "#f6c2ff"); bg.addColorStop(.22, "#c15cf0"); bg.addColorStop(.58, "#6d1fb0"); bg.addColorStop(.88, "#2a0750"); bg.addColorStop(1, "#14022a");
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = bg; g.fill(); g.clip();
  for (const [X, Y, Z] of esfera(170, ry, .35)) { if (Z <= .05) continue; const px = X * R, py = Y * R, rr = (5 + 5 * Math.abs(Math.sin(X * 31 + Y * 17))) * (.4 + .6 * Z), a = Math.atan2(Y, X), lit = luzV(X, Y, Z);
    g.save(); g.translate(px, py); g.rotate(a); g.beginPath(); g.ellipse(1.6, 1.6, rr * Z, rr, 0, 0, 7); g.fillStyle = "rgba(25,0,45,.32)"; g.fill(); g.beginPath(); g.ellipse(-1.2, -1.2, rr * Z * .8, rr * .8, 0, 0, 7); g.fillStyle = `rgba(255,210,255,${.08 + .3 * lit})`; g.fill(); g.restore(); }
  const ao = g.createRadialGradient(0, 0, R * .62, 0, 0, R); ao.addColorStop(0, "rgba(10,0,25,0)"); ao.addColorStop(1, "rgba(10,0,25,.6)"); g.fillStyle = ao; g.fillRect(-R, -R, 2 * R, 2 * R);
  g.save(); g.filter = blurPx(g, 5); g.beginPath(); g.arc(0, 0, R * .95, -.15, 1.95); g.lineWidth = .1 * R; g.strokeStyle = "rgba(80,235,255,.8)"; g.stroke(); g.beginPath(); g.arc(0, 0, R * .96, 3.4, 4.5); g.lineWidth = .06 * R; g.strokeStyle = "rgba(255,120,220,.55)"; g.stroke(); g.restore();
  g.save(); g.filter = blurPx(g, 9); g.beginPath(); g.ellipse(-.42 * R, -.5 * R, .3 * R, .17 * R, -.6, 0, 7); g.fillStyle = "rgba(255,255,255,.42)"; g.fill(); g.restore();
  g.beginPath(); g.ellipse(-.48 * R, -.56 * R, .13 * R, .055 * R, -.65, 0, 7); g.fillStyle = "rgba(255,255,255,.92)"; g.fill(); g.beginPath(); g.arc(-.27 * R, -.66 * R, .025 * R, 0, 7); g.fill();
  // cara
  const ey = -.1 * R, lk = o.look || [0, 0];
  g.save(); g.filter = blurPx(g, 6); for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * .3 * R, ey, .24 * R, .17 * R, sd * .25, 0, 7); g.fillStyle = "rgba(15,0,30,.55)"; g.fill(); } g.restore();
  for (const sd of [-1, 1]) { const ex = sd * .3 * R;
    const ojo = () => { g.beginPath(); if (shock) g.ellipse(ex, ey, .16 * R, .16 * R, 0, 0, 7); else { g.moveTo(ex + sd * .19 * R, ey - .1 * R); g.lineTo(ex - sd * .16 * R, ey + .04 * R); g.quadraticCurveTo(ex - sd * .02 * R, ey + .17 * R, ex + sd * .2 * R, ey + .03 * R); g.closePath(); } };
    if (o.blink) { g.beginPath(); g.moveTo(ex + sd * .19 * R, ey - .04 * R); g.lineTo(ex - sd * .16 * R, ey + .06 * R); g.lineWidth = .04 * R; g.strokeStyle = "#0e0018"; g.lineCap = "round"; g.stroke(); continue; }
    const sc = g.createRadialGradient(ex - .05 * R, ey - .05 * R, .01 * R, ex, ey, .22 * R); sc.addColorStop(0, "#fffbe0"); sc.addColorStop(1, "#c9b050"); ojo(); g.fillStyle = sc; g.fill();
    g.save(); ojo(); g.clip(); const ix = ex + lk[0] * .05 * R, iy = ey + .02 * R + lk[1] * .04 * R, ir = (shock ? .1 : .085) * R;
    const ig = g.createRadialGradient(ix, iy, .01 * R, ix, iy, ir); ig.addColorStop(0, "#f6ff9a"); ig.addColorStop(.5, "#b8f020"); ig.addColorStop(1, "#2f6a00"); g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.fillStyle = ig; g.fill();
    g.beginPath(); g.ellipse(ix, iy, ir * (shock ? .35 : .22), ir * .85, 0, 0, 7); g.fillStyle = "#050008"; g.fill();
    const lid = g.createLinearGradient(0, ey - .12 * R, 0, ey + .03 * R); lid.addColorStop(0, "rgba(40,0,50,.75)"); lid.addColorStop(1, "rgba(40,0,50,0)"); g.fillStyle = lid; g.fillRect(ex - .25 * R, ey - .2 * R, .5 * R, .25 * R);
    g.beginPath(); g.arc(ix - ir * .35, iy - ir * .4, ir * .28, 0, 7); g.fillStyle = "#fff"; g.fill(); g.restore();
    ojo(); g.lineWidth = .028 * R; g.strokeStyle = "#0e0018"; g.stroke();
    // ceja / pliegue enojado
    g.beginPath(); if (shock) { g.moveTo(ex - .15 * R, ey - .24 * R); g.quadraticCurveTo(ex, ey - .34 * R, ex + .15 * R, ey - .24 * R); } else { g.moveTo(ex + sd * .24 * R, ey - .2 * R); g.quadraticCurveTo(ex + sd * .02 * R, ey - .2 * R, ex - sd * .2 * R, ey - .03 * R); }
    g.lineCap = "round"; g.lineWidth = .075 * R; g.strokeStyle = "#1a0230"; g.stroke(); g.save(); g.translate(-.012 * R, -.02 * R); g.lineWidth = .02 * R; g.strokeStyle = "rgba(230,170,255,.6)"; g.stroke(); g.restore(); }
  // boca
  const diente = (x0, y0, w, h) => { const tg = g.createLinearGradient(0, y0, 0, y0 + h); tg.addColorStop(0, "#ffffff"); tg.addColorStop(1, "#cfc4a2"); g.beginPath(); g.moveTo(x0 - w / 2, y0); g.lineTo(x0, y0 + h); g.lineTo(x0 + w / 2, y0); g.closePath(); g.fillStyle = tg; g.fill(); g.lineWidth = 1.2; g.strokeStyle = "rgba(60,30,30,.6)"; g.stroke(); };
  const boca = (P, top, bot) => { P(); const mg = g.createLinearGradient(0, .15 * R, 0, .7 * R); mg.addColorStop(0, "#1a0008"); mg.addColorStop(1, "#5a0a26"); g.fillStyle = mg; g.fill();
    g.save(); P(); g.clip(); g.beginPath(); g.ellipse(0, bot + .02 * R, .22 * R, .1 * R, 0, 0, 7); const lg = g.createRadialGradient(-.05 * R, bot - .04 * R, .01 * R, 0, bot, .22 * R); lg.addColorStop(0, "#ff8aa6"); lg.addColorStop(1, "#b0204a"); g.fillStyle = lg; g.fill();
    top.forEach(([x0, y0, h]) => diente(x0, y0 - 2, .075 * R, h)); g.restore(); P(); g.lineWidth = .03 * R; g.strokeStyle = "#0e0018"; g.stroke(); };
  if (m === "open") { const top = .2 * R, mid = .25 * R, bot = .55 * R; boca(() => { g.beginPath(); g.moveTo(-.46 * R, top - .05 * R); g.quadraticCurveTo(0, mid + .08 * R, .46 * R, top - .05 * R); g.quadraticCurveTo(.2 * R, bot + .06 * R, 0, bot); g.quadraticCurveTo(-.2 * R, bot + .06 * R, -.46 * R, top - .05 * R); g.closePath(); },
      [...Array(9)].map((_, i) => { const xx = (-.36 + i * .09) * R; return [xx, top - .05 * R + (1 - (xx / (.46 * R)) ** 2) * .13 * R, .1 * R]; }), bot);
    g.save(); for (let i = 0; i < 6; i++) { const xx = (-.22 + i * .088) * R, yy = bot - .02 * R - (1 - (xx / (.3 * R)) ** 2) * .02 * R; g.save(); g.translate(xx, yy); g.scale(1, -1); diente(0, 0, .07 * R, .08 * R); g.restore(); } g.restore(); }
  else if (m === "o") { boca(() => { g.beginPath(); g.ellipse(0, .36 * R, .15 * R, .19 * R, 0, 0, 7); }, [[-.07 * R, .2 * R, .07 * R], [0, .18 * R, .08 * R], [.07 * R, .2 * R, .07 * R]], .48 * R); }
  else { const P = () => { g.beginPath(); g.moveTo(-.4 * R, .26 * R); g.quadraticCurveTo(0, .4 * R, .44 * R, .1 * R); g.quadraticCurveTo(.1 * R, .5 * R, -.4 * R, .26 * R); g.closePath(); };
    P(); g.fillStyle = "#1a0008"; g.fill(); g.save(); P(); g.clip(); for (let i = 0; i < 10; i++) { const xx = (-.34 + i * .08) * R; g.fillStyle = "#f3ecd6"; g.fillRect(xx, 0, .07 * R, R); g.fillStyle = "rgba(80,50,40,.5)"; g.fillRect(xx + .066 * R, 0, .012 * R, R); } g.restore(); P(); g.lineWidth = .03 * R; g.strokeStyle = "#0e0018"; g.stroke(); diente(.4 * R, .1 * R, .07 * R, .14 * R); }
  g.beginPath(); g.moveTo(-.3 * R, .62 * R); g.quadraticCurveTo(0, .7 * R, .3 * R, .62 * R); g.lineWidth = .02 * R; g.strokeStyle = "rgba(240,180,255,.35)"; g.stroke();
  g.restore();
  front.forEach(pico);
  if (o.dizzy) for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.1; g.save(); g.translate(Math.cos(a) * 80, -R * 1.35 + Math.sin(a) * 18); g.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? 7 : 16, aa = j * Math.PI / 5; g.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } g.closePath(); g.fillStyle = "#ffe14a"; g.fill(); g.lineWidth = 2; g.strokeStyle = "#7a5a00"; g.stroke(); g.restore(); }
  g.restore(); }
function cerebroToon(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const sd of [-1, 1]) { miembro(g, [[sd * 70, 120], [sd * 82, 215], [sd * 92, 300]], 30, "#7ed957", "#3f8f2a");
    g.save(); g.translate(sd * 112, 312); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 66, 30, 0, 0, 7); }, "#f4f4f4", 4); g.beginPath(); g.ellipse(0, 14, 62, 13, 0, 0, Math.PI); g.fillStyle = "#e8505b"; g.fill(); g.restore(); }
  g.translate(0, o.bob ?? 6 * Math.sin(t * 3));
  const P = () => { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, r = 1 + .05 * Math.sin(a * 9) + .025 * Math.sin(a * 17 + 1); const px = Math.cos(a) * 255 * r, py = Math.sin(a) * 195 * r; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };
  g.save(); g.translate(16, 28); g.filter = blurPx(g, 18); P(); g.fillStyle = "rgba(0,0,0,.4)"; g.fill(); g.restore();
  const bg = g.createRadialGradient(-90, -90, 10, 0, 0, 290); bg.addColorStop(0, "#ffd6e6"); bg.addColorStop(.5, "#f59ac0"); bg.addColorStop(1, "#b5466f"); P(); g.fillStyle = bg; g.fill();
  g.save(); P(); g.clip(); const Rr = rng(23);
  for (let i = 0; i < 26; i++) { let px = -240 + Rr() * 480, py = -180 + Rr() * 300; g.beginPath(); g.moveTo(px, py); for (let k = 0; k < 3; k++) { const nx = px + (Rr() - .5) * 120, ny = py + (Rr() - .5) * 90; g.quadraticCurveTo((px + nx) / 2 + (Rr() - .5) * 60, (py + ny) / 2 + (Rr() - .5) * 60, nx, ny); px = nx; py = ny; }
    g.lineCap = "round"; g.lineWidth = 8; g.strokeStyle = "rgba(160,45,90,.5)"; g.stroke(); g.save(); g.translate(-3, -4); g.lineWidth = 3; g.strokeStyle = "rgba(255,235,245,.35)"; g.stroke(); g.restore(); }
  g.beginPath(); g.moveTo(-10, -200); g.bezierCurveTo(10, -120, -14, -60, 0, -20); g.lineWidth = 8; g.strokeStyle = "rgba(150,40,85,.55)"; g.stroke(); g.restore();
  P(); g.lineWidth = 4; g.strokeStyle = "#5a1a30"; g.stroke();
  g.beginPath(); g.ellipse(-120, -120, 70, 30, -.5, 0, 7); g.fillStyle = "rgba(255,255,255,.35)"; g.fill();
  g.save(); g.translate(0, 50); caraK(g, 170, { look: o.look || [0, 0], brow: o.brow || 0, mouth: o.mouth || "smile", blink: (t % 3.1) < .1 && !o.brow }); g.restore();
  // audífonos con micrófono
  g.beginPath(); g.ellipse(0, -10, 268, 238, 0, Math.PI * 1.06, Math.PI * 1.94); g.lineCap = "round"; g.lineWidth = 32; g.strokeStyle = "#1e2228"; g.stroke(); g.lineWidth = 16; g.strokeStyle = "#454b58"; g.stroke();
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 262, 10); const eg = g.createLinearGradient(-40, -70, 40, 70); eg.addColorStop(0, "#5a606c"); eg.addColorStop(1, "#15181e"); g.beginPath(); g.roundRect(-42, -72, 84, 144, 34); g.fillStyle = eg; g.fill(); g.lineWidth = 4; g.strokeStyle = "#0c0e12"; g.stroke(); g.beginPath(); g.roundRect(-30, -58, 60, 116, 26); g.lineWidth = 7; g.strokeStyle = "#e8505b"; g.stroke(); g.restore(); }
  g.beginPath(); g.moveTo(-250, 60); g.quadraticCurveTo(-230, 170, -110, 175); g.lineWidth = 10; g.strokeStyle = "#1e2228"; g.stroke(); bolita(g, -100, 175, 18, "#3a3f4a", "#0c0e12");
  // brazos
  const hd = o.hand || [300, 170]; miembro(g, [[210, 70], [(210 + hd[0]) / 2 + 30, (70 + hd[1]) / 2 + 10], hd], 26, "#7ed957", "#3f8f2a"); bolita(g, hd[0], hd[1], 30, "#9be870", "#3f8f2a");
  const hl = o.handL || [-300, 190]; miembro(g, [[-210, 70], [(-210 + hl[0]) / 2 - 30, (70 + hl[1]) / 2 + 10], hl], 26, "#7ed957", "#3f8f2a"); bolita(g, hl[0], hl[1], 30, "#9be870", "#3f8f2a");
  g.restore(); }
function boton(g, x, y, s, press, t) { g.save(); g.translate(x, y); g.scale(s, s);
  if (press > 0) halo(g, 0, -20, 260, "rgba(255,60,40,.6)", press * (.7 + .3 * Math.sin(t * 20)));
  const bg = g.createLinearGradient(0, -20, 0, 60); bg.addColorStop(0, "#c9ced8"); bg.addColorStop(1, "#4a505c"); g.beginPath(); g.ellipse(0, 20, 130, 44, 0, 0, 7); g.fillStyle = bg; g.fill(); g.lineWidth = 4; g.strokeStyle = "#1a1d24"; g.stroke();
  const h = lerp(70, 26, press), dg = g.createRadialGradient(-30, -h, 6, 0, -h * .4, 120); dg.addColorStop(0, "#ffb0a0"); dg.addColorStop(.35, "#ff3b30"); dg.addColorStop(1, "#8a0d0a");
  g.beginPath(); g.moveTo(-96, 10); g.bezierCurveTo(-96, -h * 1.3, 96, -h * 1.3, 96, 10); g.ellipse(0, 10, 96, 30, 0, 0, Math.PI); g.closePath(); g.fillStyle = dg; g.fill(); g.lineWidth = 4; g.strokeStyle = "#4a0505"; g.stroke();
  g.beginPath(); g.ellipse(-36, -h * .62, 30, 12, -.3, 0, 7); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.restore(); }

// ---------------------------------------------------------------- ella tosiendo y su cuarto
function cuarto(ctx, u) { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1000); bokeh(ctx, u, 12, 3);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 30; const wg = ctx.createLinearGradient(0, 520, 0, 900); wg.addColorStop(0, "#1a2850"); wg.addColorStop(1, "#33507e"); ctx.beginPath(); ctx.roundRect(70, 520, 300, 380, 18); ctx.fillStyle = wg; ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(70, 520, 300, 380, 18); ctx.clip(); halo(ctx, 290, 610, 120, "rgba(255,250,220,.5)"); ctx.beginPath(); ctx.arc(290, 610, 44, 0, 7); ctx.fillStyle = "#fff6d8"; ctx.fill(); ctx.beginPath(); ctx.arc(306, 600, 40, 0, 7); ctx.fillStyle = "#22355e"; ctx.fill();
  const R = rng(4); for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(80 + R() * 280, 530 + R() * 360, 1.5 + R() * 2, 0, 7); ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(u * 2 + i))})`; ctx.fill(); } ctx.restore();
  ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = "#e9dcc8"; ctx.beginPath(); ctx.roundRect(70, 520, 300, 380, 18); ctx.moveTo(220, 520); ctx.lineTo(220, 900); ctx.moveTo(70, 710); ctx.lineTo(370, 710); ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.roundRect(63, 513, 314, 394, 22); ctx.stroke(); ctx.restore();
  rayos(ctx, u, 220, 700, "190,215,255", .1, 5, .6, .35); polvo(ctx, u, 30, 3, "200,220,255");
  ctx.save(); ctx.filter = "blur(30px)"; ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(-200, 1720, 1500, 400); ctx.restore(); }
function sala(ctx, u) { bgToon(ctx, "#5a3a22", "#140a06", 540, 1050); foco(ctx, 780, 1500, 320, "255,225,170", .18); bokeh(ctx, u, 14, 5); polvo(ctx, u, 40, 5);
  ctx.save(); ctx.filter = "blur(4px)"; ink(ctx, () => { ctx.beginPath(); ctx.roundRect(-60, 1350, 1200, 420, 60); }, "#6a2f3a", 6); ctx.restore(); }
function ellaTos(ctx, x, y, s, u, c, o = {}) { // c: intensidad del tosido 0..1
  const [sx, sy] = shake(u, 7 * c), X = x + sx, Y = y + sy + 16 * c * s;
  ELLA(ctx, X, Y, s, { t: u, look: o.look || [0, .25], lid: c > .3 ? .6 : (o.lid || 0), brows: o.brows || [26, 26], tilt: o.tilt || [.38, .38], mouth: c > .2 ? "open" : (o.mouth || "flat"), wide: o.wide });
  if (o.chest) brazo(ctx, X + 250 * s, Y + 440 * s, X + 110 * s, Y + 520 * s, VL.shirt, SKE, 64 * s); // mano en el pecho
  if (c > .2 || o.fist) brazo(ctx, X - 250 * s, Y + 440 * s, X - 75 * s, Y + 190 * s, VL.shirt, SKE, 64 * s); // puño frente a la boca
  return [X + 30 * s, Y + 150 * s]; }
function tosNube(ctx, x, y, s, p) { if (p <= 0 || p >= 1) return; const a = (1 - p) ** .8, R = rng(5);
  puff(ctx, x + 160 * s * eOut(p), y + 20 * s, s * (.3 + .7 * eOut(p)), a * .75, "#e6eef6");
  for (let i = 0; i < 28; i++) { const ang = (R() - .5) * 1.3 + .15, sp = (260 + R() * 760) * s, d = sp * eOut(p);
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d + 260 * s * p * p, (4 + R() * 8) * s, 0, 7); ctx.fillStyle = "rgba(205,232,255,.95)"; ctx.fill(); ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d - 2 * s, y + Math.sin(ang) * d + 260 * s * p * p - 2 * s, 2 * s, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = a * .8; for (let i = 0; i < 7; i++) { const ang = (i / 6 - .5) * 1.0 + .15, r0 = 170 * s + 320 * s * p, r1 = r0 + 150 * s; line(ctx, [[x + Math.cos(ang) * r0, y + Math.sin(ang) * r0], [x + Math.cos(ang) * r1, y + Math.sin(ang) * r1]], 10 * s, "rgba(255,255,255,.85)"); } ctx.restore(); }
function anilloPecho(ctx, x, y, a, u) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const r = 70 + 14 * Math.sin(u * 5); ctx.globalCompositeOperation = "screen"; halo(ctx, x, y, r * 1.8, "rgba(120,200,255,.45)");
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(170,225,255,.95)"; ctx.stroke(); ctx.setLineDash([10, 14]); ctx.beginPath(); ctx.arc(x, y, r + 26, u, u + 7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }

// ---------------------------------------------------------------- capa B: lámina de vías respiratorias
let _ARB = null;
function arbol() { if (_ARB) return _ARB; const R = rng(12), acc = [];
  const br = (x, y, ang, len, w, d) => { const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; acc.push([x, y, x2, y2, w]); if (d > 0) for (const sd of [-1, 1]) br(x2, y2, ang + sd * (.36 + R() * .26), len * (.66 + R() * .12), w * .68, d - 1); };
  br(540, 1000, 2.2, 200, 50, 5); br(540, 1000, .9, 180, 50, 5); acc.sort((a, b) => b[4] - a[4]); return (_ARB = acc); }
const BF = [600, 1076];
function pulmon(g, mirror) { g.save(); if (mirror) { g.translate(1080, 0); g.scale(-1, 1); }
  const P = () => { g.beginPath(); g.moveTo(490, 740); g.bezierCurveTo(370, 690, 190, 900, 165, 1250); g.bezierCurveTo(145, 1520, 200, 1650, 330, 1650); g.bezierCurveTo(430, 1650, 495, 1570, 500, 1460); g.bezierCurveTo(470, 1300, 520, 1000, 490, 740); g.closePath(); };
  g.save(); g.translate(18, 30); g.filter = blurPx(g, 26); P(); g.fillStyle = "rgba(0,0,0,.5)"; g.fill(); g.restore();
  const lg = g.createRadialGradient(290, 1010, 30, 330, 1200, 560); lg.addColorStop(0, "#ffc4c8"); lg.addColorStop(.45, "#e07c8a"); lg.addColorStop(1, "#6e2434"); P(); g.globalAlpha = .92; g.fillStyle = lg; g.fill(); g.globalAlpha = 1;
  g.save(); P(); g.clip(); const R = rng(mirror ? 8 : 9); for (let i = 0; i < 420; i++) { const x = 150 + R() * 370, y = 700 + R() * 960, r = 5 + R() * 10; g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,225,230,.16)"; g.stroke(); g.beginPath(); g.arc(x + r * .3, y + r * .3, r * .6, 0, 7); g.fillStyle = "rgba(90,20,40,.07)"; g.fill(); }
  g.beginPath(); g.moveTo(250, 1120); g.quadraticCurveTo(380, 1180, 480, 1150); g.lineWidth = 3; g.strokeStyle = "rgba(90,20,40,.4)"; g.stroke();
  const sh = g.createRadialGradient(240, 900, 60, 330, 1200, 520); sh.addColorStop(0, "rgba(255,255,255,.22)"); sh.addColorStop(.5, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(30,0,10,.35)"); g.fillStyle = sh; g.fillRect(100, 650, 500, 1050); g.restore();
  P(); g.lineWidth = 3; g.strokeStyle = "rgba(60,15,30,.8)"; g.stroke(); g.restore(); }
function viaSeg(g, pts, w, pass) { if (pass === 0) line(g, pts, w + 7, "rgba(50,25,18,.75)"); else if (pass === 1) line(g, pts, w, "#e6d6bf"); else { g.save(); g.translate(-w * .18, -w * .12); line(g, pts, w * .28, "rgba(255,255,255,.55)"); g.restore(); } }
function capaB(ctx, t, u, o = {}) { bgDark(ctx, 1100); polvo(ctx, u, 30, 11, "170,200,255");
  pulmon(ctx, false); pulmon(ctx, true);
  // diafragma
  ctx.save(); ctx.beginPath(); ctx.moveTo(120, 1700); ctx.bezierCurveTo(300, 1560, 460, 1640, 540, 1660); ctx.bezierCurveTo(620, 1640, 780, 1560, 960, 1700); ctx.lineWidth = 18; ctx.strokeStyle = "rgba(200,90,80,.75)"; ctx.lineCap = "round"; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,200,190,.5)"; ctx.stroke(); ctx.restore();
  const A = arbol(), TR = [[540, 470], [540, 1000]];
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.55)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 14; line(ctx, TR, 92, "rgba(50,25,18,.9)"); ctx.restore();
  for (const pass of [0, 1, 2]) { viaSeg(ctx, TR, 84, pass); for (const [x, y, x2, y2, w] of A) viaSeg(ctx, [[x, y], [x2, y2]], w, pass); }
  ctx.save(); for (let y = 500; y < 990; y += 30) { ctx.beginPath(); ctx.ellipse(540, y, 41, 10, 0, .1, Math.PI - .1); ctx.lineWidth = 7; ctx.strokeStyle = "rgba(150,118,90,.75)"; ctx.stroke(); ctx.beginPath(); ctx.ellipse(540, y - 3, 41, 10, 0, .3, Math.PI - .3); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.stroke(); } ctx.restore();
  for (const [x, y, x2, y2, w] of A) if (w > 30) { const n = Math.floor(Math.hypot(x2 - x, y2 - y) / 26), a = Math.atan2(y2 - y, x2 - x); for (let k = 1; k < n; k++) { const px = lerp(x, x2, k / n), py = lerp(y, y2, k / n); ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, 7, w * .48, 0, -1.3, 1.3); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(150,118,90,.7)"; ctx.stroke(); ctx.restore(); } }
  // laringe
  ctx.save(); const lg = ctx.createLinearGradient(470, 400, 610, 480); lg.addColorStop(0, "#f1e4cf"); lg.addColorStop(1, "#a88f72"); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(470, 380); ctx.lineTo(610, 380); ctx.lineTo(590, 470); ctx.quadraticCurveTo(540, 500, 490, 470); ctx.closePath(); ctx.fillStyle = lg; ctx.fill(); ctx.shadowColor = "transparent"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(50,25,18,.8)"; ctx.stroke(); ctx.restore();
  if (o.hot > 0) { ctx.save(); ctx.globalCompositeOperation = "screen"; glowDot(ctx, BF[0], BF[1], 26, "rgba(255,90,60,.9)", o.hot * (.6 + .4 * Math.sin(u * 9))); ctx.restore(); } }

// ---------------------------------------------------------------- capa C: epitelio con cilios, moco y receptores
const CA = [540, 1100];
const NERV_X = [190, 420, 650, 880];
const fibraY = (x) => 1650 + (1180 - x) / 1380 * 300;
const fibra = () => { const P = []; for (let x = 1200; x >= -240; x -= 60) P.push([x, fibraY(x) + 14 * Math.sin(x * .02)]); return P; };
const rama = (x) => [[x, 1215], [x + 14, 1360], [x - 6, 1500], [x - 50, fibraY(x - 50) + 14 * Math.sin((x - 50) * .02)]];
let _CEL = null;
function celulas() { if (_CEL) return _CEL; const c = C.createCanvas(1500, 700), g = c.getContext("2d"), R = rng(31); g.translate(210, -1080);
  const pg = g.createLinearGradient(0, 1500, 0, 1780); pg.addColorStop(0, "#7a2c40"); pg.addColorStop(1, "#3a1020"); g.fillStyle = pg; g.fillRect(-210, 1500, 1500, 300);
  for (let i = 0; i < 90; i++) { const x = -210 + R() * 1500, y = 1530 + R() * 240; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 40, y - 20, x + 80, y + 20, x + 130, y - 6); g.lineWidth = 2 + R() * 2; g.strokeStyle = "rgba(255,190,205,.12)"; g.stroke(); }
  for (let i = -3, k = 0; i < 17; i++, k++) { const x = i * 76 + 4, gob = (k % 4) === 2;
    const cg = g.createLinearGradient(x, 0, x + 70, 0); cg.addColorStop(0, "#d48aa6"); cg.addColorStop(.4, "#f0bfd2"); cg.addColorStop(1, "#b56a88");
    g.save(); g.shadowColor = "rgba(40,0,20,.5)"; g.shadowBlur = 10; g.beginPath(); g.roundRect(x, 1118, 70, 384, [16, 16, 6, 6]); g.fillStyle = cg; g.fill(); g.restore();
    g.beginPath(); g.roundRect(x, 1118, 70, 384, [16, 16, 6, 6]); g.lineWidth = 2.5; g.strokeStyle = "rgba(90,25,50,.65)"; g.stroke();
    const ny = 1370 + R() * 40, ng = g.createRadialGradient(x + 30, ny - 12, 3, x + 35, ny, 40); ng.addColorStop(0, "#b48ae0"); ng.addColorStop(1, "#4a2878"); g.beginPath(); g.ellipse(x + 35, ny, 22, 38, 0, 0, 7); g.fillStyle = ng; g.fill(); g.beginPath(); g.arc(x + 40, ny - 6, 5, 0, 7); g.fillStyle = "#2a1048"; g.fill();
    for (let j = 0; j < 14; j++) { g.beginPath(); g.arc(x + 8 + R() * 54, 1150 + R() * 340, 1.5 + R() * 2, 0, 7); g.fillStyle = "rgba(120,40,80,.25)"; g.fill(); }
    if (gob) { const gg = g.createRadialGradient(x + 28, 1200, 6, x + 35, 1215, 60); gg.addColorStop(0, "#ffffff"); gg.addColorStop(1, "#a9c6e6"); g.beginPath(); g.ellipse(x + 35, 1218, 30, 74, 0, 0, 7); g.fillStyle = gg; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(60,80,120,.5)"; g.stroke();
      for (let j = 0; j < 9; j++) { g.beginPath(); g.arc(x + 22 + R() * 26, 1170 + R() * 90, 4 + R() * 4, 0, 7); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); } } }
  g.beginPath(); g.moveTo(-210, 1506); g.lineTo(1290, 1506); g.lineWidth = 7; g.strokeStyle = "rgba(245,205,160,.8)"; g.stroke();
  return (_CEL = c); }
function capaC(ctx, t, u, o = {}) {
  const lg = ctx.createLinearGradient(0, -400, 0, 1050); lg.addColorStop(0, "#0b111c"); lg.addColorStop(1, "#22324a"); ctx.fillStyle = lg; ctx.fillRect(-900, -1600, 2900, 2680); ctx.fillStyle = "#3a1020"; ctx.fillRect(-900, 1500, 2900, 1600);
  { const R = rng(17); ctx.save(); ctx.globalCompositeOperation = "screen"; for (let i = 0; i < 40; i++) { const x = (R() * 1400 + u * (20 + R() * 40)) % 1400 - 160, y = -300 + R() * 1150 + 20 * Math.sin(u + i), r = 3 + R() * 9; glowDot(ctx, x, y, r, "rgba(170,200,255,.35)", .5); } ctx.restore(); }
  ctx.drawImage(celulas(), -210, 1080);
  // nervios y receptores
  const F = fibra(); nerve(ctx, F, 16, 1); for (const x of NERV_X) nerve(ctx, rama(x), 7, 1);
  for (const [i, x] of NERV_X.entries()) { const hot = (o.irr || 0) * (i === 2 || i === 1 ? 1 : .55), pul = .6 + .4 * Math.sin(u * 10 + i);
    ctx.save(); ctx.globalCompositeOperation = "screen"; glowDot(ctx, x, 1215, 10 + 10 * hot * pul, hot > .05 ? `rgba(255,${Math.round(lerp(220, 70, hot))},60,.95)` : "rgba(255,225,150,.8)", .7 + .3 * hot); ctx.restore(); }
  if (o.sig > 0) for (const [i, x] of NERV_X.entries()) { const P = [...rama(x), ...F.filter(([fx]) => fx < x - 60)]; impulses(ctx, P, u + i * .2, 3, .45, o.sig, "rgba(255,90,50,.95)"); }
  // cilios: latido en onda (metacronal)
  for (const back of [1, 0]) for (let x = -230 + back * 5; x < 1310; x += 9) { const ph = u * 7.5 - x * .045, a = -Math.PI / 2 + .5 * Math.sin(ph) + (o.blast || 0) * -.6, L = 96 + 6 * Math.sin(x * .7);
    const bx = x, by = 1120, tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L, cx = bx + Math.cos(a - .35 * Math.cos(ph)) * L * .55, cy = by + Math.sin(a - .35 * Math.cos(ph)) * L * .55;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(cx, cy, tx, ty); ctx.lineCap = "round"; ctx.lineWidth = back ? 3 : 3.6; ctx.strokeStyle = back ? "rgba(200,150,180,.45)" : "rgba(250,225,238,.9)"; ctx.stroke(); }
  // moco: capa de gel que avanza como escalera
  const my = (x) => 925 + 16 * Math.sin(x * .011 + u * .9) - (o.blast || 0) * 300;
  ctx.save(); ctx.beginPath(); ctx.moveTo(-240, 1060); for (let x = -240; x <= 1320; x += 20) ctx.lineTo(x, my(x)); ctx.lineTo(1320, 1060); ctx.closePath();
  const mg = ctx.createLinearGradient(0, 880, 0, 1060); mg.addColorStop(0, "rgba(220,235,150,.75)"); mg.addColorStop(1, "rgba(170,200,100,.35)"); ctx.fillStyle = mg; ctx.globalAlpha = 1 - .7 * (o.blast || 0); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = "rgba(250,255,210,.8)"; ctx.stroke(); ctx.clip();
  const R = rng(19); for (let i = 0; i < 46; i++) { const x = ((R() * 1560 + u * 55) % 1560) - 240, y = 950 + R() * 100, r = 3 + R() * 8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = R() < .5 ? "rgba(110,90,40,.5)" : "rgba(255,255,255,.45)"; ctx.fill(); } ctx.restore();
  if (o.extra) o.extra(ctx); }

// ---------------------------------------------------------------- zoom extremo continuo: ella (A) → vías (B) → epitelio (C)
const KB = 14, KC = 12, FA = [540 + 60 * .95, 1080 + 410 * .95], BA = [540, 1030];
function capas(ctx, t, u, lz, o = {}) {
  const sA = Math.exp(lz), sB = sA / KB, sC = sB / KC;
  const aA = mix([540, 1100], FA, eIO(clamp(lz / Math.log(2.5)))), aB = mix(BA, BF, eIO(clamp((lz - Math.log(17)) / (Math.log(70) - Math.log(17)))));
  const cB = [C0[0] + (FA[0] - aA[0]) * sA, C0[1] + (FA[1] - aA[1]) * sA], scrB = (p) => [cB[0] + (p[0] - aB[0]) * sB, cB[1] + (p[1] - aB[1]) * sB];
  const cC = scrB(BF), aC = [CA[0] + (o.pan ? o.pan[0] : 0), CA[1] + (o.pan ? o.pan[1] : 0)], scrC = (p) => [cC[0] + (p[0] - aC[0]) * sC, cC[1] + (p[1] - aC[1]) * sC];
  const lay = (s, a, c, fn) => { ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(s, s); ctx.translate(-a[0], -a[1]); fn(); ctx.restore(); };
  const win = (c, r, aIn, fn) => { if (r <= 3 || aIn <= 0) return; ctx.save(); ctx.globalAlpha = aIn; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 7); ctx.clip(); fn();
      const g = ctx.createRadialGradient(c[0], c[1], r * .78, c[0], c[1], r); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.6)"); ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); ctx.restore();
      ctx.save(); ctx.globalAlpha = aIn * (1 - ss(1000, 1400, r)); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(200,235,255,.95)"; ctx.shadowColor = "rgba(110,200,255,1)"; ctx.shadowBlur = 34; ctx.stroke(); ctx.restore(); };
  const dist = (c) => Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - c[0], y - c[1])));
  const rB = 1300 * sB, rC = 1300 * sC, coverB = rB > dist(cB), coverC = rC > dist(cC);
  if (!coverB) lay(sA, aA, C0, () => o.A(ctx));
  if (!coverC) { const f = () => lay(sB, aB, cB, () => capaB(ctx, t, u, o)); if (coverB) f(); else win(cB, rB, ss(.05, .1, sB), f); }
  if (sC > .04) { const f = () => lay(sC, aC, cC, () => capaC(ctx, t, u, o)); if (coverC) f(); else win(cC, rC, ss(.04, .08, sC), f); }
  return { sA, sB, sC, scrB, scrC }; }
function estelas(ctx, u, a) { if (a <= .02) return; const R = rng(Math.floor(u * 30)); ctx.save(); ctx.globalAlpha = Math.min(.8, a); ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 40; i++) { const ang = R() * 7, r0 = 220 + R() * 500, r1 = r0 + 200 + R() * 500; line(ctx, [[C0[0] + Math.cos(ang) * r0, C0[1] + Math.sin(ang) * r0], [C0[0] + Math.cos(ang) * r1, C0[1] + Math.sin(ang) * r1]], 2 + R() * 4, "rgba(220,240,255,.5)"); } ctx.restore(); }

// ---------------------------------------------------------------- escenas
const HOOK = (ctx, t, u, S) => { // 3 planos: tose en la sala → tos en primer plano → noche, mano en el pecho
  const cuts = [1.3, 2.6], shot = cuts.filter((c) => u >= c).length;
  if (shot === 0) { sala(ctx, u); const c = tosP(u, [.45, .9], .35); sombraSuelo(ctx, 560, 1830, 380, .5); const m = ellaTos(ctx, 540, 1060, .95, u, c, { fist: true }); tosNube(ctx, m[0], m[1], .7, clamp((u - .9) / .5)); }
  else if (shot === 1) { bgToon(ctx, "#7a2432", "#1a0810", 540, 1100); rayos(ctx, u, 540, 1100, "255,200,170", .14, 12, -1.57, 6.2); const c = tosP(u, [1.62], .55); const m = ellaTos(ctx, 540, 900, 1.9, u, c, { fist: true, brows: [34, 34] }); tosNube(ctx, m[0], m[1], 1.5, clamp((u - 1.62) / .75)); }
  else { cuarto(ctx, u); sombraSuelo(ctx, 560, 1830, 380, .5); ellaTos(ctx, 540, 1080, .95, u, 0, { chest: true, look: [0, .9], mouth: "flat" }); anilloPecho(ctx, FA[0], FA[1], ss(3.1, 3.4, u), u); }
  flash(ctx, u, cuts); };
const ZLZ = [[0, 0], [.9, 0], [3.0, Math.log(KB)], [4.7, Math.log(17)], [6.2, Math.log(KB * KC)], [14, Math.log(KB * KC * 1.15)]];
const capaAZ = (u) => (ctx) => { cuarto(ctx, u); sombraSuelo(ctx, 560, 1830, 380, .5); ellaTos(ctx, 540, 1080, .95, u, 0, { chest: true, look: [0, .9], mouth: "flat" }); anilloPecho(ctx, FA[0], FA[1], 1 - ss(.6, 1.2, u), u); };
const virusEnC = (u) => (g) => { // el virus baja, aterriza en el moco y patea los cilios
  for (const [x0, ph, s0] of [[210, .5, .42], [900, .9, .38]]) { const p = clamp((u - 8.6 - ph) / 1.4); if (p <= 0) continue; g.save(); g.filter = blurPx(g, 2); virusV(g, lerp(x0 + 80, x0, p), lerp(-200, 880, eOut(p)) + 6 * Math.sin(u * 5), s0, u, { mouth: "smug", look: [.3, .6] }); g.restore(); }
  const p = clamp((u - 8.3) / 1.2); if (p <= 0) return; const land = u > 9.5, hop = land ? Math.abs(Math.sin((u - 9.5) * 7)) * 40 * ss(9.9, 10.2, u) : 0;
  virusV(g, lerp(700, 600, p), lerp(-260, 800, eOut(p)) - hop, .95, u, { mouth: land && u > 9.9 ? "open" : "smug", look: land ? [-.2, .8] : [-.3, .5], rot: land ? .15 * Math.sin(u * 7) : 0 });
  if (u > 10.2) { g.save(); g.globalAlpha = ss(10.2, 10.4, u) * (.5 + .5 * Math.sin(u * 14)); for (let k = 0; k < 6; k++) { const a = Math.PI * .15 + k * Math.PI * .14; line(g, [[600 + Math.cos(a) * 150, 1000 + Math.sin(a) * 60], [600 + Math.cos(a) * 210, 1000 + Math.sin(a) * 90]], 8, "#ffe14a"); } g.restore(); } };
const ZOOM = (ctx, t, u, S) => { const lz = keyed(ZLZ, u), v = (keyed(ZLZ, u + .04) - lz) / .04;
  const o = { A: capaAZ(u), irr: ss(10.3, 11.0, u), sig: ss(11.6, 12.0, u), hot: 0, extra: virusEnC(u), pan: [0, 260 * eIO(clamp((u - 12) / 2))] };
  const { scrB, scrC, sB, sC } = capas(ctx, t, u, lz, o); estelas(ctx, u, v * .35);
  const aB = ss(3.2, 3.6, u) * (1 - ss(4.6, 4.9, u)); if (aB > 0) { callout(ctx, ...scrB([540, 720]), 860, 620, "tráquea", aB); callout(ctx, ...scrB([660, 1150]), 880, 1500, "bronquio", aB); callout(ctx, ...scrB([290, 1350]), 120, 1600, "pulmón", aB, "#ffb0b8"); }
  const aC = ss(6.3, 6.7, u) * (1 - ss(8.4, 8.7, u)); if (aC > 0) { callout(ctx, ...scrC([300, 990]), 120, 620, "moco", aC, "#dff0a0"); callout(ctx, ...scrC([780, 1070]), 900, 660, "cilios", aC, "#f6d6e6"); callout(ctx, ...scrC([346, 1380]), 120, 1720, "célula ciliada", aC, "#e0b8f0"); }
  const aR = ss(11.0, 11.4, u); if (aR > 0) callout(ctx, ...scrC([650, 1215]), 900, 1640, "receptor nervioso", aR, "#ff8a6a"); };
const SENAL = (ctx, t, u, S) => { bgDark(ctx, 1000); polvo(ctx, u, 30, 7, "170,200,255"); // la alarma sube por el nervio vago hasta el bulbo raquídeo
  ctx.save(); ctx.translate(540, 1370); ctx.scale(.4, .4); ctx.translate(-540, -1100); capaB(ctx, t, u, { hot: 1 }); ctx.restore();
  const bx = 520, by = 720, bs = .6; brainAt(ctx, S, bx, by, bs); const st = brainPt(bx, by, bs, BR.stem);
  const B0 = [540 + (BF[0] - 540) * .4, 1370 + (BF[1] - 1100) * .4], VAG = spline([B0, [640, 1260], [668, 1150], [650, 1060], st], 10), EF = spline([st, [470, 1080], [410, 1320], [430, 1596]], 10);
  nerve(ctx, VAG, 9, ss(0, .4, u)); impulses(ctx, VAG, u, 4, .7, ss(.3, .5, u) * (1 - ss(2.6, 3.0, u)), "rgba(255,90,50,.95)");
  const arr = ss(1.5, 1.9, u); if (arr > 0) { ctx.save(); ctx.globalCompositeOperation = "screen"; glowDot(ctx, st[0], st[1], 22 + 8 * Math.sin(u * 12), "rgba(255,90,50,.95)", arr); ctx.restore(); }
  nerve(ctx, EF, 8, ss(2.2, 2.5, u)); impulses(ctx, EF, u, 4, .8, ss(2.4, 2.6, u), "rgba(255,220,80,.95)");
  callout(ctx, 655, 1170, 900, 1240, "nervio vago", ss(.4, .8, u), "#d9c07a");
  callout(ctx, st[0], st[1], 900, 960, "bulbo raquídeo", ss(1.6, 2.0, u), "#ff8a6a");
  callout(ctx, 430, 1596, 120, 1720, "diafragma", ss(2.6, 3.0, u), "#f2a89a"); };
const BOTON = (ctx, t, u, S) => { bgToon(ctx, "#3d2c40", "#110b14", 540, 1050); bokeh(ctx, t, 12, 13); const pr = eOut(clamp((u - .95) / .15)) * (1 - ss(2.4, 2.8, u) * .0), al = ss(.95, 1.05, u);
  for (const [x, y, w, h, k] of [[80, 560, 280, 200, 0], [400, 520, 280, 200, 1], [720, 560, 280, 200, 2]]) { ctx.save(); ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fillStyle = "#14202a"; ctx.fill(); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, h - 20, 10); ctx.clip(); ctx.fillStyle = al ? "#3a0d10" : "#0d2a2a"; ctx.fillRect(x, y, w, h);
    const P = []; for (let i = 0; i <= 40; i++) { const xx = x + 10 + i / 40 * (w - 20), q = i / 40 * 6 + u * (al ? 9 : 3) + k; P.push([xx, y + h / 2 + Math.sin(q * 2) * (al ? 50 : 18) * (k === 1 ? 1 : .7)]); } line(ctx, P, 4, al ? "#ff5a4a" : "#5ef0c8"); ctx.restore(); ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = "#0a0e12"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.stroke(); ctx.restore(); }
  const hand = u < .95 ? [300 + 10 * Math.sin(u * 4), 60 - 60 * ss(.5, .9, u)] : mix([300, 0], [330, 250], pr);
  cerebroToon(ctx, 470, 1130, 1.05, u, { mouth: u < .5 ? "o" : "yell", brow: u < .5 ? 0 : -1, look: u < .5 ? [.2, -.5] : [.6, .5], hand, bob: u > .95 ? 6 * Math.sin(u * 30) * (1 - ss(1.1, 1.6, u)) : undefined });
  const dg = ctx.createLinearGradient(0, 1440, 0, 1920); dg.addColorStop(0, "#5a606c"); dg.addColorStop(.1, "#2c3038"); dg.addColorStop(1, "#0e1014"); ctx.save(); ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(40, 1450, 1000, 520, 26); ctx.fillStyle = dg; ctx.fill(); ctx.restore();
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(130 + i * 70, 1560, 16, 0, 7); ctx.fillStyle = ["#5ef0c8", "#ffd35a", "#ff5a4a", "#9fc3ff", "#5ef0c8", "#ffd35a"][i]; ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(u * 4 + i)); ctx.fill(); ctx.globalAlpha = 1; }
  boton(ctx, 820, 1440, 1.1, pr, u);
  if (al > 0) { ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = al * (.25 + .2 * Math.sin(u * 12)); const rg = ctx.createRadialGradient(540, 300, 50, 540, 900, 1300); rg.addColorStop(0, "rgba(255,40,30,1)"); rg.addColorStop(1, "rgba(255,40,30,0)"); ctx.fillStyle = rg; ctx.fillRect(-400, -400, 1900, 2700); ctx.restore(); rayos(ctx, u, 540, 300, "255,80,60", .16 * al, 8, 1.57 + u * 2, 1.2); }
  flash(ctx, u, [1.0]); };
const TLZ = [[0, Math.log(KB * KC * 1.15)], [1.35, 0]];
const TOS = (ctx, t, u, S) => { const c = tosP(u, [1.45], .7), lz = keyed(TLZ, u), v = Math.abs(keyed(TLZ, u + .04) - lz) / .04;
  const VX = [[860, 760], [960, 1080], [780, 1300]], tOut = 1.5, nz = (mx, my, s2) => [mx + 324 * s2, my - 106 * s2];
  const mv = eOut(clamp((u - 2.5) / .5)), mx = lerp(-340, 190, mv), my = 1600, s2 = 1.05, [nxp, nyp] = nz(mx, my, s2);
  const A = (g) => { cuarto(g, u); sombraSuelo(g, 560, 1830, 380, .5); const m = ellaTos(g, 540, 1080, .95, u, c, { fist: u < 3.0, chest: u >= 3.0, look: u > 3.2 ? [0, 0] : [.4, .2], mouth: u > 3.2 ? "smile" : "flat", brows: u > 3.2 ? [6, 6] : [26, 26], tilt: u > 3.2 ? [0, 0] : [.38, .38] });
    tosNube(g, m[0], m[1], .8, clamp((u - 1.45) / .8));
    for (const [i, [tx, ty]] of VX.entries()) { const p = eOut(clamp((u - tOut - i * .06) / .55)); if (p <= 0) continue; const ts = 3.05 + i * .32, q = clamp((u - ts) / .45); if (q >= 1) continue;
      const x = lerp(lerp(m[0], tx, p), nxp, q * q), y = lerp(lerp(m[1], ty, p), nyp, q * q); virusV(g, x, y, lerp(.25, .5 + i * .05, p) * (1 - .85 * q), u + i, { mouth: "o", dizzy: q === 0 && p > .9, rot: u * (6 - 4 * p) + i, brow: 0 }); }
    if (mv > 0) { if (u > 2.9 && u < 4.4) { g.save(); g.globalAlpha = .6 * ss(2.9, 3.1, u) * (1 - ss(4.1, 4.4, u)); for (let k = 0; k < 9; k++) { const ph = (u * 2.2 + k / 9) % 1, a = -.7 + (k % 3 - 1) * .25, r = lerp(260, 20, ph); line(g, [[nxp + Math.cos(a) * r, nyp + Math.sin(a) * r], [nxp + Math.cos(a) * (r + 60), nyp + Math.sin(a) * (r + 60)]], 6, "rgba(220,245,255,.8)"); } g.restore(); }
      sombraSuelo(g, mx + 20, my + 100, 140, .45); macrofago(g, mx, my, s2, u, { mouth: u > 3.0 && u < 4.4 ? "open" : "smile" }); } };
  if (lz > .01) { capas(ctx, t, u, lz, { A, irr: 1, sig: 0, blast: ss(0, .7, u), extra: (g) => { const b = ss(0, .8, u); virusV(g, 600, 800 - 1500 * b * b, .95, u, { mouth: "o", rot: u * 8 }); } }); estelas(ctx, u, v * .3); }
  else A(ctx); };
// ================================================================ montaje
const SCN = [HOOK, ZOOM, SENAL, BOTON, TOS];
const CAM = [
  (u) => { const cuts = [0, 1.3, 2.6], sh = cuts.filter((c) => u >= c).length - 1; let c = [540, 1100, 1.0];
    if (sh === 0) c = mix([540, 1100, 1.0], [560, 1150, 1.08], eIO(clamp(u / 1.3)));
    if (sh === 2) c = mix([560, 1160, 1.06], [540, 1100, 1.0], eIO(clamp((u - 2.6) / 1.4)));
    c[2] += punch(u, cuts[sh], .4, .12) + punch(u, .45, .3, .05) + punch(u, .9, .3, .05) + punch(u, 1.62, .35, .1); return c; },
  (u) => [540, 1100, 1],
  (u) => mix([540, 1100, 1.0], [560, 1040, 1.07], eIO(clamp(u / 4))),
  (u) => { const c = mix([500, 1150, 1.0], [600, 1250, 1.1], eIO(clamp(u / .9))); c[2] += punch(u, 1.0, .5, .14); return mix(c, [540, 1100, 1.0], eIO(clamp((u - 1.6) / 1.4))); },
  (u) => u < 1.35 ? [540, 1100, 1] : [540, 1100, 1 + punch(u, 1.45, .45, .1) + .05 * eIO(clamp((u - 2.0) / 3))],
];
const TRANS = [null, "cut", "zoom", "whip", "zoom"];
function subtitulos(ctx, t) { // estilo barbudo: arriba, mayúsculas, palabra a palabra, palabra clave en verde lima
  let c = null; for (const ch of SUBS) if (t >= ch.s - .05) c = ch; if (!c || t > DUR - .5) return;
  const g = ctx.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, "rgba(0,0,0,.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470);
  ctx.save(); { const pp = eBack(clamp((t - c.s + .05) / .18)), sc = lerp(.86, 1, pp); ctx.translate(540, 250); ctx.scale(sc, sc); ctx.translate(-540, -250); ctx.globalAlpha = clamp(pp * 1.5); }
  ctx.font = "64px PopX"; const sp = 18, lines = [[]]; let lw = 0;
  for (const w of c.words) { const ww = ctx.measureText(w.w).width + (w.k ? 24 : 0); if (lw + ww > 920 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...w, ww }); lw += ww + sp; }
  lines.forEach((L2, li) => { const tot = L2.reduce((a, w) => a + w.ww, 0) + sp * (L2.length - 1); let x = 540 - tot / 2; const y = 210 + li * 88;
    for (const w of L2) { const said = t >= w.s - .03;
      if (w.k) { ctx.beginPath(); ctx.roundRect(x, y - 4, w.ww, 80, 10); ctx.fillStyle = said ? "#aef04e" : "rgba(174,240,78,.45)"; ctx.fill(); }
      ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.shadowColor = w.k ? "transparent" : "rgba(0,0,0,.6)"; ctx.shadowBlur = 8;
      ctx.fillStyle = w.k ? "#14210a" : (said ? "#ffffff" : "rgba(255,255,255,.45)"); ctx.fillText(w.w, x + (w.k ? 12 : 0), y + 2); ctx.shadowBlur = 0; x += w.ww + sp; } });
  ctx.restore();
}
const SPEC = {
  name: "tos", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const body = makeBody(), bodyLit = C.createCanvas(body.width, body.height), bl = bodyLit.getContext("2d"); bl.drawImage(body, 0, 0); bl.globalCompositeOperation = "source-atop"; bl.fillStyle = "rgba(255,170,60,.55)"; bl.fillRect(0, 0, body.width, body.height);
    const brain = makeBrain(), brainGrey = C.createCanvas(brain.width, brain.height), bgc = brainGrey.getContext("2d"); bgc.filter = "grayscale(1) brightness(.8)"; bgc.drawImage(brain, 0, 0);
    return { off, off2: C.createCanvas(W, H), post: C.createCanvas(W, H), bloom: C.createCanvas(270, 480), grain, brain, brainGrey, body, bodyLit };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const toon = (kk) => [0, 1, 3, 5, 6, 8, 9].includes(kk);
    const draw = (c, kk, uu) => { TNOW = uu; const cam = CAM[kk](uu), z = cam[2], F = [cam[0], cam[1]]; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#111113"; c.fillRect(0, 0, W, H); c.translate(540, 1100); c.scale(z, z); c.translate(-F[0], -F[1]); SCN[kk](c, START[kk] + uu, uu, S); c.restore();
      { // pase de luz y grano en todas las escenas (cartoon realista + lámina)
        c.save(); c.globalCompositeOperation = "soft-light"; const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, "rgba(255,255,255,.35)"); lg.addColorStop(.5, "rgba(128,128,128,0)"); lg.addColorStop(1, "rgba(0,0,0,.5)"); c.fillStyle = lg; c.fillRect(0, 0, W, H); c.restore();
        c.save(); c.globalAlpha = .07; c.globalCompositeOperation = "overlay"; c.drawImage(S.grain, -((i * 37) % 256), -((i * 91) % 256)); c.restore(); } postVar(c, S); };
    const TT = TRANS[k], TD = TT === "whip" ? .42 : TT === "zoom" || TT === "glitch" ? .55 : .7;
    if (k > 0 && u < TD && TT !== "cut") { const p = eIO(u / TD), oa = S.off.getContext("2d"), ob = S.off2.getContext("2d"); draw(oa, k - 1, LEN(k - 1) + u); draw(ob, k, u);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      if (transExtra(ctx, TT, p, S, u)) {}
      else       if (TT === "whip") { const off = p * W, bl = Math.sin(p * Math.PI) * 90; // barrido con desenfoque de movimiento
        for (const [img, x0] of [[S.off, -off], [S.off2, W - off]]) { ctx.drawImage(img, x0, 0); for (let j = 1; j <= 5; j++) { ctx.save(); ctx.globalAlpha = .22; ctx.drawImage(img, x0 + j * bl / 5, 0); ctx.drawImage(img, x0 - j * bl / 5, 0); ctx.restore(); } } }
      else if (TT === "zoom") { // la escena anterior atraviesa la cámara y la nueva llega desde atrás, con desenfoque radial
        for (let j = 0; j < 5; j++) { const sc = 1 + p * (.5 + j * .08); ctx.save(); ctx.globalAlpha = (1 - p) * (j ? .2 : 1); ctx.translate(540, 1100); ctx.scale(sc, sc); ctx.translate(-540, -1100); ctx.drawImage(S.off, 0, 0); ctx.restore(); }
        for (let j = 0; j < 4; j++) { const sc = lerp(.82, 1, p) * (1 + j * .03 * (1 - p)); ctx.save(); ctx.globalAlpha = p * (j ? .25 : 1); ctx.translate(540, 1100); ctx.scale(sc, sc); ctx.translate(-540, -1100); ctx.drawImage(S.off2, 0, 0); ctx.restore(); }
        ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = .5 * Math.sin(p * Math.PI); const fg = ctx.createRadialGradient(540, 1100, 0, 540, 1100, 900); fg.addColorStop(0, "#ffffff"); fg.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      else { ctx.drawImage(S.off, 0, 0); ctx.save(); ctx.globalAlpha = p; ctx.drawImage(S.off2, 0, 0); ctx.restore(); // fundido con destello de luz cálida
        const lx = lerp(-300, 1400, p); ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = Math.sin(p * Math.PI) * .85; for (const [dx, col, r] of [[0, "255,150,80", 700], [-250, "255,90,140", 500], [200, "255,230,170", 400]]) { const lg = ctx.createRadialGradient(lx + dx, 900 + dx * .4, 0, lx + dx, 900 + dx * .4, r); lg.addColorStop(0, `rgba(${col},.9)`); lg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); } ctx.restore(); } }
    else draw(ctx, k, u);
    if (t > DUR - .8) { const p = eIO((t - (DUR - .8)) / .8), oc = S.off.getContext("2d"); draw(oc, 0, 0); ctx.save(); ctx.globalAlpha = p; ctx.drawImage(S.off, 0, 0); ctx.restore(); }
    ctx.save(); const vg = ctx.createRadialGradient(540, 1000, 420, 540, 1000, 1250); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(.7, "rgba(0,0,0,.2)"); vg.addColorStop(1, "rgba(0,0,0,.6)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    subtitulos(ctx, t);
  },
};

if (process.argv[2] === "jpg") {
  const fs = await import("node:fs"); const a = +process.argv[3], b = +process.argv[4];
  fs.mkdirSync(path.join(HERE, `out/f${VAR}`), { recursive: true });
  const c = C.createCanvas(W, H), ctx = c.getContext("2d"), S = await SPEC.setup(ctx);
  for (let i = a; i < b; i++) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#111113"; ctx.fillRect(0, 0, W, H); SPEC.frame(ctx, i / FPS, i, S);
    fs.writeFileSync(path.join(HERE, `out/f${VAR}/${String(i).padStart(4, "0")}.jpg`), c.toBuffer("image/jpeg", 93)); }
} else if (process.argv[2] === "virus") { const c = C.createCanvas(1080, 1920), g = c.getContext("2d"); bgDark(g, 900);
  virusV(g, 540, 620, 2.6, 1.2, { mouth: "open", look: [.2, .3] }); virusV(g, 280, 1420, 1.5, 2.5, { mouth: "smug", look: [.5, .2] }); virusV(g, 800, 1420, 1.5, 3.7, { mouth: "o", dizzy: 1 });
  (await import("node:fs")).writeFileSync(path.join(HERE, "out/virus.png"), c.toBuffer("image/png")); } else run(SPEC);
