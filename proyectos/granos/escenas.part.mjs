// ================================================================ piezas nuevas (granos premenstruales)
const { chocoToon } = T;
function granoEn(g, x, y, s, a = 1) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(s * a, s * a); // grano sobre la piel
  const gr = g.createRadialGradient(0, 0, 4, 0, 0, 70); gr.addColorStop(0, "rgba(220,60,60,.7)"); gr.addColorStop(1, "rgba(220,60,60,0)"); g.fillStyle = gr; g.fillRect(-72, -72, 144, 144);
  ink(g, () => { g.beginPath(); g.ellipse(0, 0, 36, 30, 0, 0, 7); }, "#e06a5e", 4); const hg = g.createRadialGradient(-4, -8, 2, 0, -4, 16); hg.addColorStop(0, "#fffbe8"); hg.addColorStop(1, "#f0d890"); g.beginPath(); g.arc(0, -4, 14, 0, 7); g.fillStyle = hg; g.fill();
  g.beginPath(); g.arc(-5, -10, 4, 0, 7); g.fillStyle = "#fff"; g.fill(); g.restore(); }
function granoToon(g, x, y, s, t, { mood = "grin", look = [0, 0], legs = 0, hat = 0, wave = 0, nose = 0 } = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.05 * Math.sin(t * 3));
  if (legs) for (const sd of [-1, 1]) { const ph = Math.sin(t * 10 + (sd > 0 ? Math.PI : 0)) * legs; thick(g, [[sd * 60, 150], [sd * 60 + ph * 40, 260]], 30, "#e06a5e"); ink(g, () => { g.beginPath(); g.ellipse(sd * 60 + ph * 40 + 20, 270, 46, 22, 0, 0, 7); }, "#2a2236", 4); }
  const B = () => { g.beginPath(); g.moveTo(-210, 170); g.bezierCurveTo(-220, -40, -120, -170, 0, -170); g.bezierCurveTo(120, -170, 220, -40, 210, 170); g.closePath(); };
  halo(g, 0, 40, 300, "rgba(255,80,80,.3)"); ink(g, B, "#e8705f", 6); g.save(); B(); g.clip(); shadeR(g, -60, -60, 260, .45, .35); g.restore();
  const hg = g.createRadialGradient(-20, -150, 6, 0, -120, 80); hg.addColorStop(0, "#fffbe8"); hg.addColorStop(1, "#f2d47a"); ink(g, () => { g.beginPath(); g.ellipse(0, -118, 86, 60, 0, 0, 7); }, null, 4); g.beginPath(); g.ellipse(0, -118, 86, 60, 0, 0, 7); g.fillStyle = hg; g.fill(); g.beginPath(); g.ellipse(-30, -140, 22, 12, -.3, 0, 7); g.fillStyle = "rgba(255,255,255,.8)"; g.fill();
  for (const ex of [-60, 60]) { ink(g, () => { g.beginPath(); g.ellipse(ex, 10, 34, 40, 0, 0, 7); }, "#fff", 4); g.beginPath(); g.arc(ex + look[0] * 12, 14 + look[1] * 12, 16, 0, 7); g.fillStyle = "#120c0c"; g.fill(); g.beginPath(); g.arc(ex - 6 + look[0] * 12, 6, 6, 0, 7); g.fillStyle = "#fff"; g.fill(); }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 60, -42); g.rotate(sd * (mood === "grin" ? -.3 : .1)); g.beginPath(); g.roundRect(-30, -7, 60, 14, 7); g.fillStyle = INK2; g.fill(); g.restore(); }
  if (mood === "grin") { ink(g, () => { g.beginPath(); g.moveTo(-60, 80); g.quadraticCurveTo(0, 150, 60, 80); g.closePath(); }, "#5a1520", 4); g.beginPath(); g.rect(-40, 80, 80, 14); g.fillStyle = "#fff"; g.fill(); }
  else if (mood === "smug") { g.beginPath(); g.moveTo(-40, 96); g.quadraticCurveTo(10, 110, 50, 82); g.lineWidth = 7; g.strokeStyle = INK2; g.lineCap = "round"; g.stroke(); }
  else { g.beginPath(); g.arc(0, 100, 16, 0, Math.PI); g.lineWidth = 6; g.strokeStyle = INK2; g.stroke(); }
  if (hat) { g.save(); g.translate(30, -170); g.rotate(.25); ink(g, () => { g.beginPath(); g.moveTo(-50, 0); g.lineTo(0, -130); g.lineTo(50, 0); g.closePath(); }, "#7b3fc4", 4); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-26 + i * 24, -24 - i * 34, 7, 0, 7); g.fillStyle = "#ffe14a"; g.fill(); } ink(g, () => { g.beginPath(); g.arc(0, -132, 16, 0, 7); }, "#ffe14a", 3); g.restore(); }
  if (wave) { g.save(); g.translate(200, 20); g.rotate(-.6 + .4 * Math.sin(t * 9)); thick(g, [[0, 0], [70, -90]], 28, "#e8705f"); g.restore(); }
  g.restore(); }
function hormonaToon(g, x, y, s, t, kind, { mood = "grin", hat = 0, mega = 0, look = [0, 0], dance = 0 } = {}) { g.save(); g.translate(x, y + Math.abs(Math.sin(t * 8)) * -30 * dance); g.scale(s, s); g.rotate(dance * .15 * Math.sin(t * 8));
  const col = kind === "e" ? "#ff8ac4" : "#6aa8ff", col2 = kind === "e" ? "#e05a9c" : "#3a78d8";
  const B = () => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; g.lineTo(Math.cos(a) * 170, Math.sin(a) * 170); } g.closePath(); };
  ink(g, B, col, 6); g.save(); B(); g.clip(); shadeR(g, -50, -60, 220, .4, .35); for (const [cx, cy] of [[-40, 90], [10, 120], [55, 90]]) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; g.lineTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26); } g.closePath(); g.lineWidth = 5; g.strokeStyle = col2; g.stroke(); } g.restore();
  for (const ex of [-55, 55]) { ink(g, () => { g.beginPath(); g.ellipse(ex, -30, 32, 38, 0, 0, 7); }, "#fff", 4); g.beginPath(); g.arc(ex + look[0] * 12, -26 + look[1] * 12, 15, 0, 7); g.fillStyle = "#120c0c"; g.fill(); g.beginPath(); g.arc(ex - 6 + look[0] * 12, -34, 5, 0, 7); g.fillStyle = "#fff"; g.fill(); }
  if (kind === "e") for (const ex of [-55, 55]) for (let k = 0; k < 3; k++) line(g, [[ex - 20 + k * 20, -66], [ex - 26 + k * 22, -84]], 5, INK2); // pestañas
  if (mood === "grin") ink(g, () => { g.beginPath(); g.moveTo(-46, 30); g.quadraticCurveTo(0, 90, 46, 30); g.closePath(); }, "#5a1520", 4);
  else if (mood === "yell") ink(g, () => { g.beginPath(); g.ellipse(0, 46, 34, 30, 0, 0, 7); }, "#5a1520", 4);
  else { g.beginPath(); g.moveTo(-30, 40); g.quadraticCurveTo(0, 56, 30, 40); g.lineWidth = 6; g.strokeStyle = INK2; g.stroke(); }
  if (hat === 1) { g.save(); g.translate(20, -150); g.rotate(.2); ink(g, () => { g.beginPath(); g.moveTo(-44, 0); g.lineTo(0, -120); g.lineTo(44, 0); g.closePath(); }, "#ffe14a", 4); ink(g, () => { g.beginPath(); g.arc(0, -122, 14, 0, 7); }, "#ff5d8a", 3); g.restore(); }
  if (hat === 2) { g.save(); g.translate(0, -150); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 150, 30, 0, 0, 7); }, "#e8c05a", 4); ink(g, () => { g.beginPath(); g.moveTo(-90, 0); g.bezierCurveTo(-80, -110, 80, -110, 90, 0); g.closePath(); }, "#f2d47a", 4); ink(g, () => { g.beginPath(); g.rect(-90, -26, 180, 22); }, "#ff5d8a", 3); g.restore(); } // sombrero de playa
  if (mega) { g.save(); g.translate(150, 20); g.rotate(-.25); ink(g, () => { g.beginPath(); g.moveTo(0, -30); g.lineTo(150, -90); g.lineTo(150, 90); g.lineTo(0, 30); g.closePath(); }, "#ff5a4a", 5); ink(g, () => { g.beginPath(); g.roundRect(-40, -34, 46, 68, 10); }, "#3a3f4a", 4);
    for (let k = 0; k < 3; k++) { const ph = (t * 2 + k / 3) % 1; g.beginPath(); g.arc(160, 0, 40 + ph * 160, -.6, .6); g.lineWidth = 8; g.strokeStyle = `rgba(255,230,120,${1 - ph})`; g.stroke(); } g.restore(); }
  g.restore(); }
function glandulaToon(g, x, y, s, t, pump = 0) { g.save(); g.translate(x, y); g.scale(s * (1 + .06 * pump * Math.sin(t * 14)), s * (1 - .06 * pump * Math.sin(t * 14)));
  const B = () => { g.beginPath(); for (const [px, py, r] of [[-90, 20, 100], [80, 20, 100], [0, -40, 110], [0, 90, 100]]) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } };
  for (const [px, py, r] of [[-90, 20, 100], [80, 20, 100], [0, -40, 110], [0, 90, 100]]) { g.beginPath(); g.arc(px, py, r + 4, 0, 7); g.fillStyle = "#2a1a18"; g.fill(); }
  B(); g.fillStyle = "#f2c45a"; g.fill(); g.save(); B(); g.clip(); shadeR(g, -60, -80, 260, .4, .35); g.restore();
  for (const ex of [-50, 50]) { ink(g, () => { g.beginPath(); g.ellipse(ex, 0, 30, 36, 0, 0, 7); }, "#fff", 4); g.beginPath(); g.arc(ex, 6, 14, 0, 7); g.fillStyle = "#120c0c"; g.fill(); }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 50, -52); g.rotate(sd * .35); g.beginPath(); g.roundRect(-26, -6, 52, 12, 6); g.fillStyle = INK2; g.fill(); g.restore(); }
  ink(g, () => { g.beginPath(); g.ellipse(0, 70, 24, 18 + 8 * pump, 0, 0, 7); }, "#5a1520", 4);
  sweatDrop(g, 140, -100, 1, pump); g.restore(); }
function gotaGrasa(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(30, -6, 34, 34, 0, 36); g.bezierCurveTo(-34, 34, -30, -6, 0, -40); g.closePath(); }, "#ffd35a", 3); g.beginPath(); g.ellipse(-8, 6, 6, 10, 0, 0, 7); g.fillStyle = "rgba(255,255,255,.7)"; g.fill(); g.restore(); }
function bacteriaToon(g, x, y, s, t, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.2 * Math.sin(t * 6 + k));
  ink(g, () => { g.beginPath(); g.roundRect(-110, -60, 220, 120, 60); }, ["#a46ad8", "#7fc46a", "#5ac0c8"][k % 3], 5); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; line(g, [[Math.cos(a) * 110, Math.sin(a) * 60], [Math.cos(a) * 140, Math.sin(a) * 80 + 6 * Math.sin(t * 10 + i)]], 4, INK2); }
  for (const ex of [-34, 34]) { ink(g, () => { g.beginPath(); g.arc(ex, -12, 20, 0, 7); }, "#fff", 3); g.beginPath(); g.arc(ex, -8, 9, 0, 7); g.fillStyle = "#120c0c"; g.fill(); }
  ink(g, () => { g.beginPath(); g.moveTo(-40, 50); g.lineTo(40, 50); g.lineTo(0, 110); g.closePath(); }, "#ffffff", 3); // servilleta
  const chew = Math.abs(Math.sin(t * 12 + k)); ink(g, () => { g.beginPath(); g.ellipse(0, 24, 22, 6 + 10 * chew, 0, 0, 7); }, "#5a1520", 3);
  g.save(); g.translate(110, 0); g.rotate(-.8 + .3 * Math.sin(t * 8 + k)); line(g, [[0, 0], [0, -110]], 8, "#cfd6e0"); for (const dx of [-12, 0, 12]) line(g, [[dx, -110], [dx, -140]], 5, "#cfd6e0"); g.restore();
  g.restore(); }
function calendario(g, x, y, s, t, mark = 1, sticker = 0) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.roundRect(-300, -320, 600, 640, 24); }, "#fbf6ea", 6); ink(g, () => { g.beginPath(); g.roundRect(-300, -320, 600, 110, [24, 24, 0, 0]); }, "#d9506a", 6);
  for (const sd of [-1, 1]) ink(g, () => { g.beginPath(); g.roundRect(sd * 160 - 14, -350, 28, 70, 12); }, "#8a8f9a", 4);
  g.font = "34px PopX"; g.textAlign = "center"; g.textBaseline = "middle"; for (let d = 1; d <= 28; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), cx = -255 + c * 85, cy = -150 + r * 105; g.fillStyle = d === 26 ? "#d9506a" : "#4a3a3a"; g.fillText(String(d), cx, cy); }
  if (mark > 0) { const cx = -255 + 4 * 85, cy = -150 + 3 * 105; g.save(); g.globalAlpha = mark; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.lineWidth = 8; g.strokeStyle = "#d9506a"; g.stroke(); g.restore(); g.save(); g.translate(cx + 2 * 85 * 0 + 85, cy); g.scale(mark, mark); g.beginPath(); g.moveTo(0, -36); g.bezierCurveTo(26, -4, 30, 30, 0, 32); g.bezierCurveTo(-30, 30, -26, -4, 0, -36); g.fillStyle = "#d8283a"; g.fill(); g.restore(); }
  if (sticker > 0) { const cx = -255 + 3 * 85, cy = -150 + 3 * 105; g.save(); g.translate(cx, cy - 10); granoToon(g, 0, 0, .22 * sticker, t, { mood: "grin" }); g.restore(); }
  g.restore(); }
function discoBola(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line(g, [[0, -400], [0, -110]], 5, "#cfd6e0"); halo(g, 0, 0, 260, "rgba(255,255,255,.25)");
  g.beginPath(); g.arc(0, 0, 110, 0, 7); g.save(); g.clip(); for (let r = -6; r < 6; r++) for (let c = -6; c < 6; c++) { const l = .5 + .5 * Math.sin(t * 5 + r * 1.7 + c * 2.3); g.fillStyle = `rgb(${Math.round(150 + 100 * l)},${Math.round(160 + 90 * l)},${Math.round(190 + 60 * l)})`; g.fillRect(c * 20 + 1, r * 20 + 1, 18, 18); } g.restore();
  g.beginPath(); g.arc(0, 0, 110, 0, 7); g.lineWidth = 5; g.strokeStyle = INK2; g.stroke(); g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; for (let k = 0; k < 7; k++) { const a = t * 1.2 + k * .9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 1400, y + 1200 + Math.sin(a) * 300); g.lineTo(x + Math.cos(a + .05) * 1400, y + 1200 + Math.sin(a + .05) * 300); g.closePath(); g.fillStyle = ["rgba(255,90,170,.12)", "rgba(90,200,255,.12)", "rgba(255,220,90,.12)"][k % 3]; g.fill(); } g.restore(); }
function confeti(g, t, a, seed = 3) { if (a <= 0) return; const Rr = rng(seed); g.save(); g.globalAlpha = a;
  for (let i = 0; i < 70; i++) { const x = Rr() * 1080, sp = 200 + Rr() * 300, y = 300 + ((Rr() * 1400 + t * sp) % 1500); g.save(); g.translate(x + 30 * Math.sin(t * 2 + i), y); g.rotate(t * 5 + i); g.fillStyle = ["#ff5d8a", "#ffe14a", "#5dd6ff", "#7CFFB0", "#b98aff"][i % 5]; g.fillRect(-8, -4, 16, 8); g.restore(); } g.restore(); }
function espejo(g, x, y, w, h) { ink(g, () => { g.beginPath(); g.roundRect(x - w / 2 - 30, y - h / 2 - 30, w + 60, h + 60, 60); }, "#c8924e", 7); g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 40); g.clip(); const mg = g.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2); mg.addColorStop(0, "#cfe6f2"); mg.addColorStop(1, "#7aa2b8"); g.fillStyle = mg; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore(); }
function espejoBrillo(g, x, y, w, h) { g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 40); g.clip(); g.globalAlpha = .25; for (const dx of [-.3, -.15]) { g.beginPath(); g.moveTo(x + w * dx, y - h / 2); g.lineTo(x + w * dx + 80, y - h / 2); g.lineTo(x + w * dx - 200, y + h / 2); g.lineTo(x + w * dx - 280, y + h / 2); g.closePath(); g.fillStyle = "#fff"; g.fill(); } g.restore(); }
function boleto(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const B = () => { g.beginPath(); g.moveTo(-160, -70); g.lineTo(160, -70); g.arc(160, 0, 24, -Math.PI / 2, Math.PI / 2, true); g.lineTo(160, 70); g.lineTo(-160, 70); g.arc(-160, 0, 24, Math.PI / 2, -Math.PI / 2, true); g.closePath(); };
  ink(g, B, "#ffd35a", 5); g.setLineDash([10, 10]); line(g, [[80, -66], [80, 66]], 4, "rgba(42,26,24,.6)"); g.setLineDash([]);
  ink(g, () => { g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 18 : 42, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(-40 + Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); }, "#ff5d8a", 4); g.restore(); }
// corte de piel: folículo con glándula sebácea
function pielCorte(g, S, u, { swell = 0, sebum = 0, bact = 0, t = 0, close = 0 } = {}) {
  const top = 760 - swell * 50, ep = 120 + swell * 60, X = 540; // epidermis más gruesa cuando se hincha
  { const sk = g.createLinearGradient(0, top, 0, 1700); sk.addColorStop(0, "#f2c8b0"); sk.addColorStop(.25, "#e8a890"); sk.addColorStop(1, "#b8685e"); g.fillStyle = sk; g.beginPath(); g.moveTo(0, top); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, top + 6 * Math.sin(x / 50)); g.lineTo(1080, 1720); g.lineTo(0, 1720); g.closePath(); g.fill(); }
  const R = rng(5); for (let i = 0; i < 380; i++) { const x = R() * 1080, y = top + ep + R() * (1720 - top - ep); g.beginPath(); g.ellipse(x, y, 3 + R() * 3, 1.5, R() * 3, 0, 7); g.fillStyle = "rgba(120,40,40,.25)"; g.fill(); }
  for (let i = 0; i < 160; i++) { const x = R() * 1080, y = top + 14 + R() * (ep - 20); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = "rgba(120,60,60,.35)"; g.fill(); }
  g.beginPath(); for (let x = 0; x <= 1080; x += 10) g.lineTo(x, top + ep + 16 * Math.sin(x / 40)); g.lineWidth = 3; g.strokeStyle = "rgba(150,60,60,.6)"; g.stroke();
  g.beginPath(); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, top + 6 * Math.sin(x / 50)); g.lineWidth = 8; g.strokeStyle = "rgba(255,230,210,.7)"; g.stroke();
  // folículo
  const open = lerp(44, 8, close), wB = 70, yB = 1480, F = (side, k) => X + side * lerp(open, wB, Math.pow(k, .7));
  g.beginPath(); for (let k = 0; k <= 1; k += .05) g.lineTo(F(-1, k), lerp(top, yB, k)); for (let k = 1; k >= 0; k -= .05) g.lineTo(F(1, k), lerp(top, yB, k)); g.closePath(); g.fillStyle = "#8a3a3a"; g.fill(); stroke(g, 3, "rgba(60,20,20,.8)");
  // sebo dentro del folículo
  if (sebum > 0) { g.save(); g.beginPath(); for (let k = 0; k <= 1; k += .05) g.lineTo(F(-1, k) + 6, lerp(top, yB, k)); for (let k = 1; k >= 0; k -= .05) g.lineTo(F(1, k) - 6, lerp(top, yB, k)); g.closePath(); g.clip(); const lvl = lerp(yB, top + 20, sebum); const sg = g.createLinearGradient(0, lvl, 0, yB); sg.addColorStop(0, "#ffe27a"); sg.addColorStop(1, "#e8b440"); g.fillStyle = sg; g.fillRect(X - 120, lvl, 240, yB - lvl); g.restore(); }
  // pelo
  line(g, [[X, yB - 40], [X + 4, top - 10], [X + 30, top - 260]], 8, "#3b2420");
  // glándulas sebáceas a los lados
  for (const sd of [-1, 1]) { const gx = X + sd * 150, gy = 1260; g.save(); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 20; for (const [dx, dy, r] of [[0, 0, 70], [sd * 50, 50, 56], [sd * 20, -50, 52]]) { const gg = g.createRadialGradient(gx + dx - 15, gy + dy - 15, 5, gx + dx, gy + dy, r); gg.addColorStop(0, "#fff0b0"); gg.addColorStop(1, "#d8a840"); g.beginPath(); g.arc(gx + dx, gy + dy, r, 0, 7); g.fillStyle = gg; g.fill(); } g.restore();
    for (const [dx, dy, r] of [[0, 0, 70], [sd * 50, 50, 56], [sd * 20, -50, 52]]) { g.beginPath(); g.arc(gx + dx, gy + dy, r, 0, 7); stroke(g, 2, "rgba(120,80,20,.7)"); for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(gx + dx + Math.cos(k) * r * .5, gy + dy + Math.sin(k * 1.3) * r * .5, 6, 0, 7); g.fillStyle = "rgba(160,110,40,.35)"; g.fill(); } }
    line(g, [[gx - sd * 30, gy - 30], [X + sd * 30, 1220]], 18, "#e8b440"); }
  if (sebum > 0) impulses(g, [[X - 120, 1230], [X - 30, 1220], [X, 1100], [X, top + 30]], t, 4, .5, Math.min(1, sebum * 2), "rgba(255,220,90,.95)");
  if (bact > 0) for (let i = 0; i < 10; i++) { const k = .15 + (i * .07) % .6, y = lerp(top, yB, k), x = X + Math.sin(i * 2.3 + t * 2) * 22; g.save(); g.globalAlpha = bact; g.translate(x, y); g.rotate(i + t); g.beginPath(); g.roundRect(-14, -6, 28, 12, 6); g.fillStyle = "#b07ad8"; g.fill(); stroke(g, 1.5, "rgba(60,20,80,.8)"); g.restore(); }
  return { top, ep, X, yB }; }

// ================================================================ escenas
const ELLA = (ctx, x, y, s, o = {}) => ella(ctx, x, y, s, { hair: "#3b2420", shirt: "#e86a9a", shirtS: "#c84e7e", ...o });
const CHIN = (x, y, s) => [x + 40 * s, y + 200 * s];
const HOOK = (ctx, t, u, S) => { // 4 planos: espejo → grano gigante → calendario → fiesta
  const cuts = [1.8, 3.5, 4.6], shot = cuts.filter((c) => u >= c).length, v = u - [0, ...cuts][shot];
  if (shot === 0) { bgToon(ctx, "#3a5a6a", "#0a1418", 540, 1100); espejo(ctx, 540, 1120, 760, 1000);
    ctx.save(); ctx.beginPath(); ctx.roundRect(160, 620, 760, 1000, 40); ctx.clip(); ELLA(ctx, 540, 1040, .95, { t: u, look: [0, .3], wide: v > .9, brows: [20, 20], tilt: [.2, .2], mouth: v > .9 ? "O" : "flat" }); const [cx, cy] = CHIN(540, 1040, .95); granoEn(ctx, cx, cy, .95, eBack(clamp((v - .6) / .3))); espejoBrillo(ctx, 540, 1120, 760, 1000); ctx.restore(); }
  else if (shot === 1) { bgToon(ctx, "#7a2432", "#1a0810", 540, 1100); const z = lerp(.8, 1.05, eOut(clamp(v / .5))); granoToon(ctx, 540, 1250, z * 1.5, u, { mood: "grin", look: [0, .3] });
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; ctx.save(); ctx.globalAlpha = .6; line(ctx, [[540 + Math.cos(a) * 420, 1200 + Math.sin(a) * 420], [540 + Math.cos(a) * 520, 1200 + Math.sin(a) * 520]], 12, "#ffe14a"); ctx.restore(); } }
  else if (shot === 2) { bgToon(ctx, "#5e2150", "#140812", 540, 1100); calendario(ctx, 540, 1150, 1.15, u, eBack(clamp(v / .35)), eBack(clamp((v - .4) / .3))); }
  else { bgToon(ctx, "#3a1a5a", "#0a0614", 540, 1000); discoBola(ctx, 540, 560, .9, u); confeti(ctx, u, .8, 4); const [sx] = shake(u, 3);
    ELLA(ctx, 540 + sx, 1080, .95, { t: u, look: [0, 0], wide: true, brows: [30, 30], tilt: [.35, .35], mouth: "O" }); const [cx, cy] = CHIN(540 + sx, 1080, .95); granoEn(ctx, cx, cy, .95, 1);
    brazo(ctx, 540 + sx + 250 * .95, 1080 + 440 * .95, cx + 70, cy + 30, "#e86a9a"); }
  flash(ctx, u, cuts); };
const NOCHOCO = (ctx, t, u, S) => { const cut = 2.55; // el chocolate es inocente → la fiesta de las hormonas
  if (u < cut) { bgToon(ctx, "#5a3a22", "#140a06", 540, 1100); bokeh(ctx, t, 14, 5); const sh = Math.sin(u * 10) * .15 * ss(.4, .8, u);
    halo(ctx, 540, 1150, 360, "rgba(255,240,180,.35)"); ink(ctx, () => { ctx.beginPath(); ctx.ellipse(540, 760, 150, 34, 0, 0, 7); }, null, 10); ctx.beginPath(); ctx.ellipse(540, 760, 150, 34, 0, 0, 7); ctx.lineWidth = 12; ctx.strokeStyle = "#ffe27a"; ctx.stroke();
    chocoToon(ctx, 540, 1150, 2.0, sh); ctx.save(); ctx.translate(540, 1150); ctx.rotate(sh); ctx.scale(2, 2); for (const ex of [-36, 36]) { ink(ctx, () => { ctx.beginPath(); ctx.ellipse(ex, -60, 22, 26, 0, 0, 7); }, "#fff", 3); ctx.beginPath(); ctx.arc(ex + 6 * Math.sin(u * 10), -56, 10, 0, 7); ctx.fillStyle = "#120c0c"; ctx.fill(); } ctx.beginPath(); ctx.arc(0, -10, 14, 0, Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = INK2; ctx.stroke(); ctx.restore(); }
  else { const v = u - cut; bgToon(ctx, "#3a1a5a", "#0a0614", 540, 1000); discoBola(ctx, 540, 560, .8, u); confeti(ctx, u, .7, 6);
    hormonaToon(ctx, 320, 1250, .9, u, "e", { mood: "grin", hat: 1, dance: 1 }); hormonaToon(ctx, 760, 1250, .9, u + .3, "p", { mood: "grin", hat: 1, dance: 1 });
    ink(ctx, () => { ctx.beginPath(); ctx.rect(-60, 1560, 1200, 400); }, "#2a1a3a", 6); for (let i = 0; i < 8; i++) { ctx.save(); ctx.globalAlpha = .5 + .5 * Math.sin(u * 6 + i); ctx.fillStyle = ["#ff5d8a", "#5dd6ff", "#ffe14a"][i % 3]; ctx.fillRect(i * 140, 1580, 130, 60); ctx.restore(); }
    const pk = eOut(clamp((v - .6) / .5)); ctx.save(); ctx.beginPath(); ctx.rect(900, 300, 400, 1700); ctx.clip(); ELLA(ctx, lerp(1300, 1060, pk), 1000, .7, { t: u, look: [-.9, .2], brows: [24, 24], tilt: [-.2, -.2], mouth: "flat" }); ctx.restore(); }
  flash(ctx, u, [cut]); };
const CICLO = (ctx, t, u, S) => { bgDark(ctx, 1050); const X0 = 150, X1 = 950, Y0 = 1330, Y1 = 700, dx = (d) => X0 + (d - 1) / 27 * (X1 - X0), ty = (v) => lerp(Y0 - 10, Y1, v);
  const E = (d) => .15 + .7 * Math.exp(-(((d - 13) / 2.4) ** 2)) + .3 * Math.exp(-(((d - 21) / 3.5) ** 2)), P = (d) => .08 + .82 * Math.exp(-(((d - 21.5) / 3.6) ** 2));
  ctx.save(); ctx.globalAlpha = ss(0, .4, u); line(ctx, [[X0, Y1 - 20], [X0, Y0], [X1 + 20, Y0]], 3, "rgba(237,230,218,.7)"); ctx.fillStyle = "rgba(255,200,90,.10)"; ctx.fillRect(dx(21), Y1 - 20, dx(28) - dx(21), Y0 - Y1 + 20);
  ctx.font = "34px PopX"; ctx.fillStyle = "#EDE6DA"; ctx.textAlign = "center"; for (const d of [1, 14, 21, 28]) { ctx.fillText(String(d), dx(d), Y0 + 50); line(ctx, [[dx(d), Y0], [dx(d), Y0 + 12]], 3, "rgba(237,230,218,.7)"); }
  ctx.font = "28px PopX"; ctx.fillText("día del ciclo", (X0 + X1) / 2, Y0 + 100); ctx.save(); ctx.translate(X0 - 40, (Y0 + Y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("nivel hormonal", 0, 0); ctx.restore(); ctx.restore();
  const shown = clamp((u - .2) / 2.6); for (const [f, col] of [[E, "#ffb0dc"], [P, "#9fc3ff"]]) { const Pts = []; for (let d = 1; d <= 1 + 27 * shown; d += .2) Pts.push([dx(d), ty(f(d))]); if (Pts.length > 1) { line(ctx, Pts, 5, col); const [hx, hy] = Pts[Pts.length - 1]; ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, hx, hy, 12, "rgba(255,255,255,.7)", 1); ctx.restore(); } }
  callout(ctx, dx(13), ty(E(13)), 110, 600, "estrógeno", ss(1.0, 1.4, u), "#ffb0dc");
  callout(ctx, dx(21.5), ty(P(21.5)), 960, 600, "progesterona", ss(2.2, 2.6, u), AZUL);
  callout(ctx, dx(24.5), Y0 - 30, 960, 1500, "una semana antes de la regla", ss(1.0, 1.4, u), AMB);
  readout(ctx, 90, 1520, "FASE LÚTEA TARDÍA", "más grasa en la piel", "", ss(4.0, 4.5, u), AMB); };
const ORDEN = (ctx, t, u, S) => { bgToon(ctx, "#2a3a66", "#0b0e1e", 540, 1100); bokeh(ctx, t, 14, 9); const yell = ss(1.7, 1.9, u), pump = ss(2.4, 2.7, u) * (1 + ss(3.6, 3.9, u));
  hormonaToon(ctx, 280, 900, .8, u, "p", { mood: yell ? "yell" : "flat", mega: yell, look: [.8, .4] });
  glandulaToon(ctx, 700, 1420, .9 + .1 * pump, u, Math.min(1, pump));
  for (let i = 0; i < 12 * Math.min(1, pump); i++) { const ph = (u * 1.2 + i / 12) % 1, a = -Math.PI / 2 + (i % 5 - 2) * .35; gotaGrasa(ctx, 700 + Math.cos(a) * ph * 500, 1300 + Math.sin(a) * ph * 600 + ph * ph * 700, .8 + (pump > 1.2 ? .6 : 0)); } };
const PORO = (ctx, t, u, S) => { bgDark(ctx, 1050); const swell = ss(1.0, 2.4, u), close = ss(2.4, 3.6, u), sebum = lerp(.2, .9, ss(.3, 5, u));
  const { top, ep, X } = pielCorte(ctx, S, u, { swell, sebum, close, t: u });
  callout(ctx, X - 150, 1260, 110, 1600, "glándula sebácea", ss(.3, .7, u), "#ffd35a");
  callout(ctx, X, 1100, 960, 1600, "sebo (grasa)", ss(.7, 1.1, u), "#ffe27a");
  callout(ctx, 200, top + ep / 2, 110, 560, "piel hinchada", ss(1.4, 1.8, u), "#f2b3a6");
  callout(ctx, X, top, 960, 560, close > .5 ? "poro cerrado" : "poro", ss(.2, .6, u), "#EDE6DA");
  if (close > .6) { ctx.save(); ctx.globalAlpha = close; for (const sd of [-1, 1]) arrowHead(ctx, X + sd * 120, top + 20, sd > 0 ? Math.PI : 0, 26, "#ff7a6a"); ctx.restore(); } };
const BUFE = (ctx, t, u, S) => { bgToon(ctx, "#4a2a1a", "#120804", 540, 1100); bokeh(ctx, t, 14, 13); // las bacterias encuentran bufé libre
  ink(ctx, () => { ctx.beginPath(); ctx.roundRect(60, 1380, 960, 80, 20); }, "#fbf6ea", 6); ink(ctx, () => { ctx.beginPath(); ctx.rect(120, 1460, 40, 300); ctx.rect(920, 1460, 40, 300); }, "#8a5a3a", 5);
  for (let i = 0; i < 4; i++) { ink(ctx, () => { ctx.beginPath(); ctx.ellipse(220 + i * 215, 1370, 90, 26, 0, 0, 7); }, "#e8ecf2", 4); for (let k = 0; k < 3; k++) gotaGrasa(ctx, 190 + i * 215 + k * 30, 1330 - (k % 2) * 30, .7); }
  for (let i = 0; i < 4; i++) { const p = eBack(clamp((u - .3 - i * .3) / .4)); if (p <= 0) continue; bacteriaToon(ctx, 220 + i * 215, lerp(1900, 1180, p) - (i % 2) * 90, .65, u, i); } };
const PUM = (ctx, t, u, S) => { bgToon(ctx, "#7a2432", "#1a0810", 540, 1100); const pop = eBack(clamp((u - .3) / .25)), [sx, sy] = shake(u, 10 * (1 - ss(.3, .9, u)) * (u > .3));
  ELLA(ctx, 540 + sx, 1000 + sy, 1.25, { t: u, look: [0, .9], wide: true, brows: [34, 34], tilt: [.4, .4], mouth: pop ? "O" : "flat" }); const [cx, cy] = CHIN(540 + sx, 1000 + sy, 1.25); granoEn(ctx, cx, cy, 2.2, pop);
  if (u > .3 && u < 1.2) { ctx.save(); ctx.globalAlpha = 1 - ss(.6, 1.2, u); ctx.translate(cx, cy); ink(ctx, () => { ctx.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? 70 : 170, a = k * Math.PI / 8; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }, "#ffe14a", 6); ctx.restore(); } };
const DATO = (ctx, t, u, S) => { bgDark(ctx, 1050); const bs = .16, on = ss(.3, 1.3, u), ring = ss(5.1, 5.6, u);
  for (let i = 0; i < 10; i++) { const c = i % 5, r = Math.floor(i / 5), x = 160 + c * 190, y = 560 + r * 290, lit = i < 6 && on > i / 6; const a = ss(i * .05, .3 + i * .05, u) * (1 - .6 * ring);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x - 260 * bs, y); ctx.scale(bs, bs); ctx.drawImage(lit ? S.bodyLit : S.body, 0, 0); ctx.restore(); if (lit) { ctx.save(); ctx.globalAlpha = a; granoEn(ctx, x + 6, y + 60 * bs * 6.3, .5, 1); ctx.restore(); } }
  readout(ctx, 90, 1210, "BROTE ANTES DE LA REGLA", "6 de cada 10", "mujeres con acné", ss(1.0, 1.5, u) * (1 - ring), AMB);
  if (ring > 0) { const cx = 540, cy = 1300, R = 260; ctx.save(); ctx.globalAlpha = ring; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.lineWidth = 40; ctx.strokeStyle = "rgba(237,230,218,.15)"; ctx.stroke();
    const a0 = -Math.PI / 2 + 20 / 28 * Math.PI * 2, a1 = -Math.PI / 2 + 2 * Math.PI; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a0 + (a1 - a0) * ss(5.3, 6.3, u)); ctx.strokeStyle = "#ff7a6a"; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, a0); ctx.lineWidth = 40; ctx.strokeStyle = "rgba(159,195,255,.35)"; ctx.stroke();
    const ga = -Math.PI / 2 + ((u * .8) % 1) * Math.PI * 2; ctx.globalCompositeOperation = "lighter"; glowDot(ctx, cx + Math.cos(ga) * R, cy + Math.sin(ga) * R, 16, "rgba(255,255,255,.8)", 1); ctx.restore();
    ctx.save(); ctx.globalAlpha = ring; ctx.font = "34px PopX"; ctx.fillStyle = "#EDE6DA"; ctx.textAlign = "center"; ctx.fillText("ciclo de 28 días", cx, cy + 12); ctx.restore();
    callout(ctx, cx + Math.cos(a0 + .4) * R, cy + Math.sin(a0 + .4) * R, 110, 1680, "días antes de la regla", ring, "#ff7a6a"); } };
const ADIOS = (ctx, t, u, S) => { bgToon(ctx, "#1f4a6a", "#061018", 540, 1100); bokeh(ctx, t, 16, 19); // la regla llega y el grano se va sin pedir perdón
  const calm = ss(2.6, 3.4, u), walk = clamp((u - 4.2) / 2.4); calendario(ctx, 250, 820, .45, u, 1, 0);
  hormonaToon(ctx, 820, 760, .5, u, "p", { mood: "flat", hat: 2 * (calm > .5), look: [-.4, 0] });
  ELLA(ctx, 420, 1080, .85, { t: u, look: [walk > 0 ? .9 : .2, .3], brows: [8, 8], tilt: [-.05, -.05], mouth: calm ? "smile" : "flat" });
  const [cx, cy] = CHIN(420, 1080, .85); if (walk <= 0) granoEn(ctx, cx, cy, .85 * (1 - .4 * calm), 1);
  if (walk > 0) granoToon(ctx, lerp(cx + 120, 1180, walk), 1560, .42, u, { mood: "smug", legs: 1, look: [.9, -.3] }); };
const FINAL = (ctx, t, u, S) => { bgToon(ctx, "#5e2150", "#140812", 540, 1100); bokeh(ctx, t, 16, 21); confeti(ctx, u, .35 * ss(1.6, 2.4, u), 7);
  const part = ss(1.6, 2.0, u), stamp = eBack(clamp((u - 4.6) / .3)), ask = u > 5.9;
  chocoToon(ctx, 160, 1500, .8, .1 * Math.sin(u * 3)); ctx.save(); ctx.translate(160, 1500); ctx.scale(.8, .8); halo(ctx, 0, -200, 160, "rgba(255,240,180,.4)"); ctx.beginPath(); ctx.ellipse(0, -260, 90, 20, 0, 0, 7); ctx.lineWidth = 10; ctx.strokeStyle = "#ffe27a"; ctx.stroke(); ctx.restore();
  if (part > 0) hormonaToon(ctx, 880, 820, .55 * part, u, "p", { mood: "grin", hat: 1, dance: 1 });
  ELLA(ctx, 540, 1080, .9, { t: u, look: ask ? [0, 0] : [.6, -.3], brows: ask ? [4, 30] : [10, 10], tilt: ask ? [0, -.1] : [0, 0], mouth: ask ? "smile" : "flat", wink: u > 9.6 && u < 10.4 });
  const [cx, cy] = CHIN(540, 1080, .9); granoEn(ctx, cx, cy, .9, 1);
  if (stamp > 0) boleto(ctx, 540 - 150, 1080 + 60, .45 * stamp, -.3);
  if (ask) { const p = eOut(clamp((u - 6.1) / .6)); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, 1920); ctx.clip(); granoToon(ctx, lerp(1250, 960, p), 1500, .45, u, { mood: "grin", wave: 1, look: [-.8, -.4] }); ctx.restore(); } };
