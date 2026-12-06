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
const FPS = 30, DUR = 97.4;
const START = [0, 9.7, 12.7, 18.55, 23.55, 27.1, 30.0, 37.9, 45.8, 52.0, 54.45, 61.4, 66.9, 72.5, 75.3, 79.3, 83.45, 85.75, 88.55, 91.75], LEN = (k) => (START[k + 1] ?? DUR) - START[k];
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
// ================================================================ piezas nuevas (cálculos renales)
const { chavo } = T;
function miniEye(g, x, y, r, { look = [0, 0], lid = 0, lidCol = "#b5444c", wide = 0 } = {}) {
  ink(g, () => { g.beginPath(); g.ellipse(x, y, r, r * (1.1 + .1 * wide), 0, 0, 7); }, "#fff", 5);
  g.save(); g.beginPath(); g.ellipse(x, y, r - 2, r * 1.1 - 2, 0, 0, 7); g.clip();
  const ix = x + look[0] * r * .4, iy = y + look[1] * r * .4 + r * .1, ir = r * (wide ? .42 : .55), ig = g.createRadialGradient(ix, iy, ir * .2, ix, iy, ir); ig.addColorStop(0, "#c89a5e"); ig.addColorStop(.6, "#7a5232"); ig.addColorStop(1, "#2e1c12");
  g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.fillStyle = ig; g.fill(); g.beginPath(); g.arc(ix, iy, ir * .5, 0, 7); g.fillStyle = "#120c0c"; g.fill();
  g.beginPath(); g.arc(ix - ir * .35, iy - ir * .4, ir * .25, 0, 7); g.fillStyle = "#fff"; g.fill();
  if (lid > 0) { g.fillStyle = lidCol; g.fillRect(x - r, y - r * 1.2, r * 2, r * 2.4 * lid); g.beginPath(); g.moveTo(x - r, y - r * 1.2 + r * 2.4 * lid); g.lineTo(x + r, y - r * 1.2 + r * 2.4 * lid); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); }
  g.restore(); }
function miniBrow(g, x, y, w, rot) { g.save(); g.translate(x, y); g.rotate(rot); ink(g, () => { g.beginPath(); g.roundRect(-w / 2, -7, w, 14, 7); }, "#2a1a18", 3); g.restore(); }
function miniMouth(g, x, y, kind, s = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  if (kind === "smile") ink(g, () => { g.beginPath(); g.moveTo(-30, -6); g.quadraticCurveTo(0, 40, 30, -6); g.closePath(); }, "#5a1520", 4);
  else if (kind === "O") ink(g, () => { g.beginPath(); g.ellipse(0, 4, 14, 18, 0, 0, 7); }, "#5a1520", 4);
  else if (kind === "grin") { ink(g, () => { g.beginPath(); g.roundRect(-34, -14, 68, 28, 8); }, "#fff", 4); g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(-34 + i * 17, -14); g.lineTo(-34 + i * 17, 14); } g.moveTo(-34, 0); g.lineTo(34, 0); g.lineWidth = 3; g.strokeStyle = INK2; g.stroke(); }
  else if (kind === "wavy") { g.beginPath(); for (let i = 0; i <= 6; i++) g.lineTo(-30 + i * 10, i % 2 ? -6 : 6); g.lineWidth = 5; g.strokeStyle = INK2; g.stroke(); }
  else { g.beginPath(); g.moveTo(-22, 0); g.quadraticCurveTo(0, 8, 22, 0); g.lineWidth = 5; g.strokeStyle = INK2; g.lineCap = "round"; g.stroke(); }
  g.restore(); }
const KID = (g) => { g.beginPath(); g.moveTo(40, -220); g.bezierCurveTo(-140, -250, -205, -60, -185, 60); g.bezierCurveTo(-165, 200, -30, 255, 55, 222); g.bezierCurveTo(130, 192, 115, 120, 75, 82); g.bezierCurveTo(40, 45, 40, -32, 82, -70); g.bezierCurveTo(132, -112, 172, -192, 40, -220); g.closePath(); };
function rinonToon(g, x, y, s, { t = 0, mood = "flat", helmet = 0, hammer = -1, look = [0, 0], lid = 0, wide = 0, sweat = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  if (hammer >= 0) { const a = -1.2 + 1.5 * hammer; thick(g, [[-150, 60], [-250, 0]], 34, "#b5444c"); g.save(); g.translate(-250, 0); g.rotate(a); thick(g, [[0, 0], [0, -170]], 18, "#8a5a32"); ink(g, () => { g.beginPath(); g.roundRect(-55, -215, 110, 52, 10); }, "#8a8f9a", 5); g.restore(); }
  const B = () => KID(g); B(); g.fillStyle = "#b5444c"; g.fill(); g.save(); B(); g.clip(); shadeR(g, -40, 0, 260, .45, .3); vol(g, B, 18, .3, .2); g.restore(); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke();
  for (const ex of [-95, -15]) miniEye(g, ex, -70, 34, { look, lid, wide });
  miniBrow(g, -95, -125 - (wide ? 8 : 0), 50, mood === "angry" ? .35 : mood === "sad" ? -.35 : 0); miniBrow(g, -15, -125 - (wide ? 8 : 0), 50, mood === "angry" ? -.35 : mood === "sad" ? .35 : 0);
  miniMouth(g, -55, 10, mood === "happy" ? "smile" : mood === "sad" ? "wavy" : mood === "O" ? "O" : mood === "grin" ? "grin" : "flat");
  if (helmet > 0) { g.save(); g.globalAlpha = helmet; g.translate(-40, -205); g.rotate(-.15); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 130, 34, 0, 0, 7); }, "#e8b820", 5); ink(g, () => { g.beginPath(); g.moveTo(-100, 0); g.bezierCurveTo(-100, -120, 100, -120, 100, 0); g.closePath(); }, "#ffcf33", 5); ink(g, () => { g.beginPath(); g.roundRect(-14, -96, 28, 92, 10); }, "#f0c020", 3); g.restore(); }
  if (sweat) sweatDrop(g, 90, -180 + 30 * ((t * 1.4) % 1), .9, sweat);
  g.restore(); }
function piedraToon(g, x, y, s, { t = 0, mood = "flat", glasses = 0, look = [0, 0], seed = 4, hat = 0, lid = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  const Rr = rng(seed), P = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 100 * (.82 + Rr() * .3); P.push([Math.cos(a) * r * 1.15, Math.sin(a) * r]); }
  const B = () => { g.beginPath(); P.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); };
  B(); g.fillStyle = "#c9a66b"; g.fill(); g.save(); B(); g.clip(); shadeR(g, 0, 0, 120, .5, .3); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((Rr() - .5) * 220, (Rr() - .5) * 190, 2 + Rr() * 4, 0, 7); g.fillStyle = Rr() < .5 ? "rgba(90,60,30,.4)" : "rgba(255,240,200,.35)"; g.fill(); } vol(g, B, 10, .3, .2); g.restore(); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.lineJoin = "round"; g.stroke();
  for (const ex of [-34, 34]) miniEye(g, ex, -20, 24, { look, lid, lidCol: "#c9a66b" });
  if (glasses) { g.save(); g.globalAlpha = glasses; for (const ex of [-36, 36]) ink(g, () => { g.beginPath(); g.roundRect(ex - 32, -44, 64, 44, 14); }, "#151518", 4); line(g, [[-4, -30], [4, -30]], 6, "#151518"); g.beginPath(); g.moveTo(-58, -36); g.lineTo(-40, -20); g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,.5)"; g.stroke(); g.restore(); }
  miniMouth(g, 0, 36, mood, .8);
  if (hat) { g.save(); g.translate(10, -92); g.rotate(.2); ink(g, () => { g.beginPath(); g.moveTo(-40, 0); g.lineTo(0, -110); g.lineTo(40, 0); g.closePath(); }, "#ff5d8a", 4); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-22 + i * 18, -20 - i * 30, 6, 0, 7); g.fillStyle = "#ffe14a"; g.fill(); } ink(g, () => { g.beginPath(); g.arc(0, -112, 14, 0, 7); }, "#ffe14a", 3); g.restore(); }
  g.restore(); }
function ionToon(g, x, y, s, kind, { t = 0, look = [0, 0], mood = "flat", blush = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  if (kind === "ca") { const B = () => { g.beginPath(); g.arc(0, 0, 110, 0, 7); }; B(); g.fillStyle = "#e9edf5"; g.fill(); g.save(); B(); g.clip(); shadeR(g, 0, 0, 110, .4, .4); g.restore(); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); }
  else { const B = () => { g.beginPath(); g.ellipse(-70, 0, 92, 84, 0, 0, 7); g.moveTo(162, 0); g.ellipse(70, 0, 92, 84, 0, 0, 7); }; B(); g.fillStyle = "#6fcf8a"; g.fill(); g.save(); B(); g.clip(); shadeR(g, 0, 0, 170, .4, .35); g.restore(); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); }
  for (const ex of [-34, 34]) miniEye(g, ex, -16, 26, { look, lidCol: kind === "ca" ? "#e9edf5" : "#6fcf8a" });
  if (blush) for (const ex of [-62, 62]) { const gr = g.createRadialGradient(ex, 26, 2, ex, 26, 30); gr.addColorStop(0, `rgba(240,90,110,${.7 * blush})`); gr.addColorStop(1, "rgba(240,90,110,0)"); g.fillStyle = gr; g.fillRect(ex - 34, -10, 68, 72); }
  miniMouth(g, 0, 40, mood, .8);
  g.font = "bold 40px PopX"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "rgba(42,26,24,.75)"; g.fillText(kind === "ca" ? "2+" : "2-", kind === "ca" ? 72 : 150, -78);
  g.restore(); }
function cristalToon(g, x, y, s, { t = 0, mood = "smile", hat = 0, look = [0, 0] } = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.06 * Math.sin(t * 2));
  const B = () => { g.beginPath(); g.moveTo(0, -150); g.lineTo(120, 0); g.lineTo(0, 150); g.lineTo(-120, 0); g.closePath(); };
  B(); const gg = g.createLinearGradient(-120, -150, 120, 150); gg.addColorStop(0, "#e8f6ff"); gg.addColorStop(.5, "#9fd4f5"); gg.addColorStop(1, "#5a9ccc"); g.fillStyle = gg; g.fill(); vol(g, B, 10, .25, .35); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.lineJoin = "round"; g.stroke();
  g.beginPath(); g.moveTo(-120, 0); g.lineTo(0, 40); g.lineTo(120, 0); g.moveTo(0, -150); g.lineTo(0, 40); g.lineWidth = 2.5; g.strokeStyle = "rgba(255,255,255,.7)"; g.stroke();
  for (const ex of [-30, 30]) miniEye(g, ex, -30, 20, { look, lidCol: "#bfe3f8" });
  miniMouth(g, 0, 20, mood, .6);
  if (hat) { g.save(); g.translate(14, -150); g.rotate(.25); ink(g, () => { g.beginPath(); g.moveTo(-34, 0); g.lineTo(0, -96); g.lineTo(34, 0); g.closePath(); }, "#ff5d8a", 4); ink(g, () => { g.beginPath(); g.arc(0, -98, 12, 0, 7); }, "#ffe14a", 3); g.restore(); }
  g.restore(); }
function taza(g, x, y, s, rot = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.arc(70, 10, 38, -1.2, 1.2); }, null, 14); ink(g, () => { g.beginPath(); g.moveTo(-70, -60); g.lineTo(70, -60); g.lineTo(60, 70); g.quadraticCurveTo(0, 90, -60, 70); g.closePath(); }, "#f4efe6", 5);
  ink(g, () => { g.beginPath(); g.ellipse(0, -60, 70, 16, 0, 0, 7); }, "#5a3218", 4);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-26 + i * 26, -80); g.bezierCurveTo(-6 + i * 26, -110 - 6 * Math.sin(t * 4 + i), -46 + i * 26, -132, -26 + i * 26, -160); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.45)"; g.stroke(); }
  g.restore(); }
function botella(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const B = () => { g.beginPath(); g.moveTo(-26, -200); g.lineTo(26, -200); g.lineTo(26, -160); g.quadraticCurveTo(70, -140, 70, -90); g.lineTo(70, 170); g.quadraticCurveTo(70, 200, 40, 200); g.lineTo(-40, 200); g.quadraticCurveTo(-70, 200, -70, 170); g.lineTo(-70, -90); g.quadraticCurveTo(-70, -140, -26, -160); g.closePath(); };
  B(); g.fillStyle = "rgba(150,210,255,.55)"; g.fill(); g.save(); B(); g.clip(); g.fillStyle = "rgba(90,170,240,.55)"; g.fillRect(-80, -60, 160, 270); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-70, -20 + i * 50); g.lineTo(70, -20 + i * 50); g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke(); } g.restore();
  vol(g, B, 10, .2, .45); B(); g.lineWidth = 4; g.strokeStyle = INK2; g.stroke(); ink(g, () => { g.beginPath(); g.roundRect(-30, -236, 60, 40, 8); }, "#2f7ad6", 4);
  ink(g, () => { g.beginPath(); g.roundRect(-70, 10, 140, 70, 6); }, "#ffffff", 3); g.beginPath(); g.moveTo(0, 22); g.quadraticCurveTo(-18, 50, 0, 66); g.quadraticCurveTo(18, 50, 0, 22); g.fillStyle = "#2f7ad6"; g.fill();
  g.restore(); }
function confeti(g, t, a, seed = 3) { if (a <= 0) return; const Rr = rng(seed); g.save(); g.globalAlpha = a;
  for (let i = 0; i < 70; i++) { const x = Rr() * 1080, sp = 200 + Rr() * 300, y = 300 + ((Rr() * 1400 + t * sp) % 1500), r = Rr() * 6; g.save(); g.translate(x + 30 * Math.sin(t * 2 + i), y); g.rotate(t * 5 + i); g.fillStyle = ["#ff5d8a", "#ffe14a", "#5dd6ff", "#7CFFB0", "#b98aff"][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); } g.restore(); }
function ancestro(g, x, y, s, a, t, kind = 0) { if (a <= 0) return; g.save(); g.globalAlpha = a * .8; g.translate(x, y + 14 * Math.sin(t * 2 + kind)); g.scale(s, s);
  halo(g, 0, 0, 260, "rgba(200,230,255,.35)");
  ink(g, () => { g.beginPath(); g.moveTo(-110, 60); g.bezierCurveTo(-130, 240, -60, 360, 0, 420); g.bezierCurveTo(60, 360, 130, 240, 110, 60); g.closePath(); }, "rgba(225,240,255,.85)", 4);
  ink(g, () => { g.beginPath(); g.arc(0, 0, 110, 0, 7); }, "#eaf2fb", 4);
  for (const ex of [-38, 38]) { g.beginPath(); g.moveTo(ex - 16, -10); g.quadraticCurveTo(ex, -22, ex + 16, -10); g.lineWidth = 5; g.strokeStyle = INK2; g.stroke(); }
  if (kind === 0) { ink(g, () => { g.beginPath(); g.moveTo(-70, 40); g.quadraticCurveTo(-30, 20, 0, 34); g.quadraticCurveTo(30, 20, 70, 40); g.quadraticCurveTo(30, 60, 0, 48); g.quadraticCurveTo(-30, 60, -70, 40); g.closePath(); }, "#c9ced8", 4);
    ink(g, () => { g.beginPath(); g.ellipse(0, -84, 200, 34, 0, 0, 7); }, "#d8c08a", 4); ink(g, () => { g.beginPath(); g.moveTo(-90, -84); g.bezierCurveTo(-80, -200, 80, -200, 90, -84); g.closePath(); }, "#e6d29c", 4); }
  else { ink(g, () => { g.beginPath(); g.arc(0, -120, 56, 0, 7); }, "#d9dde6", 4); miniMouth(g, 0, 50, "smile", .7); for (const ex of [-46, 46]) ink(g, () => { g.beginPath(); g.arc(ex, -6, 30, 0, 7); }, null, 4); }
  g.restore(); }
function caja(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ink(g, () => { g.beginPath(); g.rect(-110, -80, 220, 160); }, "#c8924e", 5); ink(g, () => { g.beginPath(); g.rect(-110, -80, 220, 30); }, "#b07a3a", 4); ink(g, () => { g.beginPath(); g.rect(-20, -80, 40, 160); }, "#e8d6a6", 3); g.restore(); }
function sofa(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.roundRect(-260, -150, 520, 170, 40); }, "#7a4ab8", 6); ink(g, () => { g.beginPath(); g.roundRect(-300, -40, 600, 140, 40); }, "#8a5cd6", 6); for (const sd of [-1, 1]) ink(g, () => { g.beginPath(); g.roundRect(sd * 300 - 60, -110, 120, 220, 50); }, "#6e44b8", 6); g.restore(); }
function pico(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); thick(g, [[0, 120], [0, -120]], 18, "#8a5a32"); ink(g, () => { g.beginPath(); g.moveTo(-120, -110); g.quadraticCurveTo(0, -170, 120, -110); g.quadraticCurveTo(0, -140, -120, -110); g.closePath(); }, "#9aa0aa", 5); g.restore(); }

// ---------------------------------------------------------------- láminas
function kidneyPath(g, k = 1) { g.beginPath(); g.moveTo(60 * k, -380 * k); g.bezierCurveTo(-260 * k, -420 * k, -330 * k, -120 * k, -300 * k, 60 * k); g.bezierCurveTo(-270 * k, 300 * k, -60 * k, 420 * k, 80 * k, 370 * k); g.bezierCurveTo(170 * k, 330 * k, 170 * k, 230 * k, 120 * k, 170 * k); g.bezierCurveTo(70 * k, 110 * k, 70 * k, -110 * k, 120 * k, -170 * k); g.bezierCurveTo(170 * k, -230 * k, 200 * k, -350 * k, 60 * k, -380 * k); g.closePath(); }
const PYR = Array.from({ length: 7 }, (_, i) => { const th = Math.PI + (-1.15 + 2.3 * i / 6), C0 = [-40, 0]; const b = [C0[0] + Math.cos(th) * 225, C0[1] + Math.sin(th) * 290], a = [C0[0] + Math.cos(th) * 95, C0[1] + Math.sin(th) * 120], n = [-Math.sin(th), Math.cos(th)]; return { b, a, n }; });
function kidneyCut(g, x, y, s, { t = 0, flow = 0, blood = 0, stone = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  // vasos del hilio
  tube(g, spline([[420, -120], [300, -90], [190, -60], [110, -40]], 10), 34, "#ff9a9a", "#c0303c", "#7a1420");
  tube(g, spline([[420, -20], [300, -10], [190, 0], [110, 10]], 10), 38, "#9ab4ff", "#3a58b8", "#1e2c6a");
  g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 40; g.shadowOffsetX = 14; g.shadowOffsetY = 20; kidneyPath(g); g.fillStyle = "#7a2a2e"; g.fill(); g.restore();
  g.save(); kidneyPath(g); g.clip(); { const cg = g.createRadialGradient(-120, -120, 30, -40, 0, 420); cg.addColorStop(0, "#d27a70"); cg.addColorStop(.6, "#a84a4a"); cg.addColorStop(1, "#5e1c22"); g.fillStyle = cg; g.fillRect(-400, -450, 800, 900); }
  const Rr = rng(12); for (let i = 0; i < 500; i++) { g.beginPath(); g.arc(-330 + Rr() * 500, -400 + Rr() * 800, 1.5 + Rr() * 2.5, 0, 7); g.fillStyle = Rr() < .5 ? "rgba(255,210,200,.22)" : "rgba(80,20,25,.25)"; g.fill(); }
  // pirámides medulares estriadas
  for (const { b, a, n } of PYR) { const P = [[b[0] + n[0] * 70, b[1] + n[1] * 70], [a[0] + n[0] * 22, a[1] + n[1] * 22], [a[0] - n[0] * 22, a[1] - n[1] * 22], [b[0] - n[0] * 70, b[1] - n[1] * 70]];
    g.save(); g.beginPath(); g.moveTo(...P[0]); g.quadraticCurveTo(b[0] + (b[0] - a[0]) * .15, b[1] + (b[1] - a[1]) * .15, ...P[3]); g.lineTo(...P[2]); g.lineTo(...P[1]); g.closePath();
    const pg = g.createLinearGradient(b[0], b[1], a[0], a[1]); pg.addColorStop(0, "#8a2c34"); pg.addColorStop(1, "#c86a6a"); g.fillStyle = pg; g.fill(); g.clip();
    for (let k = -6; k <= 6; k++) line(g, [[b[0] + n[0] * k * 11, b[1] + n[1] * k * 11], [a[0] + n[0] * k * 3, a[1] + n[1] * k * 3]], 1.4, "rgba(255,200,190,.3)"); g.restore(); }
  g.restore(); kidneyPath(g); stroke(g, 2, "rgba(60,10,15,.8)"); g.save(); kidneyPath(g, .93); stroke(g, 1.5, "rgba(255,200,190,.25)"); g.restore();
  // cálices, pelvis y uréter
  const PEL = [130, 20]; for (const { a } of PYR) tube(g, spline([a, [(a[0] * .55 + PEL[0] * .45), (a[1] * .55 + PEL[1] * .45)], PEL], 8), 20, "#fff2d0", "#e8cf9a", "#b8995e");
  tube(g, spline([PEL, [170, 120], [175, 280], [160, 460]], 10), 34, "#fff2d0", "#e8cf9a", "#b8995e");
  ink(g, () => { g.beginPath(); g.ellipse(PEL[0] - 10, PEL[1], 56, 70, 0, 0, 7); }, null, 0); g.beginPath(); g.ellipse(PEL[0] - 10, PEL[1], 56, 70, 0, 0, 7); g.fillStyle = "#e8cf9a"; g.fill(); stroke(g, 1.5, "rgba(120,90,40,.6)");
  for (const { a } of PYR) { g.beginPath(); g.ellipse(a[0], a[1], 26, 18, Math.atan2(a[1], a[0]), 0, 7); g.fillStyle = "#f3dcaa"; g.fill(); stroke(g, 1.2, "rgba(120,90,40,.6)"); }
  if (stone > 0) { const { a } = PYR[2]; stoneReal(g, a[0] + 6, a[1] + 4, .22 * stone, { seed: 5 }); }
  g.restore();
  // flujos
  if (blood > 0) impulses(g, spline([[x + 420 * s, y - 120 * s], [x + 110 * s, y - 40 * s]], 6), t, 4, .8, blood, "rgba(255,90,90,.95)");
  if (flow > 0) for (const { a } of PYR) impulses(g, [[x + a[0] * s, y + a[1] * s], [x + 130 * s, y + 20 * s], [x + 170 * s, y + 120 * s], [x + 160 * s, y + 460 * s]], t + a[0], 2, .35, flow, "rgba(255,225,90,.9)");
}
function stoneReal(g, x, y, s, { seed = 3, t = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s); const Rr = rng(seed), P = [];
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = 100 * (.8 + Rr() * .28) * (i % 3 === 0 ? 1.12 : 1); P.push([Math.cos(a) * r * 1.12, Math.sin(a) * r]); }
  const B = () => { g.beginPath(); P.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 30; g.shadowOffsetX = 10; g.shadowOffsetY = 14; B(); g.fillStyle = "#6a4626"; g.fill(); g.restore();
  g.save(); B(); g.clip(); const sg = g.createRadialGradient(-35, -40, 8, 0, 0, 125); sg.addColorStop(0, "#e8c98a"); sg.addColorStop(.5, "#a87a42"); sg.addColorStop(1, "#4a2e14"); g.fillStyle = sg; g.fillRect(-140, -130, 280, 260);
  for (let i = 0; i < 160; i++) { g.beginPath(); g.arc((Rr() - .5) * 240, (Rr() - .5) * 220, 1 + Rr() * 3.5, 0, 7); g.fillStyle = Rr() < .5 ? "rgba(60,35,15,.45)" : "rgba(255,235,190,.35)"; g.fill(); }
  for (let i = 0; i < 16; i++) { const px = (Rr() - .5) * 180, py = (Rr() - .5) * 160, r = 6 + Rr() * 12; g.beginPath(); g.moveTo(px, py - r); g.lineTo(px + r * .7, py); g.lineTo(px, py + r); g.lineTo(px - r * .7, py); g.closePath(); g.fillStyle = "rgba(255,245,215,.35)"; g.fill(); stroke(g, 1, "rgba(80,50,20,.5)"); }
  g.restore(); B(); stroke(g, 1.5, "rgba(40,20,8,.8)");
  for (let i = 0; i < 26; i += 2) { const [px, py] = P[i], a = Math.atan2(py, px); g.beginPath(); g.moveTo(px - Math.sin(a) * 7, py + Math.cos(a) * 7); g.lineTo(px + Math.cos(a) * 16, py + Math.sin(a) * 16); g.lineTo(px + Math.sin(a) * 7, py - Math.cos(a) * 7); g.closePath(); g.fillStyle = "#d8b47a"; g.fill(); stroke(g, 1, "rgba(60,35,15,.7)"); }
  g.restore(); }
function ionAt(g, x, y, kind, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  if (kind === 0) { const gg = g.createRadialGradient(-4, -4, 1, 0, 0, 13); gg.addColorStop(0, "#ffffff"); gg.addColorStop(1, "#9aa6c0"); g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fillStyle = gg; g.fill(); stroke(g, 1, "rgba(40,50,70,.7)"); }
  else if (kind === 1) { for (const dx of [-8, 8]) { const gg = g.createRadialGradient(dx - 3, -3, 1, dx, 0, 10); gg.addColorStop(0, "#c8ffd8"); gg.addColorStop(1, "#2f9a5a"); g.beginPath(); g.arc(dx, 0, 9, 0, 7); g.fillStyle = gg; g.fill(); stroke(g, 1, "rgba(20,60,30,.7)"); } }
  else { g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fillStyle = "rgba(255,240,170,.8)"; g.fill(); }
  g.restore(); }
function beaker(g, x, y, s, { level = .8, t = 0, n = 70, clump = 0, show = 1, tint = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  const W2 = 220, H2 = 300, wl = H2 - level * 2 * H2 * .92;
  g.save(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 30; g.shadowOffsetY = 20; g.beginPath(); g.ellipse(0, H2 + 10, W2 * .9, 22, 0, 0, 7); g.fillStyle = "rgba(0,0,0,.35)"; g.fill(); g.restore();
  // líquido
  g.save(); g.beginPath(); g.roundRect(-W2 + 8, wl, W2 * 2 - 16, H2 - wl - 8, [0, 0, 26, 26]); g.clip();
  const lg = g.createLinearGradient(0, wl, 0, H2); lg.addColorStop(0, `rgba(${lerp(150, 235, tint)},${lerp(205, 200, tint)},${lerp(255, 90, tint)},.45)`); lg.addColorStop(1, `rgba(${lerp(70, 200, tint)},${lerp(140, 150, tint)},${lerp(220, 40, tint)},.6)`); g.fillStyle = lg; g.fillRect(-W2, wl, W2 * 2, H2 - wl);
  const Rr = rng(17), cx = 0, cy = (wl + H2) / 2, hw = W2 - 30, hh = (H2 - wl) / 2 - 16;
  for (let i = 0; i < n; i++) { const k = i % 3 === 2 ? 2 : i % 3, bx = (Rr() * 2 - 1) * hw, by = (Rr() * 2 - 1) * hh, jx = 8 * Math.sin(t * (1.3 + Rr()) + i), jy = 8 * Math.cos(t * (1.1 + Rr()) + i);
    let px = cx + bx + jx, py = cy + by + jy; if (clump > 0 && k < 2) { const cl = i % 4, tx = [-90, 60, -20, 100][cl], ty = cy + [-30, 20, 60, -50][cl] * Math.min(1, hh / 100); px = lerp(px, tx + (k ? 16 : -12) * Math.cos(i), clump); py = lerp(py, ty + 14 * Math.sin(i), clump); }
    ionAt(g, px, py, k, 1.3 * show); }
  g.beginPath(); for (let xx = -W2; xx <= W2; xx += 10) g.lineTo(xx, wl + 4 * Math.sin(xx / 30 + t * 2)); g.lineWidth = 3; g.strokeStyle = "rgba(220,240,255,.7)"; g.stroke();
  g.restore();
  // vidrio
  g.beginPath(); g.moveTo(-W2 - 14, -H2 - 10); g.lineTo(-W2, -H2); g.lineTo(-W2, H2 - 26); g.quadraticCurveTo(-W2, H2, -W2 + 26, H2); g.lineTo(W2 - 26, H2); g.quadraticCurveTo(W2, H2, W2, H2 - 26); g.lineTo(W2, -H2); g.lineWidth = 6; g.strokeStyle = "rgba(220,235,255,.65)"; g.stroke();
  g.save(); g.globalAlpha = .35; g.beginPath(); g.roundRect(-W2 + 20, -H2 + 30, 26, H2 * 1.6, 13); g.fillStyle = "#ffffff"; g.fill(); g.restore();
  for (let i = 1; i < 6; i++) line(g, [[W2 - 60, H2 - i * 95], [W2 - 8, H2 - i * 95]], 3, "rgba(220,235,255,.5)");
  g.restore(); }
function octa(g, x, y, s, rot, a = 1, glow = 0) { if (a <= 0) return; const w = 110, h = 150, V = [[0, -h, 0], [0, h, 0]]; for (let k = 0; k < 4; k++) { const an = rot + k * Math.PI / 2; V.push([Math.cos(an) * w, 0, Math.sin(an) * w]); }
  const P = V.map(([vx, vy, vz]) => [x + vx * s, y + (vy + vz * .28) * s, vz]), F = []; for (const tp of [0, 1]) for (let k = 0; k < 4; k++) { const i1 = 2 + k, i2 = 2 + (k + 1) % 4; F.push([tp, i1, i2]); }
  F.sort((A, B) => (A.reduce((q, i) => q + V[i][2], 0)) - (B.reduce((q, i) => q + V[i][2], 0)));
  g.save(); g.globalAlpha = a; for (const f of F) { const z = f.reduce((q, i) => q + V[i][2], 0) / 3, top = f[0] === 0, lum = clamp(.55 + z / w * .35 + (top ? .15 : -.1));
    g.beginPath(); f.forEach((i, j) => j ? g.lineTo(P[i][0], P[i][1]) : g.moveTo(P[i][0], P[i][1])); g.closePath();
    g.fillStyle = `rgba(${Math.round(lerp(60, 225, lum))},${Math.round(lerp(110, 240, lum))},${Math.round(lerp(160, 255, lum))},.72)`; g.fill(); stroke(g, 1.6, "rgba(235,248,255,.8)"); }
  if (glow) { g.globalCompositeOperation = "lighter"; glowDot(g, x - 30 * s, y - 60 * s, 14 * s, "rgba(200,240,255,.7)", glow); }
  g.restore(); }
function onion(g, x, y, s, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); const Rr = rng(8);
  for (let r = 10; r >= 1; r--) { g.beginPath(); for (let i = 0; i <= 40; i++) { const an = i / 40 * Math.PI * 2, rr = r * 22 * (1 + .06 * Math.sin(an * 3 + r)); g.lineTo(Math.cos(an) * rr * 1.1, Math.sin(an) * rr); } g.closePath();
    g.fillStyle = r % 2 ? "#b8894e" : "#e2c48c"; g.fill(); stroke(g, 1.2, "rgba(70,40,15,.6)"); }
  g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fillStyle = "#9fd4f5"; g.fill(); g.restore(); }
function urinario(g, S, u, { k = 0, stuck = 0, t = 0 } = {}) { // riñón + uréter + vejiga
  const KX = 380, KY = 700, ks = .5, P = spline([[KX + 160 * ks, KY + 120 * ks], [KX + 150, KY + 300], [KX + 230, KY + 520], [KX + 210, KY + 700], [560, 1370]], 14);
  kidneyCut(g, KX, KY, ks, { t, flow: 0 });
  // uréter (más ancho arriba de la piedra cuando se atora)
  const kStop = .55, ks2 = Math.round(P.length * kStop);
  tube(g, P, 18, "#fff2d0", "#e8cf9a", "#b8995e"); if (stuck > 0) { g.save(); g.globalAlpha = stuck; tube(g, P.slice(0, ks2), 30, "#ffe6c0", "#e8b880", "#a87850"); g.restore(); }
  // vejiga
  ink(g, () => { g.beginPath(); g.moveTo(400, 1400); g.bezierCurveTo(380, 1280, 700, 1280, 680, 1400); g.bezierCurveTo(700, 1540, 380, 1540, 400, 1400); g.closePath(); }, "#d98a86", 3);
  const [sx, sy] = polyAt(P, k * kStop); if (stuck > 0) { g.save(); g.globalCompositeOperation = "lighter"; glowDot(g, sx, sy, 60, "rgba(255,50,40,.55)", stuck * (.6 + .4 * Math.sin(t * 9))); g.restore(); }
  stoneReal(g, sx, sy, .2, { seed: 5 });
  return { P, sx, sy };
}

// ================================================================ escenas
const HOOK = (ctx, t, u, S) => { // 5 planos rápidos
  const cuts = [2.54, 4.02, 5.72, 7.95], shot = cuts.filter((c) => u >= c).length, v = u - [0, ...cuts][shot];
  if (shot === 0) { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 3);
    chavo(ctx, 470, 1060, .95, { t: u, body: true, look: [.8, .1], brows: [0, 16], tilt: [-.1, .2], mouth: "smirk", arms: { L: [-250, 760], R: [250, 760] } });
    const p = eOut(clamp(v / .6)); rinonToon(ctx, lerp(1180, 900, p), 1420, .55, { t: u, mood: "grin", helmet: 1, look: [-.8, 0] }); }
  else if (shot === 1) { bgToon(ctx, "#6a4422", "#160c06", 540, 1150); bokeh(ctx, t, 18, 5);
    const hm = Math.abs(Math.sin(v * 9)); rinonToon(ctx, 600, 1150, 1.05, { t: u, mood: "grin", helmet: 1, hammer: hm, look: [-.6, .4] });
    for (let i = 0; i < 5; i++) { const ph = clamp((v - i * .25) / .9); if (ph <= 0 || ph >= 1) continue; piedraToon(ctx, 240 - ph * 120 + i * 30, 1350 - Math.sin(ph * Math.PI) * 500, .35, { seed: i + 2, mood: "smile" }); }
    puff(ctx, 330, 1260, .5 + .2 * Math.sin(v * 9), .7, "#d8c8a8"); }
  else if (shot === 2) { bgToon(ctx, "#7a2432", "#1a0810", 540, 1150); bokeh(ctx, t, 14, 7); const [sx, sy] = shake(u, 6 * (1 - ss(.4, .9, v)));
    chavo(ctx, 540 + sx, 1180 + sy, lerp(1.35, 1.6, eOut(clamp(v / .25))), { t: u, look: [0, .1], wide: true, brows: [34, 34], tilt: [.25, .25], mouth: "O", sweat: 1 }); }
  else if (shot === 3) { bgToon(ctx, "#3a5a6a", "#0a1418", 540, 1100); ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1640, 1300, 400); }, "#4a4038", 6);
    const X = lerp(-120, 760, v / 2.25), bob = Math.abs(Math.sin(v * 9)) * 18;
    for (const sd of [-1, 1]) { const ph = Math.sin(v * 9 + (sd > 0 ? Math.PI : 0)); thick(ctx, [[X + sd * 60, 1460], [X + sd * 60 + ph * 50, 1640]], 46, "#2f4a8a"); ink(ctx, () => { ctx.beginPath(); ctx.ellipse(X + sd * 60 + ph * 50 + 24, 1650, 56, 26, 0, 0, 7); }, "#ffffff", 5); }
    for (const [dx, dy, sc, sd] of [[-120, 1430, .55, 3], [110, 1440, .6, 4], [0, 1460, .7, 5], [-70, 1330, .55, 6], [80, 1330, .55, 7], [0, 1250, .55, 8]]) piedraToon(ctx, X + dx, dy - bob, sc, { seed: sd, mood: sd === 5 ? "smile" : "flat" });
    pico(ctx, X + 150, 1200 - bob, .7, .4);
    chavo(ctx, X, 1000 - bob, .55, { t: u, look: [.6, 0], mouth: "grin", brows: [20, 20], tilt: [.3, .3], sweat: .6 }); }
  else { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 9); // rayos X en la espalda
    const z = lerp(1, 1.25, eIO(clamp(v / 1.7))); ctx.save(); ctx.translate(700, 1450); ctx.scale(z, z); ctx.translate(-700, -1450);
    chavo(ctx, 480, 1060, .95, { t: u, body: true, look: [.7, .6], mouth: "O", brows: [24, 24], arms: { L: [-250, 760], R: [300, 620] } });
    const r = 230 * eBack(clamp((v - .2) / .5)); if (r > 0) { ctx.save(); ctx.beginPath(); ctx.arc(700, 1450, r, 0, 7); ctx.clip(); bgDark(ctx, 1450); kidneyCut(ctx, 700, 1450, .42, { t: u }); ctx.restore();
      ctx.beginPath(); ctx.arc(700, 1450, r, 0, 7); ctx.lineWidth = 10; ctx.strokeStyle = "#cfd6e0"; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK2; ctx.stroke(); thick(ctx, [[700 + r * .7, 1450 + r * .7], [700 + r * 1.2, 1450 + r * 1.2]], 30, "#3a3a44"); }
    ctx.restore(); }
  flash(ctx, u, cuts);
};
const RINON = (ctx, t, u, S) => { bgDark(ctx, 1000); const z = lerp(1.1, 1, eOut(clamp(u / 1.2)));
  ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000); kidneyCut(ctx, 470, 1000, 1.0, { t: u, blood: ss(.2, .6, u), flow: ss(1.6, 2.2, u) }); ctx.restore();
  callout(ctx, 470 - 280, 1000 - 180, 110, 560, "corteza", ss(.3, .7, u), "#f2b3a6");
  callout(ctx, 470 + PYR[4].b[0] * .8, 1000 + PYR[4].b[1] * .8, 110, 1500, "médula (pirámides)", ss(.6, 1.0, u), "#ff9a9a");
  callout(ctx, 470 + 400, 1000 - 120, 960, 640, "arteria renal", ss(.4, .8, u), "#ff7a7a");
  callout(ctx, 470 + 400, 1000 - 20, 960, 780, "vena renal", ss(.8, 1.2, u), AZUL);
  callout(ctx, 470 + 120, 1000 + 20, 960, 1240, "pelvis renal", ss(1.6, 2.0, u), "#e8cf9a");
  callout(ctx, 470 + 172, 1000 + 330, 960, 1460, "uréter", ss(2.0, 2.4, u), "#e8cf9a");
};
const ORINA = (ctx, t, u, S) => { bgDark(ctx, 1050); const R0 = 400, C0 = [540, 1060], Rr = rng(4);
  ctx.save(); ctx.beginPath(); ctx.arc(...C0, R0, 0, 7); ctx.clip(); const bg = ctx.createRadialGradient(C0[0] - 100, C0[1] - 120, 40, ...C0, R0); bg.addColorStop(0, "#f6e27a"); bg.addColorStop(1, "#9a7a1a"); ctx.fillStyle = bg; ctx.fillRect(0, 600, 1080, 900);
  for (let i = 0; i < 90; i++) { const kind = i < 22 ? 0 : i < 40 ? 1 : 2, appear = kind === 0 ? ss(2.3, 2.8, u) : kind === 1 ? ss(3.1, 3.6, u) : ss(4.0, 4.6, u);
    const px = C0[0] + (Rr() * 2 - 1) * 360 + 20 * Math.sin(u * (1 + Rr()) + i), py = C0[1] + (Rr() * 2 - 1) * 360 + 20 * Math.cos(u * (1 + Rr()) + i); ionAt(ctx, px, py, kind, 2.2, appear); }
  ctx.restore(); ctx.beginPath(); ctx.arc(...C0, R0, 0, 7); ctx.lineWidth = 14; ctx.strokeStyle = "#2a2a30"; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(220,230,240,.6)"; ctx.stroke();
  callout(ctx, 430, 920, 110, 580, "calcio", ss(2.5, 2.9, u), "#e9edf5");
  callout(ctx, 680, 1150, 960, 580, "oxalato", ss(3.3, 3.7, u), "#7CFFB0");
  callout(ctx, 600, 1300, 960, 1560, "otras sustancias disueltas", ss(4.2, 4.6, u), "#f6e27a");
  readout(ctx, 90, 1560, "ORINA AL MICROSCOPIO", "disuelto", "todo en solución", ss(.4, .9, u), "#f6e27a");
};
const DISUELTO = (ctx, t, u, S) => { bgDark(ctx, 1050);
  beaker(ctx, 540, 1080, 1.05, { level: .85, t: u, n: 60, tint: .2 });
  const fall = clamp((u - 2.9) / .6), dis = ss(3.4, 4.6, u); if (u > 2.9 && dis < 1) { ctx.save(); ctx.globalAlpha = 1 - dis; ctx.translate(560, lerp(560, 860, eIO(fall))); ctx.rotate(u); ctx.fillStyle = "#fbfbf8"; ctx.fillRect(-40, -40, 80, 80); stroke(ctx, 2, "rgba(120,120,130,.8)"); ctx.restore(); }
  callout(ctx, 540 - 180, 1100, 110, 1560, "calcio y oxalato separados", ss(.5, 1.0, u), "#e9edf5");
  readout(ctx, 600, 520, "AGUA", "suficiente", "", ss(.3, .8, u), "#7cc8ff");
};
const CAFE = (ctx, t, u, S) => { bgToon(ctx, "#4a3020", "#120a06", 540, 1100); bokeh(ctx, t, 14, 11);
  const n = Math.min(6, Math.floor(u * 2.4)), [sx, sy] = shake(u, 3 + 3 * ss(1, 3, u));
  ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1560, 1300, 500); }, "#6a4630", 7);
  for (let i = 0; i < n; i++) taza(ctx, 160 + (i % 3) * 30 + (i > 2 ? 760 : 0) - (i % 3) * 60, 1500 - Math.floor((i % 3)) * 150, .8, (i % 2 ? .05 : -.05), u);
  botella(ctx, 960, 1470, .45 * (1 - ss(0, .3, u) * 0), .5); // botella de agua olvidada (acostada)
  chavo(ctx, 540 + sx, 1070 + sy, .9, { t: u, body: true, look: [.4 * Math.sin(u * 13), .2], wide: true, brows: [26, 30], tilt: [.1, -.1], mouth: "grin", sweat: ss(1, 2, u), arms: { L: [-250, 760], R: [260, 520] }, holdR: (hx, hy) => taza(ctx, hx + 10, hy - 50, .8, -.1, u) });
};
const CONCENTRA = (ctx, t, u, S) => { bgDark(ctx, 1050); const lv = lerp(.85, .32, eIO(clamp(u / 1.6))), [sx, sy] = shake(u, 4 * ss(1.6, 2, u));
  beaker(ctx, 540 + sx, 1080 + sy, 1.05, { level: lv, t: u * (1 + 2 * ss(1.6, 2, u)), n: 60, tint: lerp(.2, 1, eIO(clamp(u / 1.6))) });
  readout(ctx, 90, 520, "ORINA", "concentrada", "poca agua", ss(.4, .9, u), AMB);
  callout(ctx, 540, 1240, 960, 1560, "ya no cabe todo disuelto", ss(1.6, 2.0, u), "#ff7a6a");
};
const AMOR = (ctx, t, u, S) => { bgToon(ctx, "#5e2150", "#140812", 540, 1100); bokeh(ctx, t, 16, 13);
  const see = ss(2.0, 2.3, u), love = ss(3.0, 3.3, u), hug = eIO(clamp((u - 4.2) / .8)), born = eBack(clamp((u - 6.4) / .5)), party = ss(5.3, 5.45, u);
  const xa = lerp(220, 400, hug), xb = lerp(810, 680, hug), yy = 1200 + 200 * born;
  ionToon(ctx, xa, yy, 1.45, "ca", { t: u, look: see ? [.9, 0] : [-.5, -.3], mood: love ? "smile" : "flat", blush: love });
  ionToon(ctx, xb, yy, 1.2, "ox", { t: u, look: see ? [-.9, 0] : [.5, -.3], mood: love ? "smile" : "flat", blush: love });
  if (love > 0 && born < 1) for (let i = 0; i < 5; i++) { const ph = (u * .6 + i / 5) % 1; ctx.save(); ctx.globalAlpha = love * Math.sin(ph * Math.PI); ctx.translate(540 + Math.sin(i * 2 + u) * 120, 1000 - ph * 400); ctx.scale(.8, .8);
    ink(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.closePath(); }, "#ff5d8a", 5); ctx.restore(); }
  if (born > 0) { halo(ctx, 540, 950, 300 * born, "rgba(160,220,255,.45)"); cristalToon(ctx, 540, 900, 1.25 * born, { t: u, mood: "smile" }); }
  confeti(ctx, u, party, 5);
  flash(ctx, u, [5.3]);
};
const CRISTAL = (ctx, t, u, S) => { bgDark(ctx, 1000); const grow = [2.4, 3.7, 4.66, 5.6, 6.1].filter((c) => u >= c).length, gs = 1 + grow * .16 + .05 * Math.sin(u * 3), on = ss(6.8, 7.4, u);
  const rot = u * .6; for (let k = 0; k <= grow; k++) octa(ctx, 470, 1040, (1 + k * .16) * 1.45, rot, k === grow ? 1 * (1 - on) : .25 * (1 - on), k === 0 ? .8 : 0);
  // iones que llegan y se pegan
  for (const [c, dir] of [[2.4, -1], [3.7, 1], [4.66, -1]]) { const p = clamp((u - c + .6) / .6); if (p <= 0 || p >= 1) continue; ionAt(ctx, lerp(420 + dir * 460, 420 + dir * 120, eIO(p)), lerp(700, 960, p), 0, 3); ionAt(ctx, lerp(420 - dir * 460, 420 - dir * 110, eIO(p)), lerp(1380, 1100, p), 1, 3); }
  onion(ctx, 540, 1080, 1.7 * on, on, u);
  readout(ctx, 90, 520, "CAPAS DEL CRISTAL", String(grow + 1), "", ss(.4, .9, u) * (1 - on), "#9fd4f5");
  callout(ctx, 470 + 120, 1040 - 190, 960, 560, "oxalato de calcio", ss(.6, 1.1, u) * (1 - on), "#9fd4f5");
  callout(ctx, 540 - 220, 1080 + 200, 110, 1600, "corte: capas como cebolla", ss(7.0, 7.4, u), "#e2c48c");
};
const PEGADO = (ctx, t, u, S) => { bgDark(ctx, 1050);
  // pared del riñón (papila) a la izquierda y orina fluyendo
  const wall = spline([[-100, 500], [200, 640], [330, 900], [300, 1200], [140, 1500], [-100, 1650]], 12);
  ctx.save(); ctx.beginPath(); wall.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineTo(-200, 1700); ctx.lineTo(-200, 450); ctx.closePath();
  const wg = ctx.createLinearGradient(0, 0, 340, 0); wg.addColorStop(0, "#6e2430"); wg.addColorStop(1, "#d07a76"); ctx.fillStyle = wg; ctx.fill(); ctx.clip(); const Rr = rng(2); for (let i = 0; i < 300; i++) { ctx.beginPath(); ctx.arc(Rr() * 340, 480 + Rr() * 1200, 1.5 + Rr() * 3, 0, 7); ctx.fillStyle = Rr() < .5 ? "rgba(255,210,200,.25)" : "rgba(80,20,25,.3)"; ctx.fill(); } ctx.restore();
  line(ctx, wall, 3, "rgba(255,220,215,.7)");
  halo(ctx, 760, 1100, 620, "rgba(246,226,122,.22)");
  for (let i = 0; i < 9; i++) { const ph = ((u * .22 + i / 9) % 1), x = lerp(380, 1180, ph) + 40 * Math.sin(i * 3), y = 600 + i * 120 + ph * 80; octa(ctx, x, y, .3, u + i, Math.sin(ph * Math.PI)); }
  const stick = eOut(clamp((u - 3.0) / .8)); { const x = lerp(700, 330, stick), y = lerp(760, 960, stick); octa(ctx, x, y, .4, u * (1 - stick) + 1, 1, stick); if (stick > .9) { ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, 330, 960, 30, "rgba(255,200,80,.4)", .6 + .4 * Math.sin(u * 5)); ctx.restore(); } }
  callout(ctx, 340, 960, 960, 600, "se queda pegado", ss(3.6, 4.0, u), AMB);
  callout(ctx, 180, 1300, 110, 1600, "pared del riñón (papila)", ss(4.8, 5.2, u), "#f2b3a6");
  callout(ctx, 800, 1300, 960, 1500, "la mayoría se va con la orina", ss(.4, .9, u), "#f6e27a");
};
const FIESTA = (ctx, t, u, S) => { bgToon(ctx, "#5e2150", "#140812", 540, 1100); confeti(ctx, u, .6, 9);
  ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1600, 1300, 400); }, "#3a2848", 6);
  ink(ctx, () => { ctx.beginPath(); ctx.roundRect(720, 820, 300, 800, 8); }, "#ffe8b0", 6); halo(ctx, 870, 1200, 300, "rgba(255,230,160,.4)");
  for (let i = 0; i < 3; i++) { const p = clamp(u / 2.4 + i * .3) % 1; octa(ctx, lerp(620, 1000, p), 1350 - i * 30, .3, u + i, 1 - p); }
  sofa(ctx, 280, 1560, .6); thick(ctx, [[620, 1230], [735, 1150]], 24, "#9fd4f5"); thick(ctx, [[620, 1330], [735, 1400]], 24, "#9fd4f5");
  cristalToon(ctx, 560, 1280, 1.0, { t: u, mood: "grin", hat: 1, look: [-.8, 0] });
};
const CRECE = (ctx, t, u, S) => { bgDark(ctx, 1050);
  kidneyCut(ctx, 640, 1050, 1.15, { t: u, stone: lerp(.6, 3.2, eIO(clamp(u / 5))) });
  const { a } = PYR[2]; callout(ctx, 640 + a[0] * 1.15, 1050 + a[1] * 1.15, 110, 1560, "cálculo creciendo", ss(.4, .9, u), AMB);
  readout(ctx, 90, 480, "TIEMPO", u < 3.2 ? "semanas" : "meses", "", ss(2.1, 2.5, u), AMB);
};
const DATO = (ctx, t, u, S) => { bgDark(ctx, 1050);
  for (let i = 0; i < 4; i++) { const x = 180 + i * 240, lit = i < 3 && u > .3 + i * .25, a = ss(.05 + i * .1, .4 + i * .1, u); if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a; if (lit) { ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, x, 1000, 50, "rgba(255,200,80,.35)", .7); ctx.restore(); } stoneReal(ctx, x, 1000, .75, { seed: 3 + i }); if (!lit) { ctx.globalAlpha = a * .55; ctx.beginPath(); ctx.arc(x, 1000, 95, 0, 7); ctx.fillStyle = "#111113"; ctx.fill(); } ctx.restore(); }
  readout(ctx, 90, 1230, "SON DE CALCIO", "3 de 4", "cálculos", ss(.6, 1.1, u), AMB);
  callout(ctx, 180, 1000, 110, 640, "oxalato de calcio: el más común", ss(3.6, 4.1, u), "#9fd4f5");
};
const RENTA = (ctx, t, u, S) => { bgToon(ctx, "#7a2a36", "#1a0810", 540, 1100);
  ctx.save(); ctx.globalAlpha = .9; ctx.translate(540, 1150); ctx.scale(2.6, 2.6); KID(ctx); ctx.fillStyle = "rgba(181,68,76,.35)"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(42,26,24,.5)"; ctx.stroke(); ctx.restore();
  sofa(ctx, 520, 1450, 1.15); piedraToon(ctx, 500, 1220, 1.4, { t: u, mood: "smile", glasses: 1 });
  thick(ctx, [[620, 1260], [740, 1160]], 26, "#c9a66b"); ctx.save(); ctx.translate(760, 1110); ink(ctx, () => { ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(30, -60); ctx.lineTo(16, 40); ctx.lineTo(-16, 40); ctx.closePath(); }, "rgba(255,160,90,.85)", 4); line(ctx, [[10, -60], [26, -110]], 5, "#ff5d8a"); ctx.restore();
  for (let i = 0; i < 3; i++) { const ph = (u * .5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.translate(300 + i * 60, 1100 - ph * 250); ctx.font = "60px PopX"; ctx.fillStyle = "#ffe14a"; ctx.fillText("z", 0, 0); ctx.restore(); }
};
const MUDANZA = (ctx, t, u, S) => { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 15);
  ink(ctx, () => { ctx.beginPath(); ctx.rect(-100, 1600, 1300, 400); }, "#3a3048", 6);
  ink(ctx, () => { ctx.beginPath(); ctx.ellipse(900, 1600, 170, 70, 0, 0, 7); }, "#120c10", 6); // entrada del uréter
  const X = lerp(120, 700, eIO(clamp(u / 2.6))), bob = Math.abs(Math.sin(u * 9)) * 14;
  caja(ctx, X - 230, 1530, .8, -.08); caja(ctx, X, 1110 - bob, 1.0, .05); piedraToon(ctx, X, 1420 - bob, 1.5, { t: u, mood: "smile", look: [.8, 0] });
};
const URETER = (ctx, t, u, S) => { bgDark(ctx, 1050); const stuck = ss(.8, 1.1, u), k = Math.min(1, eOut(clamp(u / .9)));
  const { sx, sy } = urinario(ctx, S, u, { k, stuck, t: u });
  if (stuck > 0) for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + .4, r = 70 + 10 * Math.sin(u * 10); arrowHead(ctx, sx + Math.cos(an) * r, sy + Math.sin(an) * r, an + Math.PI, 18, `rgba(255,120,100,${stuck})`); }
  callout(ctx, 380 - 120, 700 - 120, 110, 560, "riñón", ss(.2, .6, u), "#f2b3a6");
  callout(ctx, sx, sy, 960, sy - 80, "piedra atorada", ss(1.0, 1.4, u), "#ff7a6a");
  callout(ctx, 570, 1300, 960, 1500, "uréter: unos milímetros de ancho", ss(1.6, 2.0, u), "#e8cf9a");
  callout(ctx, 450, 1440, 110, 1620, "vejiga", ss(2.4, 2.8, u), "#d98a86");
};
const DOLOR = (ctx, t, u, S) => { bgDark(ctx, 1050); const bs = .8, bx = 540 - 260 * bs, by = 500, P = (p) => [bx + p[0] * bs, by + p[1] * bs];
  ctx.save(); ctx.globalAlpha = ss(0, .4, u); ctx.translate(bx, by); ctx.scale(bs, bs); ctx.drawImage(S.body, 0, 0); ctx.restore();
  const pts = [[330, 560], [372, 660], [300, 790]], when = [1.42, 2.38, 3.36];
  ctx.save(); ctx.globalCompositeOperation = "lighter"; pts.forEach((p, i) => { const a = ss(when[i], when[i] + .3, u); const [x, y] = P(p); glowDot(ctx, x, y, 40, "rgba(255,60,40,.55)", a * (.7 + .3 * Math.sin(u * 8 + i))); }); ctx.restore();
  const path = spline(pts.map(P), 10), shown = clamp((u - 1.42) / 2.2); if (shown > 0) line(ctx, path.slice(0, Math.max(2, Math.round(path.length * shown))), 6, "rgba(255,90,70,.8)", [12, 10]);
  callout(ctx, ...P(pts[0]), 960, 600, "espalda (zona lumbar)", ss(1.4, 1.8, u), "#ff7a6a");
  callout(ctx, ...P(pts[1]), 960, 980, "costado", ss(2.4, 2.8, u), "#ff7a6a");
  callout(ctx, ...P(pts[2]), 110, 1400, "ingle", ss(3.4, 3.8, u), "#ff7a6a");
};
const ANCESTROS = (ctx, t, u, S) => { bgToon(ctx, "#3d2c40", "#110b14", 540, 1100); bokeh(ctx, t, 14, 17);
  const a = ss(.3, .8, u); ancestro(ctx, 270, 760, .9, a, u, 0); ancestro(ctx, 820, 720, .85, a, u, 1);
  const [sx, sy] = shake(u, 3); chavo(ctx, 540 + sx, 1320 + sy, .85, { t: u, body: true, look: [0, -.9], lid: .3, brows: [24, 24], tilt: [.45, .45], mouth: "wavy", sweat: 1, arms: { L: [-120, 700], R: [120, 690] } });
};
const AGUA_SC = (ctx, t, u, S) => { bgToon(ctx, "#1f4a6a", "#061018", 540, 1100); bokeh(ctx, t, 16, 19);
  const sip = ss(.3, .8, u), [sx] = [0]; rinonToon(ctx, 860, 1420, .5, { t: u, mood: "happy", helmet: 1 - ss(1.8, 2.3, u), look: [-.6, -.2] });
  chavo(ctx, 460, 1060, .92, { t: u, body: true, look: [.3, -.4], lid: sip ? .45 : 0, brows: [10, 10], mouth: sip ? "flat" : "smile", arms: { L: [-250, 760], R: [lerp(260, 170, sip), lerp(700, 330, sip)] }, holdR: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(lerp(0, -.5, sip)); botella(ctx, 0, lerp(-110, -95, sip), .9); ctx.restore(); } });
  for (let i = 0; i < 4; i++) { const ph = (u * 1.5 + i / 4) % 1; ctx.save(); ctx.globalAlpha = sip * Math.sin(ph * Math.PI); sweatDrop(ctx, 420 + i * 30, 1170 + ph * 60, .6, 1); ctx.restore(); }
};
const DILUIDO = (ctx, t, u, S) => { bgDark(ctx, 1050); const lv = lerp(.32, .9, eIO(clamp(u / 1.6)));
  beaker(ctx, 540, 1080, 1.05, { level: lv, t: u, n: 60, tint: lerp(1, .15, eIO(clamp(u / 1.6))), clump: lerp(.9, 0, ss(.6, 2.4, u)) });
  readout(ctx, 90, 520, "ORINA", "diluida", "mucha agua", ss(.3, .8, u), "#7cc8ff");
  callout(ctx, 540, 1180, 960, 1560, "los cristales no se juntan", ss(1.5, 1.9, u), "#9fd4f5");
};
const FINAL = (ctx, t, u, S) => { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 16, 21);
  const thr = clamp((u - 1.2) / .9), wink = u > 3.3 && u < 4.0;
  rinonToon(ctx, 780, 1320, .65, { t: u, mood: "happy", helmet: 1 - thr, look: [-.5, 0] });
  if (thr > 0 && thr < 1) { ctx.save(); ctx.translate(lerp(760, 1200, thr), lerp(1180, 700, thr) + 400 * thr * thr); ctx.rotate(thr * 8); ink(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 70, 20, 0, 0, 7); }, "#e8b820", 4); ctx.restore(); }
  chavo(ctx, 330, 1080, .78, { t: u, body: true, look: [0, 0], mouth: "smile", brows: [10, 10], wink, arms: { L: [-250, 760], R: [250, 560] }, holdR: (hx, hy) => botella(ctx, hx, hy - 120, .8, .15) });
  if (u > 3.2) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + u; ctx.save(); ctx.globalAlpha = ss(3.2, 3.5, u) * (.5 + .5 * Math.sin(u * 6 + i)); ctx.translate(330 + Math.cos(a) * 340, 900 + Math.sin(a) * 300); ink(ctx, () => { ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 10 : 26, an = k * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); }, "#ffe14a", 4); ctx.restore(); }
};
// ================================================================ montaje
const SCN = [HOOK, RINON, ORINA, DISUELTO, CAFE, CONCENTRA, AMOR, CRISTAL, PEGADO, FIESTA, CRECE, DATO, RENTA, MUDANZA, URETER, DOLOR, ANCESTROS, AGUA_SC, DILUIDO, FINAL];
const FOC = SCN.map(() => [540, 1100]);
const ZM = SCN.map((_, k) => [0, 4, 6, 9, 12, 13, 16, 17, 19].includes(k) ? [1, 1] : [1, 1.04]);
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
  name: "calculos", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const body = makeBody(), bodyLit = C.createCanvas(body.width, body.height), bl = bodyLit.getContext("2d"); bl.drawImage(body, 0, 0); bl.globalCompositeOperation = "source-atop"; bl.fillStyle = "rgba(255,170,60,.55)"; bl.fillRect(0, 0, body.width, body.height);
    return { off, grain, brain: makeBrain(), body, bodyLit };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const toon = (kk) => [0, 4, 6, 9, 12, 13, 16, 17, 19].includes(kk);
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
