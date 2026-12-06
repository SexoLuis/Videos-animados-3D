// regla_mix.mjs — versión que combina dos estilos: barbudo cartoon (partes cómicas) + ilustración científica realista
// (datos e ilustraciones). Basada en regla.mjs — "¿La regla duele tanto?" (dismenorrea), 46 s, estilo ilustración científica realista con humor
// (medidores de "drama", selector de niveles de videojuego, "¿bolsa caliente o chocolate?").
// Sincronizado con la narración de ElevenLabs (voz "Dan").
//   node regla.mjs sheet 2,7,13,18,24,30,35,40,44 | jpg A B   ·   bash kit/scripts/render_por_tramos.sh regla.mjs 46.4
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const L = await import(path.join(HERE, "lamina.mjs"));
const { C, W, H, bgDark, callout, figCap, readout, arrowHead, glowDot, mottle, bez, polyAt, tube, makeBrain, brainAt, makeBody, BODY } = L;
const { clamp, lerp, ss, eOut, eIO, eBack, at, line, ellipse, stroke, fill, rng, rad, smooth } = C;
const { run } = await import(path.join(HERE, "kit/lib/film.mjs"));
const T = await import(path.join(HERE, "cartoon.mjs"));
const fs0 = await import("node:fs");
const SUBS = JSON.parse(fs0.readFileSync(path.join(HERE, "subtitulos.json"), "utf8"));

{ const { GlobalFonts } = await import(path.join(HERE, "kit/node_modules/@napi-rs/canvas/index.js")); GlobalFonts.registerFromPath(path.join(HERE, "fuentes/Poppins-ExtraBold.ttf"), "PopX"); }

const FPS = 30, DUR = 47.6;
const START = [0, 5.3, 10.5, 15.9, 21.7, 29.1, 32.6, 35.35, 38.75, 42.6], LEN = (k) => (START[k + 1] ?? DUR) - START[k];
const AMB = "#FFD35A", ROSA = "#FF9A9A", AZUL = "#9FC3FF", CREMA = "#EDE6DA", GRIS = "#C9B79A";

// ================================================================ útero en corte coronal (vista anterior)
function uterusOutline(g) {
  g.beginPath(); g.moveTo(-58, 300); g.lineTo(-62, 175);
  g.bezierCurveTo(-82, 120, -192, 60, -188, -60); g.bezierCurveTo(-182, -172, -100, -218, 0, -216);
  g.bezierCurveTo(100, -218, 182, -172, 188, -60); g.bezierCurveTo(192, 60, 82, 120, 62, 175);
  g.lineTo(58, 300); g.quadraticCurveTo(0, 322, -58, 300); g.closePath();
}
function cavity(g, k = 1) { // cavidad triangular + canal cervical
  g.beginPath(); g.moveTo(-118 * k, -138); g.quadraticCurveTo(0, -112 - 8 * k, 118 * k, -138);
  g.quadraticCurveTo(58 * k, -10, 9 * k, 112); g.lineTo(7 * k, 305); g.lineTo(-7 * k, 305); g.lineTo(-9 * k, 112);
  g.quadraticCurveTo(-58 * k, -10, -118 * k, -138); g.closePath();
}
function adnexa(g, R) { // trompas con fimbrias y ovarios (detrás del cuerpo)
  for (const d of [-1, 1]) {
    const T = bez([d * 150, -172], [d * 265, -235], [d * 385, -205], [d * 432, -112], 30);
    tube(g, T, 24, "rgba(255,235,230,.6)", "#d98f8c", "rgba(110,40,45,.35)");
    const e = T[T.length - 1];
    for (let i = 0; i < 9; i++) { const a = rad(40 + i * 14) * (d > 0 ? 1 : -1) + (d > 0 ? 0 : Math.PI), len = 34 + (i % 3) * 10;
      const P = [e, [e[0] + Math.cos(a) * len * .5 + d * 4, e[1] + Math.sin(a) * len * .5], [e[0] + Math.cos(a) * len, e[1] + Math.sin(a) * len]];
      line(g, P, 9, "rgba(60,15,20,.7)"); line(g, P, 7, "#e39c98"); line(g, P, 2, "rgba(255,230,225,.5)"); }
    line(g, [[d * 300, -40], [d * 190, -80]], 7, "rgba(200,140,135,.8)");
    g.save(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 18; g.shadowOffsetY = 8; ellipse(g, d * 305, -32, 64, 40, d * .25);
    const og = g.createRadialGradient(d * 290, -48, 4, d * 305, -32, 70); og.addColorStop(0, "#fbeae2"); og.addColorStop(.6, "#e6c2b4"); og.addColorStop(1, "#a87c72"); fill(g, og); g.restore();
    for (let i = 0; i < 7; i++) { ellipse(g, d * 305 + (R() - .5) * 80, -32 + (R() - .5) * 46, 6 + R() * 7, 5 + R() * 6); fill(g, "rgba(255,250,240,.55)"); stroke(g, 1, "rgba(150,100,90,.5)"); }
    ellipse(g, d * 305, -32, 64, 40, d * .25); stroke(g, 1.4, "rgba(70,30,30,.7)");
  }
}
// sq: contracción 0..1 · shed: desprendimiento del endometrio 0..1 · lesions: focos de endometriosis 0..1
function uterus(g, x, y, s, { sq = 0, shed = 0, t = 0, lesions = 0, glow = 0 } = {}) {
  const R = rng(5);
  g.save(); g.translate(x, y); g.scale(s, s);
  if (glow > 0) { const gg = g.createRadialGradient(0, 0, 60, 0, 0, 470); gg.addColorStop(0, `rgba(230,30,40,${.55 * glow})`); gg.addColorStop(1, "rgba(230,30,40,0)"); g.fillStyle = gg; g.fillRect(-500, -500, 1000, 1000); }
  adnexa(g, R);
  g.save(); g.scale(1 - .08 * sq, 1 - .045 * sq);
  g.save(); g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 40; g.shadowOffsetX = 12; g.shadowOffsetY = 18; uterusOutline(g); g.fillStyle = "#b65a62"; g.fill(); g.restore();
  g.save(); uterusOutline(g); g.clip();
  { const bg = g.createRadialGradient(-60, -90, 20, 0, 20, 330); bg.addColorStop(0, "#efa2a2"); bg.addColorStop(.5, lerpC("#c9666e", "#d24654", sq)); bg.addColorStop(1, "#6e2430"); g.fillStyle = bg; g.fillRect(-260, -260, 520, 600); }
  for (let i = 0; i < 26; i++) { const k = .5 + i / 26 * .48; g.save(); g.translate(0, -30 * (1 - k)); g.scale(k, k); uterusOutline(g); g.restore(); stroke(g, 1.3, i % 2 ? "rgba(255,215,210,.22)" : "rgba(90,20,30,.25)"); }
  for (let i = 0; i < 380; i++) { const px = -190 + R() * 380, py = -215 + R() * 520, a = Math.atan2(py, px) + Math.PI / 2 + (R() - .5) * .5, l = 6 + R() * 10;
    line(g, [[px, py], [px + Math.cos(a) * l, py + Math.sin(a) * l]], 1.2, R() < .5 ? "rgba(255,210,205,.25)" : "rgba(90,15,30,.3)"); }
  // endometrio: banda aterciopelada que rodea la cavidad (más delgada al desprenderse)
  const th = 1 + .24 * (1 - shed);
  g.save(); g.translate(0, -16); g.scale(th, th * .98); g.translate(0, 16); cavity(g, 1.05); g.restore();
  { const eg = g.createRadialGradient(0, -60, 10, 0, -20, 190); eg.addColorStop(0, "#c2283a"); eg.addColorStop(1, "#7a0c1c"); g.fillStyle = eg; g.fill(); }
  g.save(); g.translate(0, -16); g.scale(th, th * .98); g.translate(0, 16); cavity(g, 1.05); g.restore(); g.save(); g.clip();
  for (let i = 0; i < 140; i++) { ellipse(g, -150 + R() * 300, -160 + R() * 300, 2 + R() * 3, 3 + R() * 5, R()); fill(g, R() < .5 ? "rgba(255,150,160,.35)" : "rgba(60,0,10,.4)"); } g.restore();
  // luz de la cavidad (sangre y tejido desprendido)
  cavity(g, 1); { const lg = g.createLinearGradient(0, -140, 0, 300); lg.addColorStop(0, "#3c0710"); lg.addColorStop(1, "#22030a"); g.fillStyle = lg; g.fill(); }
  if (shed > 0) { g.save(); cavity(g, 1); g.clip(); for (let i = 0; i < 26; i++) { const ph = (i * .137 + t * .18) % 1, yy = lerp(-120, 310, ph), xx = Math.sin(i * 7.3) * lerp(80, 4, clamp((yy + 120) / 230));
      ellipse(g, xx, yy, 7 + (i % 3) * 3, 5 + (i % 4) * 2, i); fill(g, `rgba(${170 + (i % 3) * 25},20,35,${.85 * shed})`); } g.restore(); }
  g.restore();
  uterusOutline(g); stroke(g, 1.6, "rgba(50,10,15,.85)");
  g.beginPath(); g.moveTo(-170, -110); g.bezierCurveTo(-150, -190, -80, -208, 0, -206); stroke(g, 4, "rgba(255,235,230,.35)");
  // salida por el cuello del útero
  if (shed > 0) for (let i = 0; i < 6; i++) { const ph = ((t * .7 + i / 6) % 1); ellipse(g, Math.sin(i * 3) * 6, 315 + ph * 170, 8 - ph * 3, 11 - ph * 3); fill(g, `rgba(170,15,30,${shed * (1 - ph)})`); }
  // focos de endometriosis: lesiones oscuras fuera del útero
  if (lesions > 0) { const LS = [[-300, -70, 13], [-262, -10, 9], [292, 4, 12], [336, -66, 8], [-212, -205, 10], [250, -222, 9], [-140, 120, 11], [128, 150, 13], [176, 92, 8], [-60, 238, 9], [380, -150, 9], [-395, -140, 8]];
    LS.forEach(([lx, ly, r], i) => { const a = lesions * ss(i / 14, i / 14 + .3, lesions * 1.3); if (a <= 0) return; g.save(); g.globalAlpha = a;
      const lg2 = g.createRadialGradient(lx, ly, 0, lx, ly, r * 2.6); lg2.addColorStop(0, "rgba(120,10,30,.6)"); lg2.addColorStop(1, "rgba(120,10,30,0)"); g.fillStyle = lg2; g.beginPath(); g.arc(lx, ly, r * 2.6, 0, 7); g.fill();
      g.beginPath(); for (let q = 0; q <= 12; q++) { const th2 = q / 12 * 6.283, rr = r * (.75 + .35 * Math.sin(q * 2.7 + i)); q ? g.lineTo(lx + Math.cos(th2) * rr, ly + Math.sin(th2) * rr) : g.moveTo(lx + Math.cos(th2) * rr, ly + Math.sin(th2) * rr); } g.closePath();
      const cg = g.createRadialGradient(lx - r * .3, ly - r * .3, 1, lx, ly, r); cg.addColorStop(0, "#5a2a4a"); cg.addColorStop(.6, "#2a0a1c"); cg.addColorStop(1, "#5e1020"); g.fillStyle = cg; g.fill(); stroke(g, 1, "rgba(20,0,8,.8)");
      ellipse(g, lx - r * .3, ly - r * .35, r * .25, r * .15); fill(g, "rgba(255,220,230,.5)"); g.restore(); }); }
  g.restore(); g.restore();
}
function lerpC(a, b, k) { return C.lerpColor(a, b, k); }
function squeezeArrows(g, x, y, s, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; const o = 14 * Math.sin(t * 5);
  for (const [px, py, ang] of [[-270, -40, 0], [270, -40, Math.PI], [-230, 110, -.35], [230, 110, Math.PI + .35], [0, -300, Math.PI / 2]]) {
    const X = x + (px - Math.cos(ang) * o) * s, Y = y + (py - Math.sin(ang) * o) * s; line(g, [[X - Math.cos(ang) * 50 * s, Y - Math.sin(ang) * 50 * s], [X, Y]], 5, AMB); arrowHead(g, X + Math.cos(ang) * 14 * s, Y + Math.sin(ang) * 14 * s, ang, 24 * s, AMB); }
  g.restore(); }
function prostaglandin(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); // cadena de 20 carbonos con anillo de 5
  const P = [[-50, 0], [-38, -10], [-26, 0], [-14, -10], [-2, 0], [10, -10], [22, 0], [34, -10], [46, 0]]; line(g, P, 3, "rgba(255,211,90,.9)");
  g.beginPath(); for (let i = 0; i <= 5; i++) { const th = -Math.PI / 2 + i / 5 * 6.283; const px = -2 + Math.cos(th) * 13, py = 16 + Math.sin(th) * 13; i ? g.lineTo(px, py) : g.moveTo(px, py); } stroke(g, 3, "rgba(255,211,90,.9)");
  for (const [px, py] of [...P, [-2, 29]]) { g.beginPath(); g.arc(px, py, 4.5, 0, 7); g.fillStyle = "#ffe9a8"; g.fill(); }
  glowDot(g, 0, 4, 14, "rgba(255,190,60,.35)", .8); g.restore(); }

// ================================================================ medidor de aguja (DOLOR / DRAMA)
function gauge(g, x, y, r, val, label, a = 1, opts = {}) {
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y);
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 30; g.shadowOffsetY = 14; g.beginPath(); g.arc(0, 0, r + 22, Math.PI, 0); g.lineTo(r + 22, r * .5); g.lineTo(-r - 22, r * .5); g.closePath();
  const bz = g.createLinearGradient(0, -r, 0, r * .3); bz.addColorStop(0, "#8a8a92"); bz.addColorStop(.5, "#3a3a40"); bz.addColorStop(1, "#18181c"); g.fillStyle = bz; g.fill(); g.restore();
  g.beginPath(); g.arc(0, 0, r + 8, Math.PI, 0); g.lineTo(r + 8, r * .44); g.lineTo(-r - 8, r * .44); g.closePath(); { const fg = g.createRadialGradient(0, -r * .3, 10, 0, 0, r * 1.2); fg.addColorStop(0, "#26262b"); fg.addColorStop(1, "#0c0c0e"); g.fillStyle = fg; g.fill(); }
  const zones = opts.zones || [["#3fbf6a", 0, .45], ["#f2c040", .45, .75], ["#e8413a", .75, 1]];
  for (const [c, a0, a1] of zones) { g.beginPath(); g.arc(0, 0, r * .86, Math.PI + a0 * Math.PI, Math.PI + a1 * Math.PI); stroke(g, r * .07, c); }
  for (let i = 0; i <= 20; i++) { const th = Math.PI + i / 20 * Math.PI, r0 = r * (i % 5 ? .74 : .68); line(g, [[Math.cos(th) * r0, Math.sin(th) * r0], [Math.cos(th) * r * .8, Math.sin(th) * r * .8]], i % 5 ? 1.5 : 3, CREMA); }
  g.font = `${Math.round(r * .15)}px PopB`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = GRIS;
  (opts.ticks || ["0", "25", "50", "75", "100"]).forEach((tx, i) => { const th = Math.PI + i / 4 * Math.PI; g.fillText(tx, Math.cos(th) * r * .55, Math.sin(th) * r * .55); });
  g.font = `${Math.round(r * .17)}px PopB`; g.fillStyle = CREMA; g.fillText(label, 0, r * .17);
  const th = Math.PI + clamp(val) * Math.PI;
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 10; g.shadowOffsetX = 5; g.shadowOffsetY = 6; g.beginPath(); g.moveTo(Math.cos(th) * r * .82, Math.sin(th) * r * .82);
  g.lineTo(Math.cos(th + 1.57) * r * .035, Math.sin(th + 1.57) * r * .035); g.lineTo(-Math.cos(th) * r * .14, -Math.sin(th) * r * .14); g.lineTo(Math.cos(th - 1.57) * r * .035, Math.sin(th - 1.57) * r * .035); g.closePath(); g.fillStyle = "#f04a3a"; g.fill(); g.restore();
  g.beginPath(); g.arc(0, 0, r * .07, 0, 7); { const hg = g.createRadialGradient(-r * .02, -r * .02, 1, 0, 0, r * .07); hg.addColorStop(0, "#e0e0e6"); hg.addColorStop(1, "#45454c"); g.fillStyle = hg; g.fill(); }
  g.beginPath(); g.arc(0, 0, r + 8, Math.PI + .25, Math.PI + 1.1); stroke(g, 3, "rgba(255,255,255,.25)");
  if (opts.value) { g.font = `${Math.round(r * .2)}px PopB`; g.fillStyle = opts.valueCol || CREMA; g.shadowColor = "#000"; g.shadowBlur = 8; g.fillText(opts.value, 0, r * .34); }
  g.restore();
}

// ================================================================ fibras de músculo liso + arteria (microscopio)
function makeMicroBase() { return mottle(W / 3, 1000 / 3, 19, [236, 150, 156], [198, 96, 112], 40); }
function micro(g, S, c, u) { // c = contracción 0..1
  const y0 = 500, y1 = 1320, R = rng(31);
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 50; g.beginPath(); g.roundRect(60, y0, 960, y1 - y0, 40); g.fillStyle = "#b86a74"; g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(60, y0, 960, y1 - y0, 40); g.clip(); g.drawImage(S.micro, 60, y0, 960, y1 - y0);
  // células musculares lisas en fusiforme, alineadas; se acortan y engrosan al contraerse
  const sx = 1 - .18 * c, sy = 1 + .35 * c;
  for (let row = 0; row < 22; row++) { const yy = y0 + 20 + row * 46; for (let i = -1; i < 9; i++) { const cx = 540 + (i * 150 + (row % 2) * 75 - 540) * sx + Math.sin(row * 3 + i) * 10, cy = yy + Math.sin(i * 2.1 + row) * 6;
      if (Math.abs(cx - 540) < lerp(70, 40, c)) continue; const lw = (60 + R() * 18) * sx, lh = (15 + R() * 4) * sy;
      g.beginPath(); g.moveTo(cx - lw, cy); g.bezierCurveTo(cx - lw * .4, cy - lh * 1.15, cx + lw * .4, cy - lh * 1.15, cx + lw, cy); g.bezierCurveTo(cx + lw * .4, cy + lh * 1.15, cx - lw * .4, cy + lh * 1.15, cx - lw, cy); g.closePath();
      const cg = g.createLinearGradient(0, cy - lh, 0, cy + lh); cg.addColorStop(0, lerpC("#f6b8bc", "#f09aa6", c)); cg.addColorStop(1, lerpC("#c25e6e", "#a83c58", c)); g.fillStyle = cg; g.fill(); stroke(g, 1.2, "rgba(110,30,50,.6)");
      g.beginPath(); g.ellipse(cx, cy, lw * .3, lh * .32, 0, 0, 7); g.fillStyle = "rgba(90,30,110,.75)"; g.fill();
      if (c > .3) for (let q = -2; q <= 2; q++) line(g, [[cx + q * lw * .25, cy - lh * .8], [cx + q * lw * .25 + 3, cy + lh * .8]], 1, `rgba(120,20,40,${.3 * c})`); } }
  // arteria vertical: se estrecha, la sangre se frena y se oscurece (sin oxígeno)
  const wv = lerp(92, 26, c) + 3 * Math.sin(u * 14) * c, wall = 14;
  const vp = (w) => { g.beginPath(); g.moveTo(540 - w / 2, y0 - 20); for (let yy = y0; yy <= y1 + 20; yy += 20) g.lineTo(540 - w / 2 - Math.sin(yy / 90) * 10 * (1 - c * .5), yy); for (let yy = y1 + 20; yy >= y0 - 20; yy -= 20) g.lineTo(540 + w / 2 - Math.sin(yy / 90) * 10 * (1 - c * .5), yy); g.closePath(); };
  g.save(); g.shadowColor = "rgba(40,0,10,.7)"; g.shadowBlur = 24; vp(wv + wall * 2); g.fillStyle = "#e7b0a8"; g.fill(); g.restore();
  vp(wv + wall * 2); { const wg = g.createLinearGradient(540 - wv, 0, 540 + wv, 0); wg.addColorStop(0, "#c98a84"); wg.addColorStop(.5, "#f6d4cc"); wg.addColorStop(1, "#a86862"); g.fillStyle = wg; g.fill(); }
  vp(wv); { const bg2 = g.createLinearGradient(540 - wv / 2, 0, 540 + wv / 2, 0); const deep = lerpC("#9a1222", "#4a1e4e", c), mid = lerpC("#c43a46", "#6a3a74", c); bg2.addColorStop(0, deep); bg2.addColorStop(.4, mid); bg2.addColorStop(1, deep); g.fillStyle = bg2; g.fill(); }
  g.save(); vp(wv); g.clip(); let pos = 0; for (let s2 = 0; s2 < u; s2 += 1 / 60) pos += lerp(320, 12, ss(0, 1.2, s2)) / 60;
  for (let i = 0; i < 18; i++) { const yy = y0 + ((i * 61 + pos) % (y1 - y0)), xx = 540 + Math.sin(i * 2.3) * wv * .22 - Math.sin(yy / 90) * 10 * (1 - c * .5);
    g.save(); g.translate(xx, yy); g.rotate(i); g.scale(1, .55); const rg = g.createRadialGradient(0, 0, 1, 0, 0, 17); rg.addColorStop(0, lerpC("#a3101f", "#4e1a50", c)); rg.addColorStop(.6, lerpC("#d02a38", "#7a4086", c)); rg.addColorStop(1, lerpC("#8a0a18", "#3a1040", c)); g.beginPath(); g.arc(0, 0, 17, 0, 7); g.fillStyle = rg; g.fill(); g.restore(); }
  g.restore();
  // tinte de hipoxia
  g.save(); g.globalAlpha = .28 * c; g.globalCompositeOperation = "multiply"; g.fillStyle = "#6a70b8"; g.fillRect(60, y0, 960, y1 - y0); g.restore();
  g.restore();
  g.beginPath(); g.roundRect(60, y0, 960, y1 - y0, 40); stroke(g, 2, "rgba(237,230,218,.5)");
  for (let i = 0; i < 4; i++) { const x0 = 60 + 30 + i * 6; } // marco del portaobjetos
}

// ================================================================ bolsa de agua caliente y chocolate
function hotBottle(g, x, y, s, rot = 0, steam = 0, t = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const body = () => { g.beginPath(); g.moveTo(-40, -250); g.lineTo(-40, -205); g.bezierCurveTo(-60, -195, -150, -190, -150, -130); g.lineTo(-150, 190); g.quadraticCurveTo(-150, 230, -110, 230); g.lineTo(110, 230); g.quadraticCurveTo(150, 230, 150, 190); g.lineTo(150, -130); g.bezierCurveTo(150, -190, 60, -195, 40, -205); g.lineTo(40, -250); g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 40; g.shadowOffsetX = 16; g.shadowOffsetY = 22; body(); g.fillStyle = "#b8321f"; g.fill(); g.restore();
  g.save(); body(); g.clip(); { const bg = g.createLinearGradient(-150, 0, 150, 0); bg.addColorStop(0, "#7a1c10"); bg.addColorStop(.25, "#e0583a"); bg.addColorStop(.45, "#f07a52"); bg.addColorStop(1, "#6a160c"); g.fillStyle = bg; g.fillRect(-160, -260, 320, 500); }
  // panel con nervaduras diagonales en relieve
  g.beginPath(); g.roundRect(-112, -110, 224, 300, 26); g.save(); g.clip();
  for (let k = -400; k < 400; k += 22) { line(g, [[k - 150, 210], [k + 150, -130]], 6, "rgba(90,20,10,.45)"); line(g, [[k - 147, 207], [k + 153, -133]], 2.5, "rgba(255,190,160,.35)"); } g.restore();
  g.beginPath(); g.roundRect(-112, -110, 224, 300, 26); stroke(g, 3, "rgba(80,15,8,.6)"); g.beginPath(); g.roundRect(-110, -108, 224, 300, 26); stroke(g, 1.5, "rgba(255,200,170,.3)");
  g.restore();
  body(); stroke(g, 1.6, "rgba(40,6,2,.85)");
  g.beginPath(); g.moveTo(-128, -120); g.lineTo(-128, 170); stroke(g, 10, "rgba(255,220,200,.25)"); ellipse(g, -100, -150, 26, 9, -.5); fill(g, "rgba(255,240,230,.4)");
  // tapón
  g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 14; g.shadowOffsetY = 6; g.beginPath(); g.roundRect(-52, -312, 104, 66, 12); { const cg = g.createLinearGradient(-52, 0, 52, 0); cg.addColorStop(0, "#1c1c20"); cg.addColorStop(.35, "#6a6a74"); cg.addColorStop(1, "#141418"); g.fillStyle = cg; g.fill(); } g.restore();
  for (let i = -44; i <= 44; i += 9) line(g, [[i, -306], [i, -252]], 2, "rgba(0,0,0,.45)");
  g.beginPath(); g.roundRect(-52, -312, 104, 66, 12); stroke(g, 1.4, "rgba(0,0,0,.9)");
  // vapor tibio
  if (steam > 0) for (let i = 0; i < 3; i++) { const ph = (t * .35 + i / 3) % 1; g.save(); g.globalAlpha = steam * Math.sin(Math.PI * ph) * .5; g.beginPath(); const sx = -30 + i * 30;
    g.moveTo(sx, -330 - ph * 120); g.bezierCurveTo(sx + 30, -370 - ph * 120, sx - 30, -410 - ph * 120, sx + 10, -460 - ph * 120); stroke(g, 8, "rgba(255,255,255,.7)"); g.restore(); }
  g.restore();
}
function chocolate(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const bar = () => { g.beginPath(); g.moveTo(-130, -230); g.lineTo(52, -230); g.arc(96, -214, 50, rad(200), rad(110), true); g.arc(122, -150, 30, rad(250), rad(100), true); g.lineTo(130, 230); g.lineTo(-130, 230); g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 40; g.shadowOffsetX = 16; g.shadowOffsetY = 22; bar(); g.fillStyle = "#3a1c10"; g.fill(); g.restore();
  g.save(); bar(); g.clip(); g.fillStyle = "#2a130a"; g.fillRect(-140, -240, 280, 480);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const px = -122 + c * 84, py = -222 + r * 76, w = 76, h = 68;
    const sg = g.createLinearGradient(px, py, px + w, py + h); sg.addColorStop(0, "#8a5034"); sg.addColorStop(.5, "#5e321e"); sg.addColorStop(1, "#3a1c0e"); g.beginPath(); g.roundRect(px, py, w, h, 6); g.fillStyle = sg; g.fill();
    g.beginPath(); g.roundRect(px + 12, py + 11, w - 24, h - 22, 4); const ig = g.createLinearGradient(px, py, px + w, py + h); ig.addColorStop(0, "#5a2e1a"); ig.addColorStop(1, "#7a4428"); g.fillStyle = ig; g.fill();
    line(g, [[px + 4, py + 4], [px + w - 6, py + 4]], 2, "rgba(255,210,170,.35)"); }
  // mordida: borde irregular con textura
  g.restore();
  g.save(); g.beginPath(); g.arc(96, -214, 50, rad(110), rad(200)); g.arc(122, -150, 30, rad(100), rad(250)); stroke(g, 7, "#4a2414"); g.restore();
  // envoltorio de aluminio y faja de papel en la mitad inferior
  g.save(); g.beginPath(); g.moveTo(-142, 40); for (let i = 0; i <= 10; i++) g.lineTo(-142 + i * 28.4, 40 + (i % 2 ? -14 : 6)); g.lineTo(142, 242); g.lineTo(-142, 242); g.closePath();
  const fg = g.createLinearGradient(-142, 0, 142, 0); fg.addColorStop(0, "#8a8c94"); fg.addColorStop(.3, "#eceef4"); fg.addColorStop(.5, "#a4a6ae"); fg.addColorStop(.7, "#f4f6fa"); fg.addColorStop(1, "#6a6c74"); g.fillStyle = fg; g.fill(); g.clip();
  const R = rng(4); for (let i = 0; i < 40; i++) { const px = -140 + R() * 280, py = 40 + R() * 200; line(g, [[px, py], [px + (R() - .5) * 60, py + (R() - .5) * 40]], 1.2, R() < .5 ? "rgba(255,255,255,.7)" : "rgba(60,60,70,.4)"); }
  g.beginPath(); g.rect(-142, 110, 284, 132); const pg = g.createLinearGradient(-142, 0, 142, 0); pg.addColorStop(0, "#4a0e14"); pg.addColorStop(.4, "#8e1e2a"); pg.addColorStop(1, "#3a0a10"); g.fillStyle = pg; g.fill();
  line(g, [[-142, 128], [142, 128]], 3, "rgba(230,190,110,.8)"); line(g, [[-142, 224], [142, 224]], 3, "rgba(230,190,110,.8)");
  g.font = "34px PopB"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "rgba(240,215,160,.92)"; g.fillText("CACAO 70", 0, 176);
  g.restore(); g.beginPath(); g.moveTo(-142, 40); for (let i = 0; i <= 10; i++) g.lineTo(-142 + i * 28.4, 40 + (i % 2 ? -14 : 6)); stroke(g, 1.4, "rgba(40,40,50,.7)");
  g.restore();
}
function selector(g, x, y, w, h, a, t) { if (a <= 0) return; const o = 6 * Math.sin(t * 6), L2 = 46; g.save(); g.globalAlpha = a; g.shadowColor = "rgba(255,255,255,.8)"; g.shadowBlur = 14;
  for (const [cx, cy, dx, dy] of [[x - o, y - o, 1, 1], [x + w + o, y - o, -1, 1], [x - o, y + h + o, 1, -1], [x + w + o, y + h + o, -1, -1]]) line(g, [[cx + dx * L2, cy], [cx, cy], [cx, cy + dy * L2]], 6, "#ffffff"); g.restore(); }

// ================================================================ escenas
const HOOK = (ctx, t, u, S) => { // 0. el útero aprieta: DOLOR a tope, DRAMA en cero
  bgDark(ctx, 900); const sq = .5 + .5 * Math.sin(u * 4.2);
  uterus(ctx, 540, 860, 1.12, { sq, t: u, glow: .6 + .4 * sq, shed: .4 });
  gauge(ctx, 290, 1380, 210, clamp(eOut(clamp(u / 1.6)) * .96 + .02 * Math.sin(u * 30)), "DOLOR", ss(.2, .6, u), { value: u > 1.4 ? "MUCHO" : "", valueCol: "#ff7a6a" });
  gauge(ctx, 790, 1380, 210, .005 + .008 * Math.sin(u * 9), "DRAMA", ss(2.8, 3.3, u), { value: u > 3.6 ? "0" : "", valueCol: "#7CFFB0" });
};
const LV = [["NIVEL 1", "leve: ni se nota", "#3fbf6a", .2], ["NIVEL 2", "molesto: no me hables", "#d8c040", .45], ["NIVEL 3", "fuerte: cancela planes", "#f08a3a", .75], ["NIVEL 4", "jefe final: te tumba", "#e8413a", 1]];
const OLD = [
  (ctx, t, u, S) => { // 1. a cada una le toca un nivel distinto (selector de videojuego)
    bgDark(ctx, 1000);
    ctx.save(); ctx.globalAlpha = ss(.1, .5, u); ctx.font = "34px PopB"; ctx.textAlign = "center"; ctx.fillStyle = GRIS; ctx.fillText("ELIGE TU NIVEL (spoiler: no se elige)", 540, 470); ctx.restore();
    const cur = u < 1.2 ? 0 : u < 2.0 ? 1 : u < 2.8 ? 2 : 3;
    LV.forEach(([lv, desc, col, p], i) => { const y = 530 + i * 250, a = ss(.15 + i * .18, .5 + i * .18, u); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(80, y, 920, 210, 18); ctx.fillStyle = "rgba(20,20,24,.9)"; ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.roundRect(80, y, 920, 210, 18); stroke(ctx, i === 3 ? 3 + 2 * Math.sin(u * 8) * (cur === 3) : 1.5, i === 3 ? `rgba(232,65,58,${.6 + .4 * (cur === 3)})` : "rgba(237,230,218,.35)");
      ctx.drawImage(S.uterusIcon, 105, y + 15, 220, 180); if (p > .5) { ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, 215, y + 100, 40, `rgba(230,40,40,${(p - .4) * .5})`, .6 + .4 * Math.sin(u * 6 + i)); ctx.restore(); }
      ctx.font = "44px PopB"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = CREMA; ctx.fillText(lv, 350, y + 78);
      ctx.font = "32px PopB"; ctx.fillStyle = col; ctx.fillText(desc, 350, y + 128);
      for (let k = 0; k < 10; k++) { const on = k < Math.round(p * 10) * ss(.4 + i * .18, 1 + i * .18, u) + .001 * 0, lit = k < Math.round(p * 10 * ss(.4 + i * .18, 1 + i * .18, u)); ctx.beginPath(); ctx.roundRect(350 + k * 58, y + 152, 50, 28, 4); ctx.fillStyle = lit ? col : "rgba(255,255,255,.08)"; ctx.fill(); stroke(ctx, 1, "rgba(0,0,0,.6)"); }
      ctx.restore(); });
    selector(ctx, 80, 530 + cur * 250, 920, 210, ss(.6, 1, u), u);
    // figCap(ctx, 1, "Dismenorrea: la intensidad varía de una a otra", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 2. el útero aprieta para sacar el endometrio
    bgDark(ctx, 950); const sq = ss(.3, .9, u) * (.55 + .45 * Math.sin(u * 3.3 - 1));
    uterus(ctx, 540, 960, 1.3, { sq, shed: ss(1.6, 3.4, u), t: u });
    squeezeArrows(ctx, 540, 960, 1.3, ss(.4, .9, u) * (.5 + .5 * sq), u);
    for (let i = 0; i < 5; i++) { const px = 540 + Math.sin(i * 2.4 + u * .6) * 120, py = 820 + Math.cos(i * 1.7 + u * .5) * 110 + i * 20; prostaglandin(ctx, px, py, .9, ss(2.6 + i * .1, 3.1 + i * .1, u) * (1 - ss(5.0, 5.3, u))); }
    callout(ctx, 540 + 40 * 1.3, 960 - 40 * 1.3, 900, 1330, "endometrio (se suelta)", ss(1.8, 2.4, u), ROSA);
    callout(ctx, 540 - 150 * 1.3, 960 + 20 * 1.3, 120, 1400, "miometrio (aprieta)", ss(.8, 1.4, u), AMB);
    callout(ctx, 600, 840, 900, 520, "prostaglandinas", ss(3.0, 3.6, u), AMB);
    callout(ctx, 160, 920, 120, 600, "ovario", ss(4.0, 4.6, u));
    // figCap(ctx, 1, "El útero se contrae para expulsar su capa interna", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 3. aprieta tanto que corta la sangre: sin oxígeno, calambre por días
    bgDark(ctx, 1000); const c = clamp(ss(0, 1.3, u) - .06 * Math.max(0, Math.sin(u * 2.2)) * ss(2, 3, u));
    micro(ctx, S, c, u);
    { const a = ss(.3, .8, u); ctx.save(); ctx.globalAlpha = a; ctx.font = "26px PopB"; ctx.fillStyle = GRIS; ctx.textAlign = "left"; ctx.fillText("OXÍGENO EN EL MÚSCULO", 90, 1400);
      ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(90, 1418, 420, 26); const ow = 420 * lerp(1, .12, ss(.2, 2.2, u)), og = ctx.createLinearGradient(90, 0, 510, 0); og.addColorStop(0, "#7c7cff"); og.addColorStop(1, "#c0c8ff"); ctx.fillStyle = og; ctx.fillRect(90, 1418, ow, 26); ctx.strokeStyle = "rgba(237,230,218,.6)"; ctx.lineWidth = 2; ctx.strokeRect(90, 1418, 420, 26); ctx.restore(); }
    callout(ctx, 540, 700, 860, 1440, "arteria (estrangulada)", ss(.6, 1.2, u), ROSA);
    callout(ctx, 300, 1000, 120, 440, "fibras musculares lisas", ss(1.4, 2.0, u));
    callout(ctx, 760, 1180, 900, 440, "calambre que no suelta", ss(2.3, 2.9, u), AMB);
    { const a = ss(4.7, 5.2, u); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.roundRect(560, 1000, 420, 230, 18); ctx.fillStyle = "rgba(12,12,14,.9)"; ctx.fill(); stroke(ctx, 2, "rgba(255,211,90,.7)"); ctx.restore(); readout(ctx, 590, 1050, "DURACIÓN TÍPICA", "8 a 72", "h", a, AMB); } }
    // figCap(ctx, 2, "Isquemia: el músculo aprieta la arteria y falta oxígeno", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 4. cifras: cuántas tienen cólicos y cuántas faltan a clase
    bgDark(ctx, 1000); const bs = .2;
    for (let i = 0; i < 10; i++) { const col = i % 5, row = Math.floor(i / 5), x = 170 + col * 185, y = 420 + row * 300, lit = i < 7 && u > .6 + i * .16, a = ss(.05 + i * .05, .35 + i * .05, u);
      if (a <= 0) continue; ctx.save(); ctx.globalAlpha = a; ctx.translate(x - 260 * bs, y); ctx.scale(bs, bs); ctx.drawImage(lit ? S.bodyLit : S.body, 0, 0); if (lit) { ctx.globalCompositeOperation = "lighter"; glowDot(ctx, 260, 760, 70, "rgba(240,40,40,.6)", .6 + .4 * Math.sin(u * 5 + i)); } ctx.restore(); }
    readout(ctx, 90, 1080, "TIENEN CÓLICOS MENSTRUALES", "71", "de cada 100", ss(1.6, 2.1, u), AMB);
    // una de cada cinco falta: figura tumbada en su cama
    const b2 = ss(2.9, 3.4, u);
    if (b2 > 0) { ctx.save(); ctx.globalAlpha = b2; for (let i = 0; i < 5; i++) { const x = 170 + i * 185, y = 1240; if (i === 2) continue; ctx.save(); ctx.translate(x - 260 * .13, y); ctx.scale(.13, .13); ctx.drawImage(S.body, 0, 0); ctx.restore(); }
      const lie = eOut(clamp((u - 3.3) / .8)); ctx.save(); ctx.translate(540, 1428); ctx.rotate(-Math.PI / 2 * lie); ctx.scale(.13, .13); ctx.translate(-260, -1405); ctx.drawImage(S.bodyLit, 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(400, 1430, 280, 26, 8); const bg = ctx.createLinearGradient(0, 1430, 0, 1456); bg.addColorStop(0, "#8a8aa0"); bg.addColorStop(1, "#3a3a4a"); ctx.fillStyle = bg; ctx.fill(); ctx.restore(); ctx.restore();
      callout(ctx, 600, 1418, 760, 1215, "hoy no, gracias", ss(4.0, 4.6, u), ROSA); }
    readout(ctx, 600, 1060, "FALTA A CLASE POR EL DOLOR", "20", "de cada 100", ss(3.4, 3.9, u), ROSA);
    // figCap(ctx, 3, "Metaanálisis de 21 573 jóvenes (Parry et al., 2019)", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 5. Oxford: el cerebro procesa distinto el dolor
    bgDark(ctx, 900);
    for (const [x, lab, col, act] of [[300, "sin cólicos", AZUL, 0], [790, "con cólicos", "#ff6a5a", 1]]) {
      brainAt(ctx, S, x, 900, .5); const R = rng(act ? 3 : 8);
      ctx.save(); ctx.globalCompositeOperation = "lighter"; for (let i = 0; i < 5; i++) { const px = x - 140 + R() * 260, py = 790 + R() * 150; glowDot(ctx, px, py, 26, act ? "rgba(255,80,50,.5)" : "rgba(80,140,255,.45)", ss(.8 + i * .1, 1.4 + i * .1, u) * (.7 + .3 * Math.sin(u * 6 + i))); } ctx.restore();
      ctx.save(); ctx.globalAlpha = ss(.4, .9, u); ctx.font = "36px PopB"; ctx.textAlign = "center"; ctx.fillStyle = col; ctx.fillText(lab, x, 1130); ctx.font = "28px PopB"; ctx.fillStyle = GRIS; ctx.fillText(act ? "el dolor no se apaga" : "el cerebro lo frena", x, 1180); ctx.restore(); }
    line(ctx, [[540, 700], [540, 1200]], 2, "rgba(237,230,218,.3)", [8, 10]);
    readout(ctx, 90, 1300, "UNIVERSIDAD DE OXFORD · 2011", "+ sensibles", "al dolor todo el mes", ss(1.6, 2.1, u), AMB);
    // figCap(ctx, 4, "Respuesta cerebral al dolor (Vincent et al., Pain 2011)", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 6. endometriosis: si cada mes te tumba, no es normal
    bgDark(ctx, 950); uterus(ctx, 540, 920, 1.05, { lesions: ss(.3, 2.2, u), t: u, sq: .15 * Math.sin(u * 3) });
    callout(ctx, 540 - 300 * 1.05, 920 - 70 * 1.05, 120, 1250, "focos de endometriosis", ss(1.0, 1.6, u), "#d98ad0");
    callout(ctx, 540 + 336 * 1.05, 920 - 66 * 1.05, 900, 1250, "fuera del útero", ss(1.6, 2.2, u), "#d98ad0");
    readout(ctx, 90, 440, "ENDOMETRIOSIS (OMS)", "1 de 10", "mujeres", ss(1.8, 2.3, u), "#d98ad0");
    const st = 0; if (st > 0) { ctx.save(); ctx.translate(540, 1420); ctx.rotate(-.06); ctx.scale(lerp(1.4, 1, eOut(st)), lerp(1.4, 1, eOut(st))); ctx.globalAlpha = st;
      ctx.beginPath(); ctx.roundRect(-330, -70, 660, 140, 14); ctx.fillStyle = "rgba(14,10,10,.85)"; ctx.fill(); stroke(ctx, 5, "#e8413a"); ctx.beginPath(); ctx.roundRect(-318, -58, 636, 116, 10); stroke(ctx, 1.5, "rgba(232,65,58,.7)");
      ctx.font = "50px PopB"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#ff6a5a"; ctx.fillText("NO ES NORMAL", 0, -12); ctx.font = "30px PopB"; ctx.fillStyle = CREMA; ctx.globalAlpha = st * ss(5.2, 5.6, u); ctx.fillText("consulta a tu médico", 0, 40); ctx.restore(); }
    // figCap(ctx, 5, "Endometriosis: tejido como el endometrio fuera del útero", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 7. "no le digas exagerada": el medidor de drama sigue en cero
    bgDark(ctx, 950);
    gauge(ctx, 540, 1000, 380, .006 + .01 * Math.sin(u * 7), "DRAMA", 1, { value: "0", valueCol: "#7CFFB0" });
    gauge(ctx, 720, 1370, 160, .93 + .03 * Math.sin(u * 20), "DOLOR", ss(.6, 1.1, u), { value: "REAL", valueCol: "#ff7a6a" });
    callout(ctx, 540 - 380 * .7, 1000 - 30, 120, 1250, "lectura: cero drama", ss(1.0, 1.6, u), "#7CFFB0");
    callout(ctx, 700, 800, 940, 520, "\"exagerada\": error de lectura", ss(2.3, 2.9, u), ROSA);
    // figCap(ctx, 7, "Calibración: el dolor menstrual es real", ss(.3, .8, u));
  },
  (ctx, t, u, S) => { // 8. "¿bolsa caliente o chocolate?"
    bgDark(ctx, 1000); const a1 = eBack(clamp((u - .15) / .6)), a2 = eBack(clamp((u - .45) / .6));
    if (a1 > 0) hotBottle(ctx, 300, 1040, .95 * a1, -.08, 1, u);
    if (a2 > 0) chocolate(ctx, 790, 1060, .95 * a2, .1);
    // bolsa @43.7 (u=1.1), chocolate @44.8 (u=2.2), las dos @45.3
    const pick = u < 2.1 ? 0 : u < 2.7 ? 1 : 2;
    if (pick < 2) selector(ctx, pick ? 640 : 140, 700, pick ? 310 : 320, 640, ss(1.0, 1.3, u), u);
    else { selector(ctx, 120, 690, 860, 660, 1, u); }
    callout(ctx, 300, 1130, 120, 1420, "calor: alivia el cólico", ss(1.3, 1.8, u), AMB);
    callout(ctx, 790, 950, 940, 1510, "chocolate: apoyo moral", ss(2.3, 2.8, u), "#e0a070");
    { const a = ss(2.8, 3.1, u); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.font = "44px PopB"; ctx.textAlign = "center"; ctx.fillStyle = "#7CFFB0"; ctx.shadowColor = "#000"; ctx.shadowBlur = 10; ctx.fillText("¿por qué no las dos?", 540, 560); ctx.restore(); } }
    // figCap(ctx, 8, "Tratamiento de apoyo recomendado por la ciencia (y el cariño)", ss(.3, .8, u));
  },
];

// ================================================================ escenas cartoon: la protagonista es ELLA
const { ella, uteroToon, bgToon, bokeh, halo, bolsaToon, chocoToon, maletin, recamara, cobija, ink, thick, sweatDrop } = T;
const shake = (u, a) => [Math.sin(u * 53) * a, Math.cos(u * 47) * a];
const LVC = ["#57c26a", "#e8c040", "#f08a3a", "#e8413a"];
function heart(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.closePath(); }, "#ff5d8a", 6); g.restore(); }
function painBolts(g, x, y, s, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); // rayitos de dolor
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * .55, r0 = 120 + 10 * Math.sin(t * 9 + i), r1 = r0 + 70;
    const P = [[Math.cos(an) * r0, Math.sin(an) * r0], [Math.cos(an + .12) * (r0 + 35), Math.sin(an + .12) * (r0 + 35)], [Math.cos(an - .08) * (r0 + 40), Math.sin(an - .08) * (r0 + 40)], [Math.cos(an) * r1, Math.sin(an) * r1]];
    thick(g, P, 10, "#ffd35a"); } g.restore(); }
const ELLA_HOOK = (ctx, t, u, S) => { // gancho en 3 planos rápidos: dolor → "ellas" (tres chicas) → "¡no es drama!"
  const shot = u < 1.72 ? 0 : u < 3.52 ? 1 : 2, v = u - [0, 1.72, 3.52][shot];
  if (shot === 0) { // primer plano extremo con dolor
    bgToon(ctx, "#5e2150", "#140812", 540, 1150); bokeh(ctx, t, 16, 4);
    halo(ctx, 540, 1900, 520, "rgba(255,50,40,.7)", .55 + .3 * Math.sin(u * 7));
    const [sx, sy] = shake(u, 6); ella(ctx, 540 + sx, 1160 + sy, lerp(1.95, 1.75, eOut(clamp(v / 1.7))), { t: u, look: [-.3, .5], lid: .42, brows: [16, 16], tilt: [.42, .42], mouth: "pain", sweat: 1 });
  } else if (shot === 1) { // "tanto como ELLAS dicen": tres chicas distintas, mismo dolor
    bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1150); bokeh(ctx, t, 16, 6);
    const z = lerp(1.0, 1.1, v / 1.8); ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540 - 8 * v, -1150);
    const G = [[215, 1060, .66, { hair: "#c9772e", shirt: "#3fa7a0", shirtS: "#2c847e", skin: "#f7cba8" }, .15], [865, 1060, .66, { hair: "#141012", shirt: "#e8a33a", shirtS: "#c4822a", skin: "#c98a5e", skinS: "#a86c44" }, .3], [540, 1120, .8, {}, 0]];
    G.forEach(([x, y, s, look, d], k) => { const a = eBack(clamp((v - d) / .35)); if (a <= 0) return; const [sx, sy] = shake(u + k, 3);
      ctx.save(); ctx.translate(x + sx, y + sy); ctx.scale(a, a);
      halo(ctx, 0, 360 * s / .5, 260 * s / .5, "rgba(255,50,40,.6)", .55 + .3 * Math.sin(u * 7 + k));
      ella(ctx, 0, 0, s, { t: u + k, ...look, mouth: "pain", lid: .3 + .1 * k, brows: [14, 14], tilt: [.4, .4], sweat: 1, look: [k === 2 ? 0 : (k ? -.5 : .5), .3] });
      uteroToon(ctx, 0, 420 * s / .5 - 40, .22 * s / .5, { lvl: 4, t: u + k }); painBolts(ctx, 0, 420 * s / .5 - 40, .45 * s / .5, ss(.5, .8, v), u + k);
      ctx.restore(); });
    ctx.restore();
  } else { // "y no, no es DRAMA": mirada firme a cámara
    bgToon(ctx, "#7a2432", "#1a0810", 540, 1150); bokeh(ctx, t, 16, 8);
    const z = lerp(1.45, 1.72, eOut(clamp(v / .3))) + .04 * v; ctx.save(); ctx.translate(540, 1160); ctx.rotate(lerp(0, -.09, eOut(clamp(v / .3)))); ctx.translate(-540, -1160);
    ella(ctx, 540, 1160, z, { t: u, look: [0, 0], lid: .3, brows: [-6, -6], tilt: [-.3, -.3], mouth: "flat", sweat: .4, vein: eBack(clamp((v - .45) / .35)) }); ctx.restore();
  }
  const fl = Math.max(1 - Math.abs(u - 1.72) / .09, 1 - Math.abs(u - 3.52) / .09, 0); // destello en cada corte
  if (fl > 0) { ctx.save(); ctx.globalAlpha = fl * .85; ctx.fillStyle = "#fff"; ctx.fillRect(-600, -600, 2400, 3200); ctx.restore(); }
};
const ELLA_NIVELES = (ctx, t, u, S) => { // cuatro "ellas", cuatro niveles de dolor; la cámara acaba en el nivel 4
  bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1050); bokeh(ctx, t, 14, 7);
  const P = [[285, 790], [795, 790], [285, 1360], [795, 1360]], when = [.3, 1.2, 2.0, 2.8];
  const zk = eIO(clamp((u - 3.55) / 1.1)), z = lerp(1, 1.5, zk), F = [lerp(540, P[3][0], zk), lerp(1075, P[3][1] + 20, zk)];
  const EX = [{ mouth: "smile", brows: [12, 12] }, { mouth: "wavy", lid: .25, tilt: [.15, .15] }, { mouth: "pain", lid: .2, tilt: [.35, .35], brows: [10, 10], sweat: .8 },
    { mouth: "pain", lid: .45, tilt: [.45, .45], brows: [14, 14], sweat: 1 }];
  ctx.save(); ctx.translate(540, 1075); ctx.scale(z, z); ctx.translate(-F[0], -F[1]);
  P.forEach(([x, y], i) => { const a = eBack(clamp((u - when[i]) / .45)); if (a <= 0) return;
    ctx.save(); if (i < 3) ctx.globalAlpha = 1 - zk; ctx.translate(x, y); ctx.scale(a, a);
    const [sx, sy] = i === 3 ? shake(u, 4) : [0, 0], card = () => { ctx.beginPath(); ctx.roundRect(-225, -250, 450, 470, 34); };
    ink(ctx, card, i === 3 ? "#5a1e2a" : "#33304e", 7);
    ctx.save(); card(); ctx.clip(); if (i === 3) halo(ctx, 0, 160, 260, "rgba(255,60,40,.7)", .6 + .3 * Math.sin(u * 7));
    ella(ctx, sx, -40 + sy, .44, { t: u, ...EX[i] }); uteroToon(ctx, sx, 175 + sy, .16, { lvl: i + 1, t: u }); ctx.restore();
    card(); ctx.lineWidth = 7; ctx.strokeStyle = "#1a1218"; ctx.stroke();
    ink(ctx, () => { ctx.beginPath(); ctx.arc(-195, -222, 44, 0, 7); }, LVC[i], 6);
    ctx.font = "56px PopX"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1a1218"; ctx.fillText(String(i + 1), -195, -218);
    for (let k = 0; k < 4; k++) ink(ctx, () => { ctx.beginPath(); ctx.roundRect(-120 + k * 62, 236, 52, 34, 8); }, k <= i ? LVC[i] : "#2c2f44", 5);
    if (i === 3) painBolts(ctx, sx, 175 + sy, .55, ss(3.0, 3.3, u), u);
    ctx.restore(); });
  ctx.restore();
};
const ELLA_CAMA = (ctx, t, u, S) => { // "si cada mes te tumba, no es normal. Ve al médico"
  const z = lerp(1.06, 1.16, u / 3.4); ctx.save(); ctx.translate(540, 1110); ctx.scale(z, z); ctx.translate(-600, -1150);
  recamara(ctx, t);
  const hurt = ss(1.3, 1.6, u), med = ss(2.5, 2.8, u);
  ella(ctx, 650, 1010, .62, { t: u, mouth: med ? "wavy" : "pain", lid: .3 + .15 * hurt - .25 * med, brows: [10 + 10 * med, 10 + 10 * med], tilt: [.35, .35], sweat: .6 + .4 * hurt, look: med ? [-.8, .2] : [0, .3] });
  halo(ctx, 650, 1360, 220, "rgba(255,50,40,.65)", .6 + .3 * Math.sin(u * 7));
  cobija(ctx, t);
  halo(ctx, 650, 1330, 200, "rgba(255,60,40,.5)", .5 + .3 * Math.sin(u * 7)); uteroToon(ctx, 650, 1345, .3, { lvl: 4, t: u });
  for (const sd of [-1, 1]) { ink(ctx, () => { ctx.beginPath(); ctx.ellipse(650 + sd * 170, 1320, 60, 44, sd * .3, 0, 7); }, "#f5c09c", 6); }
  const b = eBack(clamp((u - 2.5) / .5)); if (b > 0) { halo(ctx, 165, 1180, 150 * b, "rgba(255,80,70,.4)"); maletin(ctx, 170, 1180, .75 * b); }
  ctx.restore();
};
const ELLA_EXAGERADA = (ctx, t, u, S) => { // "si te dice 'me duele'..." (súplica) → "no le digas exagerada" (mirada asesina)
  const ang = ss(2.15, 2.3, u), plead = ss(1.3, 1.5, u) * (1 - ang);
  bgToon(ctx, "#3d2c40", "#110b14", 540, 1100);
  ctx.save(); ctx.globalAlpha = ang; bgToon(ctx, "#8a2432", "#1a0810", 540, 1100); ctx.restore(); bokeh(ctx, t, 14, 9);
  const [sx, sy] = shake(u, 9 * ang * (1 - ss(2.6, 3.1, u))), z = lerp(1.45, 1.55, u / 3.85) + .2 * eOut(ang);
  ella(ctx, 540 + sx, 1130 + sy, z, { t: u, look: ang ? [0, 0] : plead ? [0, -.1] : [-.4, .5], lid: ang ? .42 : plead ? 0 : .3,
    brows: ang ? [-10, -10] : plead ? [26, 26] : [12, 12], tilt: ang ? [-.38, -.38] : plead ? [.45, .45] : [.3, .3],
    mouth: ang ? "clench" : plead ? "wavy" : "pain", wide: plead > -.5, sweat: ang ? 0 : .7, vein: eBack(clamp((u - 2.3) / .3)) });
  const up = eBack(clamp((u - 2.55) / .4)); if (up > 0) uteroToon(ctx, 900, lerp(2150, 1600, up), .5, { lvl: 4, t: u }); // el útero también se enoja
};
function armIn(ctx, sd, hx, hy) { // brazo de alguien que entra desde el borde con manga roja
  const x0 = sd < 0 ? -80 : 1160, y0 = 1950; thick(ctx, [[x0, y0], [lerp(x0, hx, .55), lerp(y0, hy, .4) + 40], [hx, hy]], 82, "#ed5446");
  ink(ctx, () => { ctx.beginPath(); ctx.ellipse(hx, hy, 58, 52, 0, 0, 7); }, "#f1b38a", 6); }
const ELLA_REGALO = (ctx, t, u, S) => { // "pregúntale: ¿bolsa caliente o chocolate?" — le ofrecen las dos y ella sonríe
  bgToon(ctx, "#7a2432", "#1a0810", 540, 1000); bokeh(ctx, t, 18, 11);
  const up1 = eBack(clamp((u - 1.0) / .45)), up2 = eBack(clamp((u - 2.15) / .45)), happy = ss(2.95, 3.15, u), wink = u > 3.0 && u < 3.6, z = lerp(.92, .98, clamp(u / 5));
  const look = happy ? [0, 0] : u > 2.2 ? [.8, .3] : u > 1.05 ? [-.8, .3] : [0, .2];
  ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  ella(ctx, 540, 1010, .9, { t: u, look, mouth: happy ? "smile" : u > 1.05 ? "O" : "wavy", brows: happy ? [14, 14] : u > 1.05 ? [24, 24] : [8, 8], tilt: happy ? [0, 0] : [.2, .2], wink, lid: happy ? 0 : .2 });
  ctx.save(); ctx.translate(-100, 110); cobija(ctx, t); ctx.restore();
  if (up1 > 0) { const hx = lerp(-60, 200, up1), hy = lerp(1900, 1420, up1); halo(ctx, hx, hy - 220, 210, "rgba(255,150,70,.4)", up1); armIn(ctx, -1, hx, hy); bolsaToon(ctx, hx + 10, hy - 200, .8, -.12 + .05 * Math.sin(u * 3)); }
  if (up2 > 0) { const hx = lerp(1140, 880, up2), hy = lerp(1900, 1420, up2); halo(ctx, hx, hy - 200, 200, "rgba(255,150,70,.35)", up2); armIn(ctx, 1, hx, hy); chocoToon(ctx, hx - 5, hy - 190, .82, .12 + .05 * Math.sin(u * 3 + 1)); }
  for (let i = 0; i < 6; i++) { const ph = (u * .5 + i / 6) % 1; heart(ctx, 540 + Math.sin(i * 2.1 + u) * 330, 1000 - ph * 480, .9, happy * Math.sin(ph * Math.PI)); }
  ctx.restore();
};

// ================================================================ montaje: cartoon ↔ lámina científica
const SCN = [ELLA_HOOK, ELLA_NIVELES, OLD[1], OLD[2], OLD[3], OLD[4], OLD[5], ELLA_CAMA, ELLA_EXAGERADA, ELLA_REGALO];
const FOC = [[540, 1100], [540, 1100], [540, 960], [540, 1000], [540, 1000], [540, 1000], [540, 960], [540, 1100], [540, 1100], [540, 1100]];
const ZM = [[1, 1], [1, 1], [1.0, 1.06], [1.0, 1.02], [1.0, 1.03], [1.0, 1.06], [1.0, 1.08], [1, 1], [1, 1], [1, 1]];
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
  name: "ejemplo_regla", W, H, fps: FPS, dur: DUR, out: path.join(HERE, "out_ella"),
  setup(ctx) {
    const off = C.createCanvas(W, H), grain = C.createCanvas(W + 256, H + 256), gc = grain.getContext("2d"), img = gc.createImageData(W + 256, H + 256), R = rng(3);
    for (let q = 0; q < img.data.length; q += 4) { const v = R() * 255; img.data[q] = img.data[q + 1] = img.data[q + 2] = v; img.data[q + 3] = 255; } gc.putImageData(img, 0, 0);
    const body = makeBody(), bodyLit = C.createCanvas(body.width, body.height), bl = bodyLit.getContext("2d"); bl.drawImage(body, 0, 0); bl.globalCompositeOperation = "source-atop"; bl.fillStyle = "rgba(255,170,60,.55)"; bl.fillRect(0, 0, body.width, body.height);
    return { off, grain, brain: makeBrain(), body, bodyLit, micro: makeMicroBase() };
  },
  frame(ctx, t, i, S) {
    let k = 0; for (let j = 0; j < START.length; j++) if (t >= START[j]) k = j; const u = t - START[k];
    const toon = (kk) => [0, 1, 7, 8, 9].includes(kk);
    const draw = (c, kk, uu) => { const z = lerp(ZM[kk][0], ZM[kk][1], clamp(uu / LEN(kk))), F = FOC[kk]; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#111113"; c.fillRect(0, 0, W, H); c.translate(540, 1100); c.scale(z, z); c.translate(-F[0], -F[1]); SCN[kk](c, START[kk] + uu, uu, S); c.restore();
      if (!toon(kk)) { // pase de luz de la lámina científica solo en sus escenas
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
  fs.mkdirSync(path.join(HERE, "out_ella/f"), { recursive: true });
  const c = C.createCanvas(W, H), ctx = c.getContext("2d"), S = await SPEC.setup(ctx);
  for (let i = a; i < b; i++) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#111113"; ctx.fillRect(0, 0, W, H); SPEC.frame(ctx, i / FPS, i, S);
    fs.writeFileSync(path.join(HERE, `out_ella/f/${String(i).padStart(4, "0")}.jpg`), c.toBuffer("image/jpeg", 93)); }
} else run(SPEC);
