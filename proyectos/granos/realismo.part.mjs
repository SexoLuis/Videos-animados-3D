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
  g.restore(); g.restore(); }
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
function bacteriaToon(g, x, y, s, t, k = 0) { sombraSuelo(g, x + 10 * s, y + 90 * s, 150 * s, .45); g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.2 * Math.sin(t * 6 + k));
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
