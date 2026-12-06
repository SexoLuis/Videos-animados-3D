// sincope.mjs — "¿Por qué hay gente que se desmaya al ver sangre?" (síncope vasovagal), 51 s, estilo
// ilustración científica realista (lámina oscura, anatomía con volumen, etiquetas, FIG. numeradas).
// Escenas sincronizadas con la narración de ElevenLabs (voz "Mark").
//   node sincope.mjs sheet 1,8,16,24,30,38,46 | jpg A B   ·   bash kit/scripts/render_por_tramos.sh sincope.mjs 51
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = path.join(HERE, "kit/lib");
const C = await import(path.join(LIB, "core.mjs"));
const { clamp, lerp, ss, eOut, eIO, eBack, at, line, ellipse, stroke, fill, rng, rad, smooth } = C;
const { run } = await import(path.join(LIB, "film.mjs"));
const { GlobalFonts } = await import(path.join(HERE, "kit/node_modules/@napi-rs/canvas/index.js"));
GlobalFonts.registerFromPath(path.join(HERE, "fuentes/Poppins-Bold.ttf"), "PopB");

const W = 1080, H = 1920, FPS = 30, DUR = 51;
// inicio de cada lámina (s), según los tiempos de la narración
const START = [0, 5.2, 12.8, 21.7, 27.6, 34.5, 42.4], LEN = (k) => (START[k + 1] ?? DUR) - START[k];

// ---------------------------------------------------------------- utilidades de textura
function vnoise(seed) { const h = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453; return x - Math.floor(x); };
  return (x, y) => { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); }; }
function fbm(n, x, y) { let a = 0, f = 1, w = .5; for (let o = 0; o < 4; o++) { a += w * n(x * f, y * f); f *= 2; w *= .5; } return a; }
function mottle(w, h, seed, c0, c1, scale = 90) { const c = C.createCanvas(w, h), g = c.getContext("2d"), img = g.createImageData(w, h), n = vnoise(seed);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fbm(n, x / scale, y / scale), k = (y * w + x) * 4; for (let q = 0; q < 3; q++) img.data[k + q] = lerp(c0[q], c1[q], v); img.data[k + 3] = 255; }
  g.putImageData(img, 0, 0); return c; }
const cub = (p0, p1, p2, p3, t) => { const m = 1 - t; return [m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]; };
const polyAt = (P, k) => { // punto a la fracción k de una polilínea
  const L = []; let tot = 0; for (let i = 0; i < P.length - 1; i++) { const d = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); L.push(d); tot += d; }
  let r = clamp(k) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const q = L[i] ? r / L[i] : 0; return [lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q)]; } r -= L[i]; } return P[0]; };
const bez = (p0, p1, p2, p3, n = 40) => Array.from({ length: n + 1 }, (_, i) => cub(p0, p1, p2, p3, i / n));

// ---------------------------------------------------------------- fondo de lámina
function bgDark(ctx, cy = 1000) {
  ctx.save(); ctx.fillStyle = "#111113"; ctx.fillRect(-600, -600, W + 1200, H + 1400);
  ctx.strokeStyle = "rgba(255,255,255,.045)"; ctx.lineWidth = 1.2;
  for (let x = -540; x < W + 540; x += 54) { ctx.beginPath(); ctx.moveTo(x, -600); ctx.lineTo(x, H + 800); ctx.stroke(); }
  for (let y = -594; y < H + 800; y += 54) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(W + 600, y); ctx.stroke(); }
  const g = ctx.createRadialGradient(540, cy, 20, 540, cy, 700); g.addColorStop(0, "rgba(120,120,128,.30)"); g.addColorStop(.5, "rgba(70,70,76,.12)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1400);
  ctx.restore();
}

// ---------------------------------------------------------------- piezas de lámina: etiquetas, pie de figura, escala
function callout(ctx, x, y, tx, ty, text, a = 1, col = "#EDE6DA") {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.font = "34px PopB"; const tw = ctx.measureText(text).width;
  const TM = ctx.getTransform(), minX = (40 - TM.e) / TM.a, maxX = (1040 - TM.e) / TM.a; if (tx > x && tx + 10 + tw > maxX) tx = maxX - 10 - tw; if (tx <= x && tx - 10 - tw < minX) tx = minX + 10 + tw;
  const ex = tx + (tx > x ? -8 : 8); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ty); ctx.lineTo(tx, ty); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = "middle"; ctx.textAlign = tx > x ? "left" : "right"; ctx.fillStyle = col; ctx.shadowColor = "rgba(0,0,0,.85)"; ctx.shadowBlur = 8; ctx.fillText(text, tx + (tx > x ? 10 : -10), ty);
  ctx.restore();
}
function figCap(ctx, n, text, a = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.globalAlpha = .7 * a; ctx.fillStyle = "#0c0a09"; ctx.fillRect(40, 1615, 1000, 72); ctx.restore();
  ctx.save(); ctx.globalAlpha = .85 * a; ctx.font = "28px PopB"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#C9B79A";
  ctx.fillText(`FIG. ${n}`, 60, 1655); ctx.fillStyle = "#EDE6DA"; ctx.font = "26px PopB"; ctx.fillText(text, 170, 1655);
  ctx.strokeStyle = "rgba(201,183,154,.6)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(60, 1672); ctx.lineTo(1020, 1672); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function scaleBar(ctx, x, y0, y1, text, a = 1) { // barra vertical con medida comprobada
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = "#EDE6DA"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.moveTo(x - 10, y0); ctx.lineTo(x + 10, y0); ctx.moveTo(x - 10, y1); ctx.lineTo(x + 10, y1); ctx.stroke();
  ctx.font = "30px PopB"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#EDE6DA"; ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 6; ctx.fillText(text, x, y1 + 36); ctx.restore();
}
function readout(ctx, x, y, label, value, unit, a = 1, col = "#EDE6DA") { // lectura de instrumento
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  ctx.font = "26px PopB"; ctx.fillStyle = "#C9B79A"; ctx.fillText(label, x, y);
  ctx.font = "84px PopB"; ctx.fillStyle = col; ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 10; ctx.fillText(value, x, y + 86);
  const vw = ctx.measureText(value).width; ctx.font = "30px PopB"; ctx.fillStyle = "#C9B79A"; ctx.shadowBlur = 0; ctx.fillText(unit, x + vw + 12, y + 86); ctx.restore();
}
function arrowHead(ctx, x, y, ang, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s, -s * .55); ctx.lineTo(-s * .7, 0); ctx.lineTo(-s, s * .55); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function glowDot(ctx, x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, "rgba(255,255,240,1)"); g.addColorStop(.2, col); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- yema del dedo (se pinta una vez, a 2x)
function makeFinger() {
  const SC = 2, c = C.createCanvas(W * SC, 900 * SC), g = c.getContext("2d"); g.scale(SC, SC); g.translate(0, -1080); // cubre y = 1080..1980
  const shape = () => { g.beginPath(); g.moveTo(150, 2000); g.bezierCurveTo(150, 1520, 250, 1150, 540, 1140); g.bezierCurveTo(830, 1150, 930, 1520, 930, 2000); g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 60; g.shadowOffsetX = 18; g.shadowOffsetY = 20; shape(); g.fillStyle = "#c27a5c"; g.fill(); g.restore();
  g.save(); shape(); g.clip();
  g.drawImage(mottle(W / 2, 450, 11, [246, 196, 166], [214, 140, 110], 40), 0, 1080, W, 900);
  { const rg = g.createRadialGradient(470, 1260, 40, 540, 1400, 640); rg.addColorStop(0, "rgba(255,225,205,.55)"); rg.addColorStop(.55, "rgba(230,150,120,0)"); rg.addColorStop(1, "rgba(110,40,30,.65)"); g.fillStyle = rg; g.fillRect(0, 1080, W, 900); }
  // crestas de la huella dactilar (espiral)
  const R = rng(9);
  for (let r = 18; r < 700; r += 10.5) { g.beginPath(); for (let a = 0; a <= 6.3; a += .03) { const w = 1 + .025 * Math.sin(a * 5 + r * .3), px = 560 + Math.cos(a) * r * w, py = 1420 + Math.sin(a) * r * .72 * w; a ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.strokeStyle = "rgba(120,55,40,.20)"; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = "rgba(255,225,205,.12)"; g.lineWidth = 1.2; g.translate(-1.5, -1.5); g.stroke(); g.translate(1.5, 1.5); }
  for (let i = 0; i < 1400; i++) { const px = 150 + R() * 780, py = 1140 + R() * 840; ellipse(g, px, py, .9, .7); fill(g, "rgba(120,50,40,.25)"); }
  { const sg = g.createLinearGradient(150, 0, 930, 0); sg.addColorStop(0, "rgba(60,15,10,.55)"); sg.addColorStop(.25, "rgba(0,0,0,0)"); sg.addColorStop(.75, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(40,10,5,.7)"); g.fillStyle = sg; g.fillRect(0, 1080, W, 900); }
  g.restore();
  g.beginPath(); g.moveTo(205, 1700); g.bezierCurveTo(215, 1450, 300, 1170, 540, 1158); g.bezierCurveTo(700, 1162, 800, 1240, 850, 1360); stroke(g, 5, "rgba(255,235,220,.35)");
  shape(); stroke(g, 1.5, "rgba(70,25,15,.7)");
  return c;
}
function drop(ctx, x, yb, r, k = 1) { // gota de sangre brillante sobre la piel
  if (k <= 0) return; const re = r * k, h = re * 1.02;
  ctx.save(); const gl = ctx.createRadialGradient(x, yb, re * .3, x, yb, re * 2.3); gl.addColorStop(0, "rgba(200,20,30,.35)"); gl.addColorStop(1, "rgba(200,20,30,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(x, yb, re * 2.3, re * .7, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.shadowColor = "rgba(40,0,5,.85)"; ctx.shadowBlur = re * .5; ctx.shadowOffsetX = re * .18; ctx.shadowOffsetY = re * .12;
  const body = () => { ctx.beginPath(); ctx.moveTo(x - re, yb); ctx.bezierCurveTo(x - re * 1.02, yb - h * .75, x - re * .58, yb - h, x, yb - h); ctx.bezierCurveTo(x + re * .58, yb - h, x + re * 1.02, yb - h * .75, x + re, yb); ctx.bezierCurveTo(x + re * .5, yb + re * .1, x - re * .5, yb + re * .1, x - re, yb); ctx.closePath(); };
  body(); const bg = ctx.createRadialGradient(x - re * .3, yb - h * .62, re * .05, x, yb - h * .35, re * 1.25); bg.addColorStop(0, "#d8343e"); bg.addColorStop(.35, "#a10a1a"); bg.addColorStop(.75, "#62030e"); bg.addColorStop(1, "#320006"); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
  ctx.save(); body(); ctx.clip();
  { const cg = ctx.createRadialGradient(x + re * .3, yb - h * .22, 1, x + re * .3, yb - h * .22, re * .65); cg.addColorStop(0, "rgba(255,90,90,.55)"); cg.addColorStop(1, "rgba(255,60,60,0)"); ctx.fillStyle = cg; ctx.fillRect(x - re, yb - h, re * 2, h * 1.2); }
  ctx.beginPath(); ctx.ellipse(x - re * .05, yb - h * .55, re * .95, h * .5, 0, rad(200), rad(340)); stroke(ctx, re * .05, "rgba(255,200,200,.18)");
  ctx.restore();
  ellipse(ctx, x - re * .38, yb - h * .68, re * .2, re * .11, -.6); fill(ctx, "rgba(255,255,255,.92)");
  ellipse(ctx, x - re * .2, yb - h * .82, re * .06, re * .04, -.6); fill(ctx, "rgba(255,255,255,.7)");
  ellipse(ctx, x + re * .42, yb - h * .5, re * .08, re * .05, .7); fill(ctx, "rgba(255,220,220,.45)");
  body(); stroke(ctx, 1.2, "rgba(30,0,4,.8)");
}

// ---------------------------------------------------------------- ojo humano en primer plano
const EYE = { w: 1080, h: 900, ox: 540, oy: 450 };
function eyeOpening(g) { g.beginPath(); g.moveTo(-380, 30); g.bezierCurveTo(-210, -235, 230, -255, 390, 0); g.bezierCurveTo(210, 175, -200, 185, -380, 30); g.closePath(); }
function makeEye() {
  const c = C.createCanvas(EYE.w, EYE.h), g = c.getContext("2d"), R = rng(21);
  g.drawImage(mottle(EYE.w / 3, EYE.h / 3, 5, [236, 186, 158], [196, 128, 100], 30), 0, 0, EYE.w, EYE.h);
  g.translate(EYE.ox, EYE.oy);
  { const vg = g.createRadialGradient(0, 0, 200, 0, 0, 640); vg.addColorStop(0, "rgba(255,230,210,.25)"); vg.addColorStop(1, "rgba(70,25,15,.55)"); g.fillStyle = vg; g.fillRect(-540, -450, 1080, 900); }
  for (let i = 0; i < 2500; i++) { ellipse(g, -540 + R() * 1080, -450 + R() * 900, .9, .7); fill(g, "rgba(110,50,35,.22)"); }
  // pliegue del párpado y arrugas finas
  for (const [o, a] of [[0, .45], [14, .2]]) { g.beginPath(); g.moveTo(-360, -40 - o); g.bezierCurveTo(-220, -330 - o, 240, -350 - o, 380, -60 - o); stroke(g, 5 - o * .2, `rgba(90,35,25,${a})`); }
  { g.save(); g.beginPath(); g.moveTo(-360, -40); g.bezierCurveTo(-220, -330, 240, -350, 380, -60); g.lineTo(380, 40); g.lineTo(-380, 40); g.closePath(); g.clip();
    const lg = g.createLinearGradient(0, -330, 0, -120); lg.addColorStop(0, "rgba(80,30,20,.35)"); lg.addColorStop(1, "rgba(255,215,190,.18)"); g.fillStyle = lg; g.fillRect(-400, -360, 800, 400); g.restore(); }
  for (let i = 0; i < 9; i++) { const y = 120 + i * 12; g.beginPath(); g.moveTo(-300 + i * 8, y + 60); g.quadraticCurveTo(0, y + 130, 300 - i * 8, y + 40); stroke(g, 1.2, "rgba(110,45,30,.18)"); }
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(400, -10 + i * 16); g.quadraticCurveTo(470, -20 + i * 22, 520, -40 + i * 30); stroke(g, 1.2, "rgba(110,45,30,.22)"); }
  // borde del párpado (húmedo, rosado) y globo ocular
  g.save(); g.scale(1.04, 1.1); eyeOpening(g); g.restore(); fill(g, "#b86a62");
  g.save(); eyeOpening(g); g.clip();
  { const sg = g.createRadialGradient(0, -10, 60, 0, 0, 430); sg.addColorStop(0, "#f7f2ec"); sg.addColorStop(.55, "#ebe0d8"); sg.addColorStop(.85, "#cdb2aa"); sg.addColorStop(1, "#9a7470"); g.fillStyle = sg; g.fillRect(-400, -260, 800, 460); }
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1; let x = side * (360 - R() * 40), y = -40 + R() * 120, a = side > 0 ? Math.PI + (R() - .5) * .8 : (R() - .5) * .8, w = 2.2;
    g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 22; s++) { a += (R() - .5) * .6; x += Math.cos(a) * 7; y += Math.sin(a) * 7; g.lineTo(x, y); if (Math.abs(x) < 200) break; } stroke(g, w * (.4 + R() * .6), "rgba(190,40,50,.45)"); }
  // iris: fibras radiales, collarete, criptas, anillo límbico
  const IR = 178, iy = -10;
  { const ig = g.createRadialGradient(0, iy, 10, 0, iy, IR); ig.addColorStop(0, "#1c120a"); ig.addColorStop(.32, "#7a5a2a"); ig.addColorStop(.42, "#b88c44"); ig.addColorStop(.7, "#6e5a34"); ig.addColorStop(.92, "#3a2a18"); ig.addColorStop(1, "#140c06"); g.beginPath(); g.arc(0, iy, IR, 0, 7); g.fillStyle = ig; g.fill(); }
  for (let i = 0; i < 900; i++) { const a = R() * 6.283, r0 = IR * (.28 + R() * .2), r1 = IR * (.6 + R() * .38), wob = (R() - .5) * .08;
    g.beginPath(); g.moveTo(Math.cos(a) * r0, iy + Math.sin(a) * r0); g.quadraticCurveTo(Math.cos(a + wob) * (r0 + r1) / 2, iy + Math.sin(a + wob) * (r0 + r1) / 2, Math.cos(a) * r1, iy + Math.sin(a) * r1);
    stroke(g, .6 + R() * 1.2, i % 3 ? "rgba(225,185,110,.28)" : "rgba(30,18,8,.35)"); }
  for (let i = 0; i < 26; i++) { const a = R() * 6.283, r = IR * (.45 + R() * .35); ellipse(g, Math.cos(a) * r, iy + Math.sin(a) * r, 5 + R() * 7, 2 + R() * 3, a); fill(g, "rgba(25,14,6,.45)"); }
  g.beginPath(); for (let a = 0; a <= 6.3; a += .05) { const r = IR * (.4 + .03 * Math.sin(a * 13)); a ? g.lineTo(Math.cos(a) * r, iy + Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, iy + Math.sin(a) * r); } stroke(g, 3, "rgba(235,200,130,.45)");
  g.beginPath(); g.arc(0, iy, IR, 0, 7); stroke(g, 6, "rgba(15,8,4,.75)");
  // sombra del párpado superior sobre el globo
  { const lg = g.createLinearGradient(0, -240, 0, -40); lg.addColorStop(0, "rgba(40,15,10,.75)"); lg.addColorStop(1, "rgba(40,15,10,0)"); g.fillStyle = lg; g.fillRect(-400, -260, 800, 240); }
  { const lg = g.createLinearGradient(0, 180, 0, 90); lg.addColorStop(0, "rgba(60,20,15,.4)"); lg.addColorStop(1, "rgba(60,20,15,0)"); g.fillStyle = lg; g.fillRect(-400, 80, 800, 120); }
  g.restore();
  ellipse(g, -352, 26, 26, 20, .2); fill(g, "#d97f84"); ellipse(g, -356, 20, 8, 5); fill(g, "rgba(255,255,255,.5)");
  g.beginPath(); g.moveTo(-340, 50); g.bezierCurveTo(-180, 160, 200, 150, 370, 14); stroke(g, 2.2, "rgba(255,245,240,.6)");
  eyeOpening(g); stroke(g, 2, "rgba(60,20,12,.75)");
  // pestañas
  for (let i = 0; i < 64; i++) { const t = .05 + i / 64 * .9 + (R() - .5) * .012, p = cub([-380, 30], [-210, -235], [230, -255], [390, 0], t), d = cub([-380, 30], [-210, -235], [230, -255], [390, 0], t + .01);
    const nx = d[1] - p[1], ny = -(d[0] - p[0]), nl = Math.hypot(nx, ny) || 1, len = (55 + R() * 45) * Math.sin(Math.PI * t) + 20, curl = (t - .5) * 1.4;
    const ex = p[0] - nx / nl * len * .2 + curl * len * .5 + (R() - .5) * 22, ey = p[1] - Math.abs(ny / nl) * len;
    g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] + curl * len * .1, p[1] - len * .7, ex, ey); stroke(g, 2.6 - R(), "rgba(22,14,10,.9)"); }
  for (let i = 0; i < 40; i++) { const t = .1 + i / 40 * .82, p = cub([390, 0], [210, 175], [-200, 185], [-380, 30], t), len = 14 + R() * 16;
    g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0], p[1] + len * .7, p[0] + (t - .5) * 18, p[1] + len); stroke(g, 1.4, "rgba(30,18,12,.75)"); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "destination-in"; g.translate(EYE.ox, EYE.oy); g.scale(1, .78);
  { const fg = g.createRadialGradient(0, 0, 300, 0, 0, 560); fg.addColorStop(0, "rgba(0,0,0,1)"); fg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fg; g.fillRect(-540, -600, 1080, 1200); }
  g.globalCompositeOperation = "source-over";
  return c;
}
function eyeAt(ctx, S, cx, cy, s, pupil = 70, reflect = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 50; ctx.drawImage(S.eye, -EYE.ox, -EYE.oy); ctx.restore();
  ctx.save(); eyeOpening(ctx); ctx.clip();
  { const pg = ctx.createRadialGradient(0, -10, pupil * .7, 0, -10, pupil * 1.12); pg.addColorStop(0, "#030202"); pg.addColorStop(.85, "rgba(5,3,2,.95)"); pg.addColorStop(1, "rgba(5,3,2,0)"); ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, -10, pupil * 1.12, 0, 7); ctx.fill(); }
  { const lg = ctx.createLinearGradient(0, -240, 0, -40); lg.addColorStop(0, "rgba(40,15,10,.55)"); lg.addColorStop(1, "rgba(40,15,10,0)"); ctx.fillStyle = lg; ctx.fillRect(-400, -260, 800, 240); }
  // reflejos en la córnea: ventana de luz y la gota roja
  ctx.save(); ctx.globalAlpha = .85; ctx.transform(1, 0, -.18, 1, 0, 0); C.rrect && ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-78, -98, 46, 58, 8) : ctx.rect(-78, -98, 46, 58); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill(); ctx.restore();
  if (reflect > 0) { ctx.save(); ctx.globalAlpha = reflect; ellipse(ctx, 42, -36, 13, 15); { const rg = ctx.createRadialGradient(38, -42, 1, 42, -36, 15); rg.addColorStop(0, "#ff6a6a"); rg.addColorStop(.6, "#b0101e"); rg.addColorStop(1, "rgba(120,0,10,.2)"); fill(ctx, rg); } ellipse(ctx, 38, -42, 3, 2); fill(ctx, "#fff"); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(-20, -30, 170, 120, -.3, rad(190), rad(260)); stroke(ctx, 3, "rgba(255,255,255,.18)");
  ctx.restore(); ctx.restore();
}

// ---------------------------------------------------------------- encéfalo en vista lateral (mira a la izquierda)
const BR = { w: 1000, h: 820, ox: 500, oy: 410, stem: [640, 800], cortex: [430, 260] };
const CEREBRUM = [[120, 430], [128, 330], [190, 225], [300, 148], [440, 108], [590, 110], [720, 155], [830, 240], [890, 350], [880, 450], [820, 520], [720, 545], [630, 560], [550, 590], [455, 612], [360, 600], [275, 615], [200, 590], [140, 520]];
function makeBrain() {
  const c = C.createCanvas(BR.w, BR.h), g = c.getContext("2d"), R = rng(77);
  // tronco encefálico (detrás)
  { g.save(); g.beginPath(); g.moveTo(560, 540); g.bezierCurveTo(600, 640, 600, 720, 600, 805); g.lineTo(680, 805); g.bezierCurveTo(690, 720, 700, 620, 690, 530); g.closePath();
    const sg = g.createLinearGradient(590, 0, 690, 0); sg.addColorStop(0, "#8a5652"); sg.addColorStop(.45, "#e2b8ac"); sg.addColorStop(1, "#7a4a48"); g.fillStyle = sg; g.fill(); stroke(g, 1.5, "rgba(70,30,35,.7)");
    for (let y = 600; y < 800; y += 14) { g.beginPath(); g.moveTo(602, y); g.quadraticCurveTo(640, y + 6, 684, y - 2); stroke(g, 1, "rgba(110,60,60,.35)"); } g.restore(); }
  // cerebelo con folias
  { g.save(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 24; g.shadowOffsetY = 10; ellipse(g, 745, 585, 160, 92, -.12); const cg = g.createRadialGradient(720, 550, 10, 745, 585, 170); cg.addColorStop(0, "#e6aaa4"); cg.addColorStop(.6, "#b87076"); cg.addColorStop(1, "#6e3a42"); fill(g, cg); g.restore();
    g.save(); ellipse(g, 745, 585, 160, 92, -.12); g.clip(); for (let i = 0; i < 26; i++) { g.beginPath(); const y = 500 + i * 7.5; g.moveTo(590, y + 30); g.quadraticCurveTo(745, y - 20 + Math.sin(i) * 4, 905, y + 10); stroke(g, 1.4, "rgba(90,35,45,.55)"); g.translate(0, -1.5); stroke(g, .8, "rgba(255,225,220,.25)"); g.translate(0, 1.5); } g.restore();
    ellipse(g, 745, 585, 160, 92, -.12); stroke(g, 1.5, "rgba(70,30,35,.7)"); }
  // cerebro: base, circunvoluciones (surcos oscuros + crestas claras), cisuras principales
  const shape = () => smooth(g, CEREBRUM, true);
  g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 40; g.shadowOffsetX = 12; g.shadowOffsetY = 18; shape(); g.fillStyle = "#c48a88"; g.fill(); g.restore();
  g.save(); shape(); g.clip();
  { const bg = g.createRadialGradient(400, 230, 30, 500, 360, 520); bg.addColorStop(0, "#f4cec6"); bg.addColorStop(.5, "#dca09c"); bg.addColorStop(1, "#8e5258"); g.fillStyle = bg; g.fillRect(0, 0, BR.w, BR.h); }
  g.fillStyle = "rgba(110,45,55,.55)"; g.fillRect(0, 0, BR.w, BR.h);
  g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < 420; i++) { let x = 100 + R() * 810, y = 90 + R() * 540, a = R() * 6.28; const pts = [[x, y]], n = 10 + Math.floor(R() * 14);
    for (let s = 0; s < n; s++) { a += (R() - .5) * .9; x += Math.cos(a) * 8; y += Math.sin(a) * 8; pts.push([x, y]); }
    const lit = clamp(1 - Math.hypot(x - 400, y - 220) / 560);
    g.save(); g.translate(2.5, 3.5); line(g, pts, 21, "rgba(80,28,38,.85)"); g.restore();
    line(g, pts, 16, C.lerpColor("#b06e74", "#f2c4bc", lit));
    g.save(); g.translate(-2.5, -3); line(g, pts, 5, `rgba(255,236,230,${.18 + .3 * lit})`); g.restore(); }
  line(g, bez([250, 520], [380, 470], [500, 420], [640, 360], 30), 7, "rgba(80,28,38,.75)");   // cisura lateral (de Silvio)
  line(g, bez([590, 112], [560, 220], [520, 320], [470, 430], 30), 5, "rgba(80,28,38,.6)");    // surco central
  { const lg = g.createLinearGradient(0, 380, 0, 620); lg.addColorStop(0, "rgba(40,10,20,0)"); lg.addColorStop(1, "rgba(40,10,20,.5)"); g.fillStyle = lg; g.fillRect(0, 380, BR.w, 260); }
  { const sg = g.createRadialGradient(420, 230, 80, 500, 360, 520); sg.addColorStop(0, "rgba(255,240,235,.12)"); sg.addColorStop(.6, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(50,10,20,.45)"); g.fillStyle = sg; g.fillRect(0, 0, BR.w, BR.h); }
  g.lineWidth = 46; g.strokeStyle = "rgba(60,15,25,.35)"; g.filter = "blur(14px)"; shape(); g.stroke(); g.filter = "none";
  g.restore();
  g.save(); g.filter = "blur(18px)"; ellipse(g, 380, 210, 150, 60, -.4); fill(g, "rgba(255,245,240,.22)"); g.filter = "none"; g.restore();
  shape(); stroke(g, 1.6, "rgba(70,25,32,.8)");
  return c;
}
function brainAt(ctx, S, cx, cy, s, { grey = 0, dark = 0 } = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.drawImage(S.brain, -BR.ox, -BR.oy);
  if (grey > 0) { ctx.globalAlpha = grey; ctx.drawImage(S.brainGrey, -BR.ox, -BR.oy); }
  if (dark > 0) { ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-atop"; } ctx.restore();
  if (dark > 0) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.globalAlpha = dark; ctx.filter = "brightness(.25)"; ctx.drawImage(S.brainGrey, -BR.ox, -BR.oy); ctx.restore(); }
}
const brainPt = (cx, cy, s, p) => [cx + (p[0] - BR.ox) * s, cy + (p[1] - BR.oy) * s];

// ---------------------------------------------------------------- corazón, vista anterior
const HT = { w: 760, h: 860, ox: 380, oy: 470 };
function tube(g, pts, w, c0, c1, c2) { // vaso con volumen: contorno, cuerpo, brillo
  line(g, pts, w + 3, "rgba(30,8,10,.85)"); line(g, pts, w, c1);
  g.save(); g.translate(w * .18, w * .1); line(g, pts, w * .45, c2); g.restore(); g.save(); g.translate(-w * .22, -w * .08); line(g, pts, w * .2, c0); g.restore();
}
function makeHeart() {
  const c = C.createCanvas(HT.w, HT.h), g = c.getContext("2d"), R = rng(13); g.translate(HT.ox, HT.oy);
  g.lineCap = "round";
  tube(g, [[-178, -120], [-172, -250], [-165, -380]], 74, "rgba(200,190,240,.55)", "#5c4c8c", "rgba(30,20,60,.5)");     // vena cava superior
  tube(g, bez([10, -100], [0, -330], [190, -360], [205, -150], 30), 86, "rgba(255,240,225,.6)", "#e2ae98", "rgba(120,60,50,.4)"); // aorta
  for (const [x, w] of [[52, 34], [100, 28], [146, 28]]) tube(g, [[x, -300 + (x - 100) * .15], [x - 6, -420]], w, "rgba(255,240,225,.6)", "#dca694", "rgba(120,60,50,.35)");
  // aurícula derecha
  g.save(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 20; ellipse(g, -178, -95, 74, 88, .1); { const ag = g.createRadialGradient(-200, -120, 5, -178, -95, 95); ag.addColorStop(0, "#b8505c"); ag.addColorStop(.6, "#7e2232"); ag.addColorStop(1, "#3e0a14"); fill(g, ag); } g.restore();
  // ventrículos
  const body = () => { g.beginPath(); g.moveTo(-172, -70); g.bezierCurveTo(-205, 60, -95, 205, 72, 255); g.bezierCurveTo(152, 232, 212, 120, 194, -10); g.bezierCurveTo(178, -82, 100, -112, 20, -106); g.bezierCurveTo(-60, -100, -142, -112, -172, -70); g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 40; g.shadowOffsetX = 14; g.shadowOffsetY = 20; body(); g.fillStyle = "#8e1e2a"; g.fill(); g.restore();
  g.save(); body(); g.clip();
  { const bg = g.createRadialGradient(-60, -10, 10, 0, 60, 300); bg.addColorStop(0, "#d4545a"); bg.addColorStop(.45, "#a82a36"); bg.addColorStop(.8, "#6e1220"); bg.addColorStop(1, "#3a060e"); g.fillStyle = bg; g.fillRect(-260, -160, 520, 460); }
  for (let i = 0; i < 160; i++) { const y = -110 + R() * 380, x = -220 + R() * 420; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y + 30, x + 90, y + 70 + R() * 20); stroke(g, .8, i % 2 ? "rgba(255,170,170,.12)" : "rgba(60,0,10,.18)"); }
  // grasa en los surcos + arterias coronarias + venas
  const lad = bez([-14, -96], [-30, 10], [20, 150], [66, 248], 40), rca = bez([-120, -78], [-196, 0], [-150, 150], [-40, 215], 40);
  for (const P of [lad, rca]) { line(g, P, 34, "rgba(240,200,120,.5)"); line(g, P, 18, "rgba(250,220,150,.45)"); }
  for (const P of [lad, rca]) { line(g, P.map(([x, y]) => [x + 10, y + 2]), 5, "#4e2a5e"); tube(g, P, 8, "rgba(255,200,200,.7)", "#cf2c38", "rgba(90,0,10,.4)"); }
  for (let i = 0; i < 9; i++) { const p = lad[8 + i * 3], s2 = i % 2 ? 1 : -1; tube(g, bez(p, [p[0] + s2 * 30, p[1] + 20], [p[0] + s2 * 70, p[1] + 40], [p[0] + s2 * (90 + R() * 30), p[1] + 70], 12), 4, "rgba(255,200,200,.6)", "#c4303a", "rgba(90,0,10,.3)"); }
  g.lineWidth = 50; g.strokeStyle = "rgba(30,0,6,.4)"; g.filter = "blur(16px)"; body(); g.stroke(); g.filter = "none";
  g.restore();
  // orejuela izquierda y tronco pulmonar (por delante de la aorta)
  g.save(); g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 16; g.beginPath(); g.moveTo(120, -90); g.bezierCurveTo(150, -150, 215, -130, 205, -85); g.bezierCurveTo(200, -50, 150, -55, 120, -90); { const og = g.createRadialGradient(160, -110, 3, 165, -95, 60); og.addColorStop(0, "#c8565e"); og.addColorStop(1, "#6a1622"); g.fillStyle = og; g.fill(); } g.restore();
  tube(g, bez([-30, -90], [-40, -170], [-70, -230], [-150, -260], 30), 72, "rgba(240,220,240,.55)", "#a07c9c", "rgba(60,30,60,.4)");
  g.save(); g.filter = "blur(10px)"; ellipse(g, -90, -20, 70, 34, -.5); fill(g, "rgba(255,240,240,.22)"); g.filter = "none"; g.restore();
  ellipse(g, -100, -30, 18, 7, -.5); fill(g, "rgba(255,255,255,.45)"); ellipse(g, 120, 40, 10, 4, -1); fill(g, "rgba(255,255,255,.3)");
  body(); stroke(g, 1.6, "rgba(30,4,8,.85)");
  return c;
}
function heartAt(ctx, S, cx, cy, s, beat = 0) { const k = s * (1 + .05 * beat); ctx.save(); ctx.translate(cx, cy + 60 * s); ctx.scale(k, k); ctx.translate(0, -60); ctx.drawImage(S.heart, -HT.ox, -HT.oy); ctx.restore(); }
// latido: frecuencia que baja de 75 a 42 lpm (fase integrada analíticamente)
const HR0 = 75, HR1 = 42, HRa = .8, HRb = 4.3;
function beatPhase(u) { const k = (HR0 - HR1) / (HRb - HRa);
  if (u < HRa) return HR0 / 60 * u; const P1 = HR0 / 60 * HRa;
  if (u < HRb) { const s = u - HRa; return P1 + (HR0 * s - k * s * s / 2) / 60; }
  const s = HRb - HRa; return P1 + (HR0 * s - k * s * s / 2) / 60 + HR1 / 60 * (u - HRb); }
const hrAt = (u) => u < HRa ? HR0 : u < HRb ? lerp(HR0, HR1, (u - HRa) / (HRb - HRa)) : HR1;
const pulse = (p) => { const f = p - Math.floor(p); return Math.exp(-(((f - .06) / .05) ** 2)) + .45 * Math.exp(-(((f - .22) / .06) ** 2)); };
const ecg = (p) => { const f = p - Math.floor(p), G = (c, w, a) => a * Math.exp(-(((f - c) / w) ** 2)); return G(.08, .025, .12) + G(.18, .006, -.15) + G(.2, .008, 1) + G(.222, .008, -.3) + G(.42, .045, .25); };

// ---------------------------------------------------------------- corte transversal de arteria
function vesselSection(ctx, x, y, dil, t) {
  const Ro = lerp(100, 128, dil), Ri = lerp(52, 95, dil), Rm = lerp(Ri + 8, Ri + 6, dil);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.beginPath(); ctx.arc(x, y, Ro, 0, 7); ctx.fillStyle = "#c89070"; ctx.fill(); ctx.restore();
  { const g = ctx.createRadialGradient(x - 30, y - 30, Ri, x, y, Ro); g.addColorStop(0, "#f0c8a8"); g.addColorStop(1, "#a86a50"); ctx.beginPath(); ctx.arc(x, y, Ro, 0, 7); ctx.fillStyle = g; ctx.fill(); }
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; line(ctx, [[x + Math.cos(a) * (Rm + 8), y + Math.sin(a) * (Rm + 8)], [x + Math.cos(a + .05) * (Ro - 4), y + Math.sin(a + .05) * (Ro - 4)]], 1, "rgba(120,60,40,.3)"); }
  const mid = (Rm + Ro) / 2 - 6, mw = lerp(Ro - Rm - 14, Ro - Rm - 24, dil);
  ctx.beginPath(); ctx.arc(x, y, mid - 4, 0, 7); stroke(ctx, Math.max(6, mw * .8), "#b8505a");
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, r = mid - 4; ellipse(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, Math.max(3, mw * .35), 2.2, a + 1.57); fill(ctx, "rgba(110,30,50,.55)"); }
  ctx.beginPath(); ctx.arc(x, y, Rm, 0, 7); stroke(ctx, 5, "#f3d6d0");
  { const g = ctx.createRadialGradient(x - Ri * .3, y - Ri * .3, 4, x, y, Ri); g.addColorStop(0, "#8e0c1c"); g.addColorStop(1, "#4a020c"); ctx.beginPath(); ctx.arc(x, y, Ri, 0, 7); ctx.fillStyle = g; ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, Ri, 0, 7); ctx.clip();
  for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * .6, r = (i * 37 % 100) / 100 * Ri * .8; const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(i); ctx.scale(1, .55 + (i % 3) * .15); const rg = ctx.createRadialGradient(0, 0, 1, 0, 0, 15); rg.addColorStop(0, "#a3101f"); rg.addColorStop(.5, "#d02a38"); rg.addColorStop(.8, "#f05660"); rg.addColorStop(1, "#8a0a18"); ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.fillStyle = rg; ctx.fill(); ctx.restore(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, Ro, rad(200), rad(290)); stroke(ctx, 3, "rgba(255,235,220,.5)");
  ctx.beginPath(); ctx.arc(x, y, Ro, 0, 7); stroke(ctx, 1.5, "rgba(60,20,10,.8)");
  return { Ro, Ri };
}

// ---------------------------------------------------------------- nervio (vago) con impulsos
function nerve(ctx, P, w = 12, a = 1) { ctx.save(); ctx.globalAlpha = a; line(ctx, P, w + 3, "rgba(40,30,10,.8)"); line(ctx, P, w, "#d9c07a"); ctx.save(); ctx.translate(-w * .2, -w * .1); line(ctx, P, w * .3, "rgba(255,248,215,.7)"); ctx.restore();
  for (let i = 0; i < P.length - 1; i += 3) line(ctx, [P[i], [P[i][0] + w * .35, P[i][1] + w * .3]], 1, "rgba(120,90,30,.5)"); ctx.restore(); }
function impulses(ctx, P, u, n = 4, speed = .5, a = 1, col = "rgba(255,200,60,.95)") { if (a <= 0) return; for (let i = 0; i < n; i++) { const k = ((u * speed + i / n) % 1 + 1) % 1; const [x, y] = polyAt(P, k); glowDot(ctx, x, y, 9, col, a * Math.sin(Math.PI * k) ** .5); } }

// ---------------------------------------------------------------- silueta anatómica (para la caída)
function makeBody() {
  const c = C.createCanvas(520, 1420), g = c.getContext("2d"), m = C.createCanvas(520, 1420), mg = m.getContext("2d");
  mg.fillStyle = "#fff"; mg.strokeStyle = "#fff"; mg.lineCap = "round"; mg.lineJoin = "round";
  ellipse(mg, 260, 140, 74, 94); mg.fill();
  const seg = (P, w) => { mg.lineWidth = w; mg.beginPath(); P.forEach(([x, y], i) => i ? mg.lineTo(x, y) : mg.moveTo(x, y)); mg.stroke(); };
  seg([[260, 210], [260, 290]], 70);
  mg.beginPath(); mg.moveTo(150, 300); mg.bezierCurveTo(200, 280, 320, 280, 370, 300); mg.bezierCurveTo(385, 420, 350, 560, 345, 640); mg.bezierCurveTo(360, 700, 370, 760, 350, 800); mg.lineTo(170, 800); mg.bezierCurveTo(150, 760, 160, 700, 175, 640); mg.bezierCurveTo(170, 560, 135, 420, 150, 300); mg.fill();
  seg([[150, 320], [128, 560], [112, 800]], 54); seg([[370, 320], [392, 560], [408, 800]], 54); ellipse(mg, 108, 840, 26, 46); mg.fill(); ellipse(mg, 412, 840, 26, 46); mg.fill();
  seg([[215, 780], [208, 1080], [205, 1360]], 82); seg([[305, 780], [312, 1080], [315, 1360]], 82); ellipse(mg, 190, 1385, 50, 22); mg.fill(); ellipse(mg, 330, 1385, 50, 22); mg.fill();
  g.save(); g.shadowColor = "rgba(150,190,255,.55)"; g.shadowBlur = 26; g.drawImage(m, 0, 0); g.restore();
  g.globalCompositeOperation = "source-in"; const bg = g.createLinearGradient(140, 0, 400, 0); bg.addColorStop(0, "#8796ae"); bg.addColorStop(.45, "#c4cede"); bg.addColorStop(1, "#4e5a70"); g.fillStyle = bg; g.fillRect(0, 0, 520, 1420);
  g.globalCompositeOperation = "source-atop"; const vg = g.createLinearGradient(0, 0, 0, 1420); vg.addColorStop(0, "rgba(255,255,255,.15)"); vg.addColorStop(1, "rgba(0,0,20,.35)"); g.fillStyle = vg; g.fillRect(0, 0, 520, 1420);
  g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 3; for (let y = 330; y < 560; y += 30) { g.beginPath(); g.moveTo(200, y); g.quadraticCurveTo(260, y + 22, 320, y); g.stroke(); }
  g.beginPath(); g.moveTo(260, 230); g.lineTo(260, 760); g.setLineDash([8, 10]); g.stroke(); g.setLineDash([]);
  g.globalCompositeOperation = "source-over"; return c;
}
const BODY = { heart: [282, 420], brain: [255, 130], feet: [260, 1405] };

// ================================================================ escenas
const HOOK = (ctx, t, u, S) => { // 0. la gota de sangre en la yema del dedo
  bgDark(ctx, 1200); ctx.drawImage(S.finger, 0, 1080, W, 900);
  ellipse(ctx, 540, 1150, 4, 2.4); fill(ctx, "#5a0a10");
  drop(ctx, 540, 1150, 62, eOut(clamp((u - .2) / 2.2)) + .02 * Math.sin(u * 3) * ss(2.4, 3, u));
};
const SC = [
  (ctx, t, u, S) => { // 1. el ojo la ve: la pupila se dilata, la señal sale hacia el cerebro
    bgDark(ctx, 1000);
    eyeAt(ctx, S, 540, 1000, .9, lerp(62, 92, eOut(clamp((u - .8) / 2.5))), 1);
    const P = bez([380, 820], [330, 640], [240, 520], [80, 430], 30); nerve(ctx, P, 10, ss(3.2, 3.9, u)); impulses(ctx, P, u, 4, .6, ss(3.6, 4.2, u));
    callout(ctx, 540, 990, 820, 700, "pupila", ss(1.2, 1.8, u)); callout(ctx, 620, 1090, 840, 1330, "iris", ss(1.8, 2.4, u));
    callout(ctx, 578, 958, 860, 560, "reflejo de la gota", ss(2.6, 3.2, u), "#FFB3B3"); callout(ctx, 250, 540, 120, 420, "señal al cerebro", ss(4.2, 4.8, u), "#FFD35A");
    figCap(ctx, 1, "El estímulo entra por la vista: «sangre»", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 2. sangre, dolor o emoción → tronco encefálico → nervio vago
    bgDark(ctx, 900); const bx = 520, by = 640, bs = .82; brainAt(ctx, S, bx, by, bs);
    const st = brainPt(bx, by, bs, BR.stem), hx = 600, hy = 1400;
    heartAt(ctx, S, hx, hy, .42, pulse(u * 1.25));
    const V = [st, ...bez([st[0], st[1] + 20], [st[0] + 40, st[1] + 200], [hx - 120, hy - 380], [hx - 40, hy - 150], 40)];
    const va = ss(3.4, 4.2, u); nerve(ctx, V, 11, va);
    for (const [k, s2] of [[.35, 1], [.55, -1], [.75, 1]]) { const p = polyAt(V, k); nerve(ctx, [p, [p[0] + s2 * 60, p[1] + 50], [p[0] + s2 * 90, p[1] + 110]], 5, va * .9); }
    impulses(ctx, V, u, 5, .45, ss(5.6, 6.2, u));
    // tres disparadores que convergen en el tronco encefálico
    const TR = [["sangre", 120, 1010, .3], ["dolor", 120, 1110, 2.4], ["emoción intensa", 120, 1210, 3.7]];
    for (const [name, x, y, t0] of TR) { const a = ss(t0, t0 + .5, u); if (a <= 0) continue; const P = bez([x + 20, y], [x + 200, y], [st[0] - 120, st[1] + 40], [st[0] - 14, st[1] - 20], 30);
      line(ctx, P.slice(0, Math.max(2, Math.round(P.length * a))), 2.5, "rgba(255,211,90,.7)", [8, 8]); callout(ctx, x + 20, y, x + 40, y - 36, name, a, "#FFD35A"); impulses(ctx, P, u, 2, .8, a * ss(t0 + .3, t0 + .8, u)); }
    glowDot(ctx, st[0] - 10, st[1] - 30, 22, "rgba(255,190,60,.55)", ss(4.6, 5.2, u) * (.7 + .3 * Math.sin(u * 8)));
    callout(ctx, st[0] - 10, st[1] - 40, 900, st[1] - 120, "tronco encefálico", ss(4.8, 5.4, u), "#FFD35A");
    callout(ctx, ...polyAt(V, .45), 930, 1180, "nervio vago", ss(5.6, 6.2, u)); callout(ctx, hx + 50, hy - 20, 900, hy - 120, "corazón", ss(6.2, 6.8, u));
    callout(ctx, ...brainPt(bx, by, bs, [380, 240]), 160, 430, "cerebro", ss(.6, 1.2, u));
    figCap(ctx, 2, "Reacción involuntaria del sistema nervioso", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 3. el corazón se frena y los vasos se dilatan: la presión cae
    bgDark(ctx, 800); const ph = beatPhase(u), b = pulse(ph);
    heartAt(ctx, S, 520, 720, .9, b);
    scaleBar(ctx, 890, 470, 960, "12 cm aprox.", ss(.4, 1, u));
    // trazo de ECG con la frecuencia en vivo
    const ex0 = 90, ex1 = 990, ey = 1150, win = 3;
    ctx.save(); ctx.globalAlpha = ss(.2, .7, u); ctx.fillStyle = "rgba(10,14,12,.75)"; ctx.fillRect(70, 1050, 940, 180); ctx.strokeStyle = "rgba(120,255,170,.08)"; ctx.lineWidth = 1;
    for (let x = 70; x < 1010; x += 30) { ctx.beginPath(); ctx.moveTo(x, 1050); ctx.lineTo(x, 1230); ctx.stroke(); } for (let y = 1050; y < 1230; y += 30) { ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(1010, y); ctx.stroke(); }
    ctx.beginPath(); for (let i = 0; i <= 450; i++) { const k = i / 450, tt = u - win * (1 - k); const v = tt < 0 ? 0 : ecg(beatPhase(tt)); const px = lerp(ex0, ex1, k), py = ey + 30 - v * 85; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.strokeStyle = "#7CFFB0"; ctx.lineWidth = 3; ctx.shadowColor = "#3CFF90"; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    readout(ctx, 90, 1290, "FRECUENCIA CARDIACA", String(Math.round(hrAt(u))), "lpm", ss(.3, .8, u), u > 1.5 ? "#FFD35A" : "#7CFFB0");
    // arteria en corte: vasodilatación y presión que baja
    const dil = eIO(clamp((u - 2) / 2.6)), VX = 840, VY = 1390; vesselSection(ctx, VX, VY, dil, u);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3, r0 = lerp(100, 128, dil) + 10; ctx.save(); ctx.globalAlpha = ss(2.2, 2.6, u) * (1 - ss(4.6, 5, u)); line(ctx, [[VX + Math.cos(a) * r0, VY + Math.sin(a) * r0], [VX + Math.cos(a) * (r0 + 24), VY + Math.sin(a) * (r0 + 24)]], 3, "#9FC3FF"); arrowHead(ctx, VX + Math.cos(a) * (r0 + 30), VY + Math.sin(a) * (r0 + 30), a, 13, "#9FC3FF"); ctx.restore(); }
    readout(ctx, 90, 1420, "PRESIÓN ARTERIAL (sistólica)", String(Math.round(lerp(120, 60, eIO(clamp((u - 3.4) / 2.2))))), "mmHg", ss(3.2, 3.7, u), u > 4 ? "#FF8A8A" : "#EDE6DA");
    { const a = ss(2.8, 3.4, u); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.font = "30px PopB"; ctx.textAlign = "right"; ctx.fillStyle = "#9FC3FF"; ctx.shadowColor = "#000"; ctx.shadowBlur = 8; ctx.fillText("arteria dilatada", VX - 150, VY + 120); ctx.restore(); } }
    figCap(ctx, 3, "Bradicardia + vasodilatación = la presión cae", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 4. menos sangre al cerebro → pérdida del conocimiento
    bgDark(ctx, 900); const bx = 540, by = 620, bs = .78, fade = ss(.6, 3.8, u);
    const st = brainPt(bx, by, bs, BR.stem), hx = 540, hy = 1400;
    // arteria carótida: del corazón a la base del encéfalo, con glóbulos que se frenan
    const A = bez([hx + 40, hy - 175], [hx + 70, hy - 330], [st[0] - 30, st[1] + 160], [st[0] - 30, st[1] - 10], 50);
    tube(ctx, A, 30, "rgba(255,200,200,.6)", "#b4202e", "rgba(80,0,10,.45)");
    let pos = 0; for (let s = 0; s < u; s += 1 / 60) pos += lerp(.5, .06, ss(.4, 3.4, s)) / 60;
    for (let i = 0; i < 9; i++) { const k = ((pos + i / 9) % 1); const [x, y] = polyAt(A, k); ellipse(ctx, x, y, 9, 6, k * 7); fill(ctx, `rgba(255,${lerp(110, 60, fade)},${lerp(110, 60, fade)},${lerp(.95, .45, fade)})`); }
    heartAt(ctx, S, hx, hy, .4, pulse(.7 * u));
    brainAt(ctx, S, bx, by, bs, { grey: fade * .9, dark: fade * .55 });
    // barra de flujo cerebral
    ctx.save(); ctx.globalAlpha = ss(.3, .8, u); ctx.font = "26px PopB"; ctx.fillStyle = "#C9B79A"; ctx.textAlign = "left"; ctx.fillText("FLUJO DE SANGRE AL CEREBRO", 90, 1120);
    ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(90, 1140, 420, 30); const fw = 420 * lerp(1, .3, fade); const fg = ctx.createLinearGradient(90, 0, 510, 0); fg.addColorStop(0, "#ff5a5a"); fg.addColorStop(1, "#ffb0a0"); ctx.fillStyle = fg; ctx.fillRect(90, 1140, fw, 30); ctx.strokeStyle = "rgba(237,230,218,.6)"; ctx.lineWidth = 2; ctx.strokeRect(90, 1140, 420, 30); ctx.restore();
    callout(ctx, ...polyAt(A, .55), 900, 1090, "arteria carótida", ss(.6, 1.2, u), "#FF9A9A");
    callout(ctx, ...brainPt(bx, by, bs, [420, 300]), 160, 440, "cerebro con poco riego", ss(1.8, 2.4, u));
    callout(ctx, ...brainPt(bx, by, bs, [760, 420]), 900, 1010, "6–8 s así = desmayo", ss(2.6, 3.2, u), "#FFD35A");
    figCap(ctx, 4, "Hipoperfusión cerebral: pérdida del conocimiento", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 5. no es una decisión: es un reflejo automático
    bgDark(ctx, 900); const bx = 590, by = 640, bs = .78; brainAt(ctx, S, bx, by, bs, { grey: ss(2.2, 3, u) * .85 });
    // la corteza (decisión) queda al margen
    const cx = brainPt(bx, by, bs, BR.cortex); ctx.save(); ctx.globalAlpha = ss(2.4, 3, u); ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.ellipse(cx[0], cx[1], 220, 120, -.15, 0, 7); stroke(ctx, 3, "rgba(237,230,218,.75)"); ctx.restore();
    callout(ctx, cx[0], cx[1] - 40, 860, 440, "corteza: no decide", ss(2.6, 3.2, u), "#C9C9C9");
    const st = brainPt(bx, by, bs, BR.stem), hx = 600, hy = 1420;
    eyeAt(ctx, S, 175, 940, .2, 60, 1); heartAt(ctx, S, hx, hy, .4, pulse(.7 * u));
    const P1 = bez([240, 920], [330, 880], [st[0] - 140, st[1] - 40], [st[0] - 14, st[1] - 24], 30);
    const P2 = [st, ...bez([st[0], st[1] + 20], [st[0] + 40, st[1] + 180], [hx - 120, hy - 380], [hx - 40, hy - 150], 40)];
    const a1 = ss(.3, .9, u); nerve(ctx, P1, 7, a1); nerve(ctx, P2, 11, a1); impulses(ctx, [...P1, ...P2.slice(1)], u, 7, .32, ss(.8, 1.4, u));
    glowDot(ctx, st[0] - 10, st[1] - 30, 26, "rgba(255,190,60,.6)", ss(4.4, 5, u) * (.75 + .25 * Math.sin(u * 9)));
    callout(ctx, st[0] - 10, st[1] - 40, 920, st[1] + 40, "tronco encefálico", ss(4.6, 5.2, u), "#FFD35A");
    callout(ctx, ...polyAt(P2, .5), 920, 1200, "reflejo automático", ss(5.2, 5.8, u), "#FFD35A");
    callout(ctx, 175, 940, 120, 1120, "ojo", ss(.8, 1.4, u)); callout(ctx, hx + 40, hy - 20, 900, hy - 100, "corazón", ss(1.2, 1.8, u));
    figCap(ctx, 5, "Arco reflejo vasovagal: sin decisión consciente", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 6. al caer, la cabeza queda a la altura del corazón y el riego vuelve
    bgDark(ctx, 1000); const fall = eIO(clamp((u - 1.2) / 1.6)), ang = -Math.PI / 2 * fall, px = 900, py = 1330, bs = .64;
    const back = ss(3.0, 5.6, u), br = BODY.brain, hr = BODY.heart;
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.scale(bs, bs); ctx.translate(-BODY.feet[0], -BODY.feet[1]);
    ctx.globalAlpha = .85; ctx.drawImage(S.body, 0, 0); ctx.globalAlpha = 1;
    const A = bez([hr[0] - 14, hr[1] - 40], [hr[0] - 16, hr[1] - 140], [br[0] + 24, br[1] + 170], [br[0] + 14, br[1] + 50], 30);
    tube(ctx, A, 13, "rgba(255,200,200,.6)", "#c4303a", "rgba(80,0,10,.4)");
    for (let i = 0; i < 6; i++) { const k = ((u * lerp(.1, .55, back) + i / 6) % 1); const [x, y] = polyAt(A, k); ellipse(ctx, x, y, 8, 5, k * 6); fill(ctx, "#ff7a7a"); }
    heartAt(ctx, S, hr[0], hr[1], .2, pulse(lerp(.7, 1.15, back) * u)); brainAt(ctx, S, br[0], br[1] + 4, .14, { grey: .9 * (1 - back), dark: .5 * (1 - back) });
    ctx.restore();
    const rot = (p) => { const x = (p[0] - BODY.feet[0]) * bs, y = (p[1] - BODY.feet[1]) * bs, c2 = Math.cos(ang), s2 = Math.sin(ang); return [px + x * c2 - y * s2, py + x * s2 + y * c2]; };
    const B = rot(BODY.brain), Hh = rot(BODY.heart), gA = 1 - ss(1.0, 1.4, u);
    // de pie: la gravedad aleja la sangre de la cabeza
    if (gA > 0) { ctx.save(); ctx.globalAlpha = gA * ss(.2, .6, u); line(ctx, [[B[0] - 170, B[1]], [B[0] - 170, Hh[1] + 40]], 3, "#9FC3FF", [10, 8]); arrowHead(ctx, B[0] - 170, Hh[1] + 52, Math.PI / 2, 22, "#9FC3FF"); ctx.restore();
      callout(ctx, B[0] - 170, (B[1] + Hh[1]) / 2, B[0] - 230, (B[1] + Hh[1]) / 2 + 60, "gravedad", gA * ss(.2, .6, u), "#9FC3FF"); }
    // tumbado: misma altura
    ctx.save(); ctx.globalAlpha = ss(3.0, 3.5, u); line(ctx, [[Hh[0], Hh[1] - 120], [B[0], B[1] - 120]], 3, "rgba(237,230,218,.8)", [10, 8]);
    for (const P of [B, Hh]) line(ctx, [[P[0], P[1] - 135], [P[0], P[1] - 105]], 3, "rgba(237,230,218,.8)"); ctx.restore();
    callout(ctx, (B[0] + Hh[0]) / 2, B[1] - 120, 300, 1000, "cabeza a la altura del corazón", ss(3.0, 3.5, u), "#EDE6DA");
    callout(ctx, B[0], B[1] + 40, 380, 1520, "la sangre vuelve al cerebro", ss(4.0, 4.6, u), "#FF9A9A");
    readout(ctx, 90, 560, "RECUPERACIÓN HABITUAL", "< 1", "minuto", ss(5.2, 5.8, u), "#7CFFB0");
    figCap(ctx, 6, "Tumbado, el riego cerebral se recupera solo", ss(.3, .8, u));
  },
];

// ================================================================ cámara, transiciones, loop y pase de luz
const SCN = [HOOK, ...SC];
const FOC = [[540, 1110], [540, 1000], [540, 960], [540, 1050], [540, 980], [560, 980], [560, 1100]];
const ZM = [[2.0, 2.4], [1.12, 1.24], [1.0, 1.08], [1.0, 1.06], [1.04, 1.14], [1.0, 1.08], [1.0, 1.08]];
const SPEC = {
  name: "sincope", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const brain = makeBrain(), brainGrey = C.createCanvas(BR.w, BR.h), bg = brainGrey.getContext("2d"); bg.filter = "grayscale(1) brightness(.75)"; bg.drawImage(brain, 0, 0);
    return { off, grain, finger: makeFinger(), eye: makeEye(), brain, brainGrey, heart: makeHeart(), body: makeBody() };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const draw = (c, kk, uu) => { const z = lerp(ZM[kk][0], ZM[kk][1], clamp(uu / LEN(kk))), F = FOC[kk]; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#111113"; c.fillRect(0, 0, W, H); c.translate(540, 1100); c.scale(z, z); c.translate(-F[0], -F[1]); SCN[kk](c, START[kk] + uu, uu, S); c.restore(); };
    draw(ctx, k, u);
    const TD = .7; // la lámina anterior atraviesa la cámara
    if (k > 0 && u < TD) { const p = eIO(u / TD), oc = S.off.getContext("2d"); draw(oc, k - 1, LEN(k - 1) + u);
      for (let j = 0; j < 4; j++) { const sc = 1 + p * (.35 + j * .06); ctx.save(); ctx.globalAlpha = (1 - p) * (j ? .22 : .85); ctx.translate(540, 1100); ctx.scale(sc, sc); ctx.translate(-540, -1100); ctx.drawImage(S.off, 0, 0); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = .35 * Math.sin(p * Math.PI); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    // FIG. 4: visión en túnel y ¡pum! (pérdida del conocimiento) a los ~31,3 s
    if (k === 4) { const close = ss(3.2, 4.1, u), open = ss(4.9, 6.0, u), r = lerp(1300, 40, close) + lerp(0, 700, open);
      if (close > 0) { ctx.save(); const dk = .985 * (1 - open * .5), tg = ctx.createRadialGradient(540, 900, r * .35, 540, 900, Math.max(r, 1)); tg.addColorStop(0, `rgba(0,0,0,${dk * close * .25})`); tg.addColorStop(1, `rgba(0,0,0,${dk})`); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      const flash = ss(4.0, 4.1, u) * (1 - ss(4.1, 4.5, u)); if (flash > 0) { ctx.save(); ctx.globalAlpha = flash * .25; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
    // loop: el último 0,8 s se funde con el primer cuadro (la gota)
    if (t > DUR - .8) { const p = eIO((t - (DUR - .8)) / .8), oc = S.off.getContext("2d"); draw(oc, 0, 0); ctx.save(); ctx.globalAlpha = p; ctx.drawImage(S.off, 0, 0); ctx.restore(); }
    // pase de luz: llave arriba-izquierda, sombra abajo-derecha, viñeta y grano
    ctx.save(); ctx.globalCompositeOperation = "soft-light"; const lg = ctx.createLinearGradient(0, 0, W, H); lg.addColorStop(0, "rgba(255,255,255,.35)"); lg.addColorStop(.5, "rgba(128,128,128,0)"); lg.addColorStop(1, "rgba(0,0,0,.5)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); const vg = ctx.createRadialGradient(540, 1000, 380, 540, 1000, 1250); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(.7, "rgba(0,0,0,.25)"); vg.addColorStop(1, "rgba(0,0,0,.72)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = .07; ctx.globalCompositeOperation = "overlay"; const gx = (i * 37) % 256, gy = (i * 91) % 256; ctx.drawImage(S.grain, -gx, -gy); ctx.restore();
  },
};

if (process.argv[2] === "jpg") {
  const fs = await import("node:fs"); const a = +process.argv[3], b = +process.argv[4];
  fs.mkdirSync(path.join(HERE, "out/f"), { recursive: true });
  const c = C.createCanvas(W, H), ctx = c.getContext("2d"), S = await SPEC.setup(ctx);
  for (let i = a; i < b; i++) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#111113"; ctx.fillRect(0, 0, W, H); SPEC.frame(ctx, i / FPS, i, S);
    fs.writeFileSync(path.join(HERE, `out/f/${String(i).padStart(4, "0")}.jpg`), c.toBuffer("image/jpeg", 93)); }
} else run(SPEC);
