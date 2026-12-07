// diarrea.mjs — "¿Por qué te da diarrea cuando estás nervioso?" (57,8 s de narración, voz "Dan").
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
const FPS = 30, DUR = 48.8;
const START = [0, 6.0, 11.0, 14.3, 22.55, 30.6, 35.5, 40.6, 42.65], LEN = (k) => (START[k + 1] ?? DUR) - START[k];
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

// ================================================================ escenas
const ELLA = (ctx, x, y, s, o = {}) => ella(ctx, x, y, s, { hair: "#3b2420", shirt: "#e8604c", shirtS: "#c64a3a", ...o });
const HOOK = (ctx, t, u, S) => { // 4 planos: prende el aire → 5 minutos → tiembla → cobija
  const cuts = [1.7, 3.3, 4.9], shot = cuts.filter((c) => u >= c).length, v = u - [0, ...cuts][shot];
  if (shot === 0) { bgToon(ctx, "#7a4a24", "#1a0c06", 540, 1100); bokeh(ctx, t, 14, 3); aireAC(ctx, 720, 560, .8, u, ss(1.2, 1.4, u));
    ELLA(ctx, 470, 1030, .9, { t: u, look: [.7, -.6], brows: [12, 12], mouth: "smile" });
    brazo(ctx, 470 + 250 * .9, 1030 + 440 * .9, 860, 1120 - 60 * ss(.4, 1, u), "#e8604c"); control(ctx, 870, 1040 - 60 * ss(.4, 1, u), .9, -.5, ss(1.1, 1.3, u)); }
  else if (shot === 1) { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 5); reloj(ctx, 540, 1080, 1.35, v * 18);
    frost(ctx, ss(0, 1.6, v) * .7, u); speedLines(ctx, u, .25, 600, 1600, 1); }
  else if (shot === 2) { bgToon(ctx, "#3a6a8a", "#06121c", 540, 1100); nieve(ctx, u, 1, 5); const [sx, sy] = shake(u * 1.6, 7);
    ELLA(ctx, 540 + sx, 1150 + sy, 1.45, { t: u, look: [0, 0], wide: true, brows: [30, 30], tilt: [.3, .3], mouth: "clench" }); narizFria(ctx, 540 + sx, 1150 + sy, 1.45, 1); frost(ctx, 1, u); }
  else { bgToon(ctx, "#3d2c40", "#110b14", 540, 1100); bokeh(ctx, t, 14, 7); const p = eBack(clamp(v / .45)), [sx] = shake(u, 3);
    ELLA(ctx, 540 + sx, 1080, 1.0, { t: u, look: [0, -.2], brows: [14, 14], tilt: [.2, .2], lid: .25, mouth: "flat" }); narizFria(ctx, 540 + sx, 1080, 1.0, 1);
    ctx.save(); ctx.translate(540, 1080 + (1 - p) * 900); burrito(ctx, 0, 0, 1.05, u); ctx.restore(); frost(ctx, .5, u); }
  flash(ctx, u, cuts); };
const OFICINA = (ctx, t, u, S) => { const fz = ss(3.8, 3.95, u); // oficina helada → congelador
  if (fz < 1) { bgToon(ctx, "#2e4a62", "#081018", 540, 1100); ink(ctx, () => { ctx.beginPath(); ctx.roundRect(120, 520, 260, 180, 10); }, "#6a7a8a", 6);
    aireAC(ctx, 760, 560, .7, u, 1); nieve(ctx, u, ss(.5, 2, u) * .8, 8, 40);
    const [sx, sy] = shake(u * 1.4, 2 + 3 * ss(1.5, 3, u)); ELLA(ctx, 360 + sx, 1050 + sy, .78, { t: u, look: [.6, -.5], brows: [22, 22], tilt: [.28, .28], mouth: ss(1.7, 2, u) ? "clench" : "flat" }); narizFria(ctx, 360 + sx, 1050 + sy, .78, ss(1, 2.5, u));
    escritorio(ctx, u, ss(.6, 2.2, u)); brazo(ctx, 360 + 230 * .78, 1050 + 440 * .78, 520, 1430, "#e8604c"); brazo(ctx, 360 - 230 * .78, 1050 + 440 * .78, 230, 1440, "#e8604c");
    if (u > 2.4) for (let i = 0; i < 3; i++) { const ph = (u * .9 + i / 3) % 1; puff(ctx, 400 + ph * 90, 1180 - ph * 120, .3 + ph * .4, .5 * Math.sin(ph * Math.PI), "#e8f4ff"); }
    frost(ctx, ss(1.5, 3.5, u) * .7, u); }
  if (fz > 0) { congelador(ctx, u, 1); const [sx, sy] = shake(u * 1.6, 5);
    ELLA(ctx, 540 + sx, 1060 + sy, .92, { t: u, look: [0, 0], wide: true, brows: [30, 30], tilt: [.32, .32], mouth: "clench" }); narizFria(ctx, 540 + sx, 1060 + sy, .92, 1);
    ctx.save(); ctx.globalAlpha = .35; ink(ctx, () => { ctx.beginPath(); ctx.roundRect(240, 780, 600, 940, 40); }, "#cfeeff", 6); ctx.restore(); // bloque de hielo
    ctx.beginPath(); ctx.moveTo(290, 820); ctx.lineTo(380, 820); ctx.moveTo(290, 860); ctx.lineTo(330, 860); ctx.lineWidth = 12; ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineCap = "round"; ctx.stroke(); frost(ctx, 1, u); }
  flash(ctx, u, [3.85]); };
const NOEXAG = (ctx, t, u, S) => { bgToon(ctx, "#5e2150", "#140812", 540, 1100); bokeh(ctx, t, 16, 11);
  const nod = Math.sin(clamp(u / .8) * Math.PI * 2) * 10, mic = eBack(clamp((u - 1.7) / .5));
  ELLA(ctx, 400, 1020 + nod, .9, { t: u, look: [mic ? .8 : 0, mic ? .2 : 0], brows: [18, 18], tilt: [-.05, -.05], mouth: "smile" }); burrito(ctx, 400, 1020 + nod, .95, u, "#b98aff", "rgba(255,255,255,.2)");
  if (mic > 0) { halo(ctx, 830, 1330, 260 * mic, "rgba(160,220,255,.4)"); microscopio(ctx, 830, 1330 + (1 - mic) * 700, .95, .05); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + u; if (mic <= 0) continue; ctx.save(); ctx.globalAlpha = mic * (.5 + .5 * Math.sin(u * 6 + i)); ctx.translate(830 + Math.cos(a) * 220, 1200 + Math.sin(a) * 200); ink(ctx, () => { ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 9 : 22, an = k * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); }, "#ffe14a", 3); ctx.restore(); } };
const MUSCULO = (ctx, t, u, S) => { bgDark(ctx, 1050); const bs = .64, Y0 = 560, bW = 520 * bs;
  const bodies = [{ x: 280, wk: .7, heat: .55, lab: "mujer" }, { x: 800, wk: 1.25, heat: 1, lab: "hombre" }];
  for (const [i, B] of bodies.entries()) { const bx = B.x - bW / 2 * (i ? 1.08 : 1), a = ss(.1 + i * .2, .5 + i * .2, u), hot = ss(5.4, 6.2, u);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(bx, Y0); ctx.scale(bs * (i ? 1.08 : 1), bs * (i ? 1.04 : .98)); ctx.drawImage(S.body, 0, 0); if (hot > 0) { ctx.globalAlpha = a * hot * B.heat * .8; ctx.drawImage(S.bodyLit, 0, 0); } ctx.restore();
    musculo(ctx, bx, Y0, bs * (i ? 1.08 : 1), B.wk, ss(1.7, 2.4, u) * a);
    if (hot > 0) { ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, B.x, Y0 + 420 * bs, 110 * B.heat, "rgba(255,130,40,.35)", hot * B.heat); ctx.restore(); calorOlas(ctx, B.x, Y0 + 40, 300, u, hot * B.heat, i ? 7 : 3); }
    callout(ctx, B.x, Y0 + 140 * bs, i ? 960 : 110, 560, B.lab, a, i ? AZUL : ROSA); }
  readout(ctx, 90, 1530, "MASA MUSCULAR", "menor", "en promedio", ss(2.2, 2.7, u) * (1 - ss(5.2, 5.6, u)), ROSA);
  readout(ctx, 90, 1530, "CALOR EN REPOSO", "menor", "", ss(5.6, 6.0, u), AMB); };
const VASOS = (ctx, t, u, S) => { bgDark(ctx, 1050); const dil = lerp(1, .25, eIO(clamp((u - 2.8) / 1.2))), VX = 300, VY = 900;
  ctx.save(); ctx.translate(VX, VY); ctx.scale(1.6, 1.6); vesselSection(ctx, 0, 0, dil, u * 2); ctx.restore();
  for (let i = 0; i < 3; i++) estrogeno(ctx, VX + [-170, 150, 60][i] + 20 * Math.sin(u + i), VY + [-330, -300, 310][i] + 14 * Math.cos(u * 1.3 + i), .55, ss(.9 + i * .2, 1.4 + i * .2, u), u * .2 + i);
  callout(ctx, VX - 170, VY - 330, 110, 560, "estrógenos", ss(1.0, 1.4, u), "#ffb0dc");
  callout(ctx, VX + 150, VY + 80, 110, 1330, dil < .6 ? "el vaso se estrecha" : "vaso sanguíneo", ss(2.4, 2.8, u), "#ff9a9a");
  const bs = .7, bx = 760 - 260 * bs, by = 560, a = ss(4.0, 4.5, u); ctx.save(); ctx.globalAlpha = a; ctx.translate(bx, by); ctx.scale(bs, bs); ctx.drawImage(S.body, 0, 0); ctx.restore();
  const P = (p) => [bx + p[0] * bs, by + p[1] * bs], cold = [[[108, 840], 4.5], [[412, 840], 4.6], [[190, 1385], 5.6], [[330, 1385], 5.7]];
  ctx.save(); ctx.globalCompositeOperation = "lighter"; for (const [p, w] of cold) { const [x, y] = P(p); glowDot(ctx, x, y, 34, "rgba(80,170,255,.6)", ss(w, w + .3, u) * (.75 + .25 * Math.sin(u * 5))); } ctx.restore();
  for (const [p, w] of cold) { const [x, y] = P(p); if (u > w) copo(ctx, x, y - 70, 18 * ss(w, w + .3, u), u); }
  callout(ctx, ...P([412, 840]), 960, 1260, "manos", ss(4.6, 5.0, u), AZUL); callout(ctx, ...P([330, 1385]), 960, 1660, "pies", ss(5.7, 6.1, u), AZUL);
  readout(ctx, 90, 1500, "MANOS Y PIES", "más fríos", "", ss(6.8, 7.3, u), AZUL); };
const CICLO = (ctx, t, u, S) => { bgDark(ctx, 1050); const X0 = 150, X1 = 950, Y0 = 1350, Y1 = 760, dx = (d) => X0 + (d - 1) / 27 * (X1 - X0);
  const T = (d) => d < 14 ? .2 + .03 * Math.sin(d * 2.1) : d < 15.5 ? lerp(.15, .72, (d - 14) / 1.5) : .75 + .03 * Math.sin(d * 1.7), ty = (v) => lerp(Y0 - 60, Y1 + 40, v);
  ctx.save(); ctx.globalAlpha = ss(0, .4, u); line(ctx, [[X0, Y1], [X0, Y0], [X1 + 20, Y0]], 3, "rgba(237,230,218,.7)");
  ctx.fillStyle = "rgba(255,140,170,.10)"; ctx.fillRect(dx(1), Y1, dx(14) - dx(1), Y0 - Y1); ctx.fillStyle = "rgba(255,200,90,.10)"; ctx.fillRect(dx(14), Y1, dx(28) - dx(14), Y0 - Y1);
  ctx.font = "34px PopX"; ctx.fillStyle = "#EDE6DA"; ctx.textAlign = "center"; for (const d of [1, 14, 28]) { ctx.fillText(String(d), dx(d), Y0 + 50); line(ctx, [[dx(d), Y0], [dx(d), Y0 + 12]], 3, "rgba(237,230,218,.7)"); }
  ctx.font = "28px PopX"; ctx.fillText("día del ciclo", (X0 + X1) / 2, Y0 + 100); ctx.save(); ctx.translate(X0 - 50, (Y0 + Y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("temperatura basal", 0, 0); ctx.restore();
  line(ctx, [[dx(14), Y1], [dx(14), Y0]], 3, "rgba(255,255,255,.35)", [10, 10]); ctx.restore();
  const shown = clamp((u - .3) / 2.4), Pts = []; for (let d = 1; d <= 1 + 27 * shown; d += .25) Pts.push([dx(d), ty(T(d))]);
  if (Pts.length > 1) { line(ctx, Pts, 9, "rgba(255,120,90,.25)"); line(ctx, Pts, 4, "#ff8a6a"); const [hx, hy] = Pts[Pts.length - 1]; ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, hx, hy, 12, "rgba(255,150,100,.8)", 1); ctx.restore(); }
  callout(ctx, dx(6), ty(T(6)), 110, 600, "fase folicular", ss(.8, 1.2, u), "#ff9ab0");
  callout(ctx, dx(14), Y1 + 10, 600, 600, "ovulación", ss(1.4, 1.8, u), "#EDE6DA");
  callout(ctx, dx(22), ty(T(22)), 960, 1500, "fase lútea", ss(2.2, 2.6, u), AMB);
  readout(ctx, 90, 1500, "PROGESTERONA ALTA", "+0,3 a 0,7 °C", "", ss(2.8, 3.3, u), AMB); };
const COBIJAS = (ctx, t, u, S) => { bgToon(ctx, "#7a4a24", "#1a0c06", 540, 1100); ventana(ctx, 600, 520, 400, 380, u); termometroT(ctx, 960, 1160, .6, .92);
  ink(ctx, () => { ctx.beginPath(); ctx.rect(-60, 1500, 1200, 460); }, "#6a4630", 7); ink(ctx, () => { ctx.beginPath(); ctx.roundRect(80, 1400, 900, 140, 40); }, "#8a5cd6", 7); // sillón
  ELLA(ctx, 470, 1060, .74, { t: u, look: [.2, -.3], lid: .3, brows: [8, 8], mouth: "smile" });
  const cols = [["#3fa7a0", "rgba(255,255,255,.18)"], ["#e8b83a", "rgba(255,255,255,.2)"], ["#d9506a", "rgba(255,255,255,.18)"]];
  cols.forEach(([c, c2], i) => { const p = eBack(clamp((u - (1.5 + i * .35)) / .4)); if (p <= 0) return; ctx.save(); ctx.translate(0, (1 - p) * -1300); burrito(ctx, 470, 1060 + i * 30, .95 - i * .08, u, c, c2); ctx.restore(); });
  ventilador(ctx, 160, 1250, .7, u); };
function ventilador(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); thick(g, [[0, 40], [0, 300]], 20, "#c9d0d8"); ink(g, () => { g.beginPath(); g.ellipse(0, 310, 110, 28, 0, 0, 7); }, "#c9d0d8", 5);
  ink(g, () => { g.beginPath(); g.arc(0, 0, 150, 0, 7); }, "rgba(220,235,255,.35)", 5); g.save(); g.rotate(t * 20); for (let k = 0; k < 3; k++) { g.rotate(Math.PI * 2 / 3); ink(g, () => { g.beginPath(); g.ellipse(0, -70, 40, 70, 0, 0, 7); }, "#7ec8ff", 3); } g.restore();
  ink(g, () => { g.beginPath(); g.arc(0, 0, 26, 0, 7); }, "#e8ecf2", 4); g.restore(); }
const NOFALLA = (ctx, t, u, S) => { bgToon(ctx, "#1f4a6a", "#061018", 540, 1100); bokeh(ctx, t, 16, 19); const p = eBack(clamp((u - .6) / .5));
  ELLA(ctx, 540, 1060, 1.1, { t: u, look: [0, 0], brows: [16, 16], tilt: [-.08, -.08], mouth: "smile" }); burrito(ctx, 540, 1060, 1.15, u, "#3fa7a0");
  if (p > 0) { ctx.save(); ctx.translate(880, 820); ctx.scale(p, p); halo(ctx, 0, 0, 170, "rgba(120,255,150,.4)"); ink(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); }, "#3cc36a", 6); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-12, 40); ctx.lineTo(56, -40); ctx.lineWidth = 22; ctx.strokeStyle = "#fff"; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); } };
const ANTARTIDA = (ctx, t, u, S) => { const cut = 2.85;
  if (u < cut) { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 21); const ang = lerp(-.6, 2.3, eIO(clamp((u - .9) / 1.1)));
    termostato(ctx, 540, 1100, 1.25, ang, u); frost(ctx, ss(1.6, 2.6, u), u); }
  else { const v = u - cut; iceberg(ctx, u); nieve(ctx, u, .8, 12, 50);
    ELLA(ctx, 420, 1000, .62, { t: u, look: [.6, 0], brows: [12, 12], mouth: "smile", wink: v > 2.0 && v < 2.9 }); burrito(ctx, 420, 1000, .66, u, "#d9506a");
    pinguino(ctx, 800, 1260, .62, u, { wave: ss(.4, .7, v), look: [-.6, 0] }); }
  flash(ctx, u, [cut]); };
// ================================================================ montaje
const SCN = [HOOK, OFICINA, NOEXAG, MUSCULO, VASOS, CICLO, COBIJAS, NOFALLA, ANTARTIDA];
const FOC = SCN.map(() => [540, 1100]);
const ZM = SCN.map((_, k) => [0, 1, 2, 6, 7, 8].includes(k) ? [1, 1] : [1, 1.04]);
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
  name: "frio", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const body = makeBody(), bodyLit = C.createCanvas(body.width, body.height), bl = bodyLit.getContext("2d"); bl.drawImage(body, 0, 0); bl.globalCompositeOperation = "source-atop"; bl.fillStyle = "rgba(255,170,60,.55)"; bl.fillRect(0, 0, body.width, body.height);
    return { off, grain, brain: makeBrain(), body, bodyLit };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const toon = (kk) => [0, 1, 2, 6, 7, 8].includes(kk);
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
