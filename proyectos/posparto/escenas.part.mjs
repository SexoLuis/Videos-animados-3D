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
  ink(g, () => { g.beginPath(); for (const [px, py, r] of [[-130, 10, 70], [-50, -40, 90], [60, -30, 84], [140, 10, 64], [0, 30, 80]]) { g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } }, "#5a6478", 5); g.restore(); }
function corazon(g, x, y, s, crack = 0, t = 0, col = "#ff5d7a") { g.save(); g.translate(x, y); g.scale(s, s);
  const half = (sd) => { g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(sd * 60, -150, sd * 200, -90, sd * 170, 20); g.bezierCurveTo(sd * 140, 110, sd * 40, 170, 0, 220); g.lineTo(sd * 20 * 0, 160); g.lineTo(sd * 30, 90); g.lineTo(-sd * 20, 30); g.lineTo(sd * 20, -20); g.closePath(); };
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
function taza2(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.arc(70, 10, 38, -1.2, 1.2); }, null, 14); ink(g, () => { g.beginPath(); g.moveTo(-70, -60); g.lineTo(70, -60); g.lineTo(60, 70); g.quadraticCurveTo(0, 90, -60, 70); g.closePath(); }, "#ffd88a", 5);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-26 + i * 26, -80); g.bezierCurveTo(-6 + i * 26, -110 - 6 * Math.sin(t * 4 + i), -46 + i * 26, -132, -26 + i * 26, -160); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.45)"; g.stroke(); } g.restore(); }
function cama(g) { ink(g, () => { g.beginPath(); g.rect(-60, 1450, 1200, 520); }, "#3e4a7a", 7); ink(g, () => { g.beginPath(); g.roundRect(-20, 1380, 1120, 120, 50); }, "#e8e6f2", 6); }
function cocina(g) { ink(g, () => { g.beginPath(); g.rect(-60, 1460, 1200, 60); }, "#d8cfc2", 6); ink(g, () => { g.beginPath(); g.rect(-60, 1520, 1200, 460); }, "#9a6a46", 7);
  for (let i = 0; i < 4; i++) ink(g, () => { g.beginPath(); g.roundRect(20 + i * 270, 1570, 240, 300, 10); }, "#a87650", 4);
  for (let x = 0; x < 1080; x += 90) for (let y = 480; y < 1460; y += 90) { g.beginPath(); g.rect(x, y, 90, 90); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.06)"; g.stroke(); } }

// ================================================================ escenas
const ELLA = (ctx, x, y, s, o = {}) => ella(ctx, x, y, s, { hair: "#3b2420", shirt: "#7cb7a8", shirtS: "#5e988a", ...o });
const HOOK = (ctx, t, u, S) => { // 6 planos: bebé maravilloso → "eso dicen" → 3 a.m. → la cuchara → cae → llanto
  const cuts = [2.0, 3.4, 5.6, 6.86, 8.5], shot = cuts.filter((c) => u >= c).length, v = u - [0, ...cuts][shot];
  if (shot === 0) { bgToon(ctx, "#7a3a5a", "#1a0812", 540, 1100); bokeh(ctx, t, 18, 3); halo(ctx, 540, 1150, 520, "rgba(255,200,220,.35)");
    ELLA(ctx, 540, 1000, .9, { t: u, look: [-.2, .5], brows: [14, 14], tilt: [.12, .12], mouth: "smile" }); bebe(ctx, 560, 1520, 1.0, u);
    brazo(ctx, 540 - 250 * .9, 1000 + 440 * .9, 360, 1560, "#7cb7a8"); brazo(ctx, 540 + 250 * .9, 1000 + 440 * .9, 720, 1590, "#7cb7a8");
    for (let i = 0; i < 5; i++) { const ph = (u * .5 + i / 5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); corazon(ctx, 200 + i * 170, 1000 - ph * 400, .25, 0, u); ctx.restore(); } }
  else if (shot === 1) { bgToon(ctx, "#5e2150", "#140812", 540, 1100); const z = lerp(1.25, 1.4, v / 1.4); // "…eso dicen" mirada de lado
    ELLA(ctx, 540, 1180, z, { t: u, look: [.9, -.1], lid: .35, brows: [0, 26], tilt: [-.15, .2], mouth: "flat" });
    for (let i = 0; i < 4; i++) { const p = clamp((v - .4 - i * .12) / .3); if (p <= 0 || p >= 1) continue; puff(ctx, 300 + i * 160, 620 + (i % 2) * 60, .35 * p, 1 - p, "#ff9ab0"); } }
  else if (shot === 2) { bgToon(ctx, "#1e2a52", "#060812", 540, 1000); reloj(ctx, 850, 640, .5, 3 * Math.PI * 2 / 12 * 12 + v * .3); cama(ctx); // 3 a.m. desvelada
    const [sx, sy] = shake(u, 2); ELLA(ctx, 470 + sx, 1060 + sy, .82, { t: u, look: [0, .2], lid: .5, brows: [10, 10], tilt: [.25, .25], mouth: "flat" }); ojeras(ctx, 470 + sx, 1060 + sy, .82, 1);
    bebe(ctx, 480, 1470, .95, u, { cry: 1 }); for (let i = 0; i < 3; i++) { const ph = (u * 1.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.strokeStyle = "#ffe14a"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(330, 1440, 60 + ph * 120, -2.4, -1.6); ctx.stroke(); ctx.restore(); } }
  else if (shot === 3) { bgToon(ctx, "#6a5a3a", "#14100a", 540, 1100); cocina(ctx); // la cuchara resbala
    ELLA(ctx, 360, 980, .8, { t: u, look: [.9, .7], lid: .4, brows: [8, 8], mouth: "flat" }); ojeras(ctx, 360, 980, .8, .8);
    const p = ss(.2, 1.2, v); cuchara(ctx, lerp(760, 860, p), lerp(1420, 1560, p * p), .75, lerp(-1.4, -.4, p), "#cfd6e0", 1); }
  else if (shot === 4) { bgToon(ctx, "#2a2a32", "#08080a", 540, 1100); ink(ctx, () => { ctx.beginPath(); ctx.rect(-60, 1450, 1200, 520); }, "#8a7a6a", 7); // impacto en cámara lenta
    const p = clamp(v / .7), hit = v > .7; cuchara(ctx, 540, hit ? 1420 - 40 * Math.abs(Math.sin((v - .7) * 18)) * Math.exp(-(v - .7) * 4) : lerp(600, 1420, p * p), 1.3, hit ? 1.45 : lerp(-.3, 1.45, p), "#cfd6e0", 1);
    if (hit) { ctx.save(); ctx.globalAlpha = clamp(1 - (v - .7) * 1.5); for (let k = 0; k < 8; k++) { const an = -Math.PI + k / 7 * Math.PI, r = 160 + (v - .7) * 260; line(ctx, [[540 + Math.cos(an) * r * .6, 1460 + Math.sin(an) * r * .6], [540 + Math.cos(an) * r, 1460 + Math.sin(an) * r]], 10, "#ffe14a"); } ctx.restore(); } }
  else { bgToon(ctx, "#3a4a7a", "#0a0e1e", 540, 1100); bokeh(ctx, t, 14, 9); const [sx, sy] = shake(u * 2, 4);
    ELLA(ctx, 540 + sx, 1060 + sy, 1.15, { t: u, look: [0, -.2], brows: [26, 26], tilt: [.42, .42], mouth: "open" }); lagrimas(ctx, 540 + sx, 1060 + sy, 1.15, u, 1, 1);
    cuchara(ctx, 820, 1700, .6, 1.4, "#e8c060", 1); }
  flash(ctx, u, cuts); };
const SERIO = (ctx, t, u, S) => { bgToon(ctx, "#2a3448", "#05070c", 540, 1100); const g = ss(.3, 1.8, u);
  ELLA(ctx, 540, 1080, 1.0, { t: u, look: [0, .5], lid: .3, brows: [14, 14], tilt: [.3, .3], mouth: "flat" }); ojeras(ctx, 540, 1080, 1.0, .6);
  nubeLluvia(ctx, 540, 640, .9, u, g); ctx.save(); ctx.globalAlpha = .35 * g; ctx.fillStyle = "#0a1428"; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
const HORMONAS = (ctx, t, u, S) => { bgDark(ctx, 1050); const X0 = 150, X1 = 950, Y0 = 1350, Y1 = 700, xb = lerp(X0, X1, .66);
  const est = (k) => k < .66 ? .1 + .85 * Math.pow(k / .66, 1.6) : .95 * Math.exp(-(k - .66) * 22) + .06, pro = (k) => k < .66 ? .12 + .76 * Math.pow(k / .66, 1.3) : .88 * Math.exp(-(k - .66) * 30) + .05;
  ctx.save(); ctx.globalAlpha = ss(0, .4, u); line(ctx, [[X0, Y1 - 20], [X0, Y0], [X1 + 20, Y0]], 3, "rgba(237,230,218,.7)"); ctx.fillStyle = "rgba(255,160,200,.08)"; ctx.fillRect(X0, Y1, xb - X0, Y0 - Y1);
  line(ctx, [[xb, Y1 - 20], [xb, Y0]], 3, "rgba(255,255,255,.45)", [10, 10]); ctx.font = "28px PopX"; ctx.fillStyle = "#EDE6DA"; ctx.textAlign = "center"; ctx.fillText("tiempo", (X0 + X1) / 2, Y0 + 60);
  ctx.save(); ctx.translate(X0 - 40, (Y0 + Y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("nivel en sangre", 0, 0); ctx.restore(); ctx.restore();
  const shown = clamp((u - .2) / 3.2); for (const [f, col] of [[est, "#ffb0dc"], [pro, "#9fc3ff"]]) { const P = []; for (let k = 0; k <= shown; k += .005) P.push([lerp(X0, X1, k), lerp(Y0 - 10, Y1, f(k))]); if (P.length > 1) { line(ctx, P, 10, col.replace(")", ",.25)").replace("#", "#")); line(ctx, P, 5, col); const [hx, hy] = P[P.length - 1]; ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, hx, hy, 12, "rgba(255,255,255,.7)", 1); ctx.restore(); } }
  callout(ctx, lerp(X0, X1, .5), lerp(Y0 - 10, Y1, est(.5)), 110, 600, "estrógeno", ss(1.2, 1.6, u), "#ffb0dc");
  callout(ctx, lerp(X0, X1, .42), lerp(Y0 - 10, Y1, pro(.42)), 110, 1460, "progesterona", ss(1.5, 1.9, u), AZUL);
  callout(ctx, xb, Y1 - 20, 960, 600, "parto", ss(.6, 1.0, u), "#EDE6DA");
  callout(ctx, lerp(X0, X1, .72), lerp(Y0 - 10, Y1, est(.72)), 960, 1460, "caída brusca", ss(3.3, 3.7, u), "#ff7a6a");
  readout(ctx, 90, 1560, "EMBARAZO → POSPARTO", "en pocos días", "", ss(3.5, 4.0, u), AMB); };
const FACTORES = (ctx, t, u, S) => { bgDark(ctx, 1050); const cx = 540, cy = 1060, bs = .62, dim = ss(5.6, 6.6, u);
  brainAt(ctx, S, cx, cy, bs, { grey: dim * .6, dark: dim * .45 });
  const F = [["hormonas", 0, "#ffb0dc", [200, 650]], ["sueño", .9, "#9fc3ff", [880, 650]], ["estrés", 2.7, "#ffd35a", [200, 1480]], ["recuperación física", 3.5, "#ff9a9a", [880, 1480]]];
  for (const [lab, w, col, [x, y]] of F) { const a = ss(w, w + .4, u); if (a <= 0) continue; const P = spline([[x, y], [lerp(x, cx, .5), lerp(y, cy, .3)], [cx + (x - cx) * .25, cy + (y - cy) * .2]], 10); line(ctx, P, 4, col.replace("#", "#") , [12, 10]); impulses(ctx, P, u, 3, .6, a, col);
    ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = "lighter"; glowDot(ctx, x, y, 22, col, .8); ctx.restore();
    ctx.save(); ctx.globalAlpha = a; ctx.font = "36px PopX"; ctx.fillStyle = col; ctx.textAlign = x < cx ? "left" : "right"; ctx.fillText(lab, x < cx ? 90 : 990, y + (y < cy ? -50 : 70)); ctx.restore(); }
  readout(ctx, 90, 1620, "DEPRESIÓN POSPARTO", "1 de cada 7", "mujeres", ss(6.2, 6.7, u), "#c9a0ff"); };
const NOSIEMPRE = (ctx, t, u, S) => { bgToon(ctx, "#3d2c40", "#110b14", 540, 1100); bokeh(ctx, t, 14, 11);
  ELLA(ctx, 540, 1080, 1.05, { t: u, look: [0, 0], brows: [6, 6], tilt: [.05, .05], mouth: "flat" }); ojeras(ctx, 540, 1080, 1.05, .5);
  const p = eBack(clamp((u - 1.5) / .4)); if (p > 0) { ctx.save(); ctx.translate(880, 720); ctx.scale(p, p); sweatDrop(ctx, 0, 0, 2.6, 1); line(ctx, [[-80, -80], [80, 80]], 18, "#ff4a4a"); line(ctx, [[80, -80], [-80, 80]], 18, "#ff4a4a"); ctx.restore(); } };
const SINTOMAS = (ctx, t, u, S) => { bgToon(ctx, "#2e3550", "#080a14", 540, 1100); bokeh(ctx, t, 14, 13);
  const W0 = [1.3, 2.75, 3.95, 4.65, 6.0], k = W0.filter((w) => u >= w).length - 1, [sx, sy] = shake(u, k === 1 ? 4 : 0);
  const faces = [{ look: [0, 0], brows: [6, 6], mouth: "flat" }, { look: [.4 * Math.sin(u * 9), 0], wide: true, brows: [22, 22], tilt: [.3, .3], mouth: "clench" }, { look: [0, 0], brows: [0, 0], tilt: [-.35, -.35], mouth: "clench", vein: 1 }, { look: [0, .8], brows: [18, 18], tilt: [.35, .35], mouth: "wavy" }, { look: [0, .3], lid: .55, brows: [0, 0], mouth: "flat" }, { look: [.6, .5], lid: .3, brows: [4, 4], mouth: "flat" }];
  ELLA(ctx, 540 + sx, 1140 + sy, .86, { t: u, ...faces[k + 1] }); ojeras(ctx, 540 + sx, 1140 + sy, .86, .5 + .5 * ss(4.6, 5.0, u));
  const ic = [["ansiedad", 200, 640], ["irrita", 880, 640], ["culpa", 160, 1060], ["bateria", 920, 1060], ["interes", 540, 600]];
  ic.forEach(([kd, x, y], i) => icono(ctx, kd, x, y, .9, eBack(clamp((u - W0[i]) / .4)), u)); };
const AMOR = (ctx, t, u, S) => { bgToon(ctx, "#5e2150", "#140812", 540, 1100); bokeh(ctx, t, 16, 15); const cr = ss(5.4, 6.2, u);
  halo(ctx, 540, 1300, 500, "rgba(255,190,210,.3)"); corazon(ctx, 540, 640, .9, cr, u);
  ELLA(ctx, 540, 1000, .88, { t: u, look: [-.2, .6], brows: [10, 10], tilt: [.28, .28], mouth: "smile" }); lagrimas(ctx, 540, 1000, .88, u, ss(3.8, 4.3, u), 0);
  bebe(ctx, 560, 1510, 1.0, u); brazo(ctx, 540 - 250 * .88, 1000 + 440 * .88, 360, 1560, "#7cb7a8"); brazo(ctx, 540 + 250 * .88, 1000 + 440 * .88, 720, 1590, "#7cb7a8"); };
const BERRINCHE = (ctx, t, u, S) => { bgToon(ctx, "#5a2a2a", "#140808", 540, 1100); bokeh(ctx, t, 14, 17); // no es berrinche ni exageración
  const k1 = ss(1.3, 1.6, u), k2 = ss(2.7, 3.0, u);
  ctx.save(); ctx.globalAlpha = 1 - .5 * k1; const [sx] = shake(u * 2, 10 * (1 - k1)); ELLA(ctx, 320 + sx, 1080, .55, { t: u, look: [0, 0], brows: [0, 0], tilt: [-.4, -.4], mouth: "open", vein: 1 }); ctx.restore();
  ctx.save(); ctx.globalAlpha = (1 - .5 * k2) * ss(1.6, 1.9, u); ELLA(ctx, 760, 1080, .55, { t: u, look: [0, -.4], wide: true, brows: [30, 30], tilt: [.3, .3], mouth: "O" }); ctx.restore();
  for (const [x, a] of [[320, k1], [760, k2]]) if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 1200); ctx.scale(a, a); line(ctx, [[-180, -180], [180, 180]], 30, "#ff3b3b"); line(ctx, [[180, -180], [-180, 180]], 30, "#ff3b3b"); ctx.restore(); } };
const MEDICA = (ctx, t, u, S) => { bgDark(ctx, 1050); const cx = 540, cy = 1000, glow = .5 + .5 * Math.sin(u * 3);
  brainAt(ctx, S, cx, cy, .7, { grey: .2 * (1 - ss(1.4, 2.4, u)) }); ctx.save(); ctx.globalCompositeOperation = "lighter"; glowDot(ctx, cx, cy - 40, 120, "rgba(170,140,255,.35)", ss(1.4, 2.4, u) * glow); ctx.restore();
  callout(ctx, cx - 180, cy - 120, 110, 600, "condición médica", ss(.2, .6, u), "#c9a0ff");
  callout(ctx, cx + 200, cy - 60, 960, 1500, "necesita atención", ss(1.8, 2.2, u), AMB);
  readout(ctx, 90, 1500, "TIENE TRATAMIENTO", "pide ayuda", "", ss(2.0, 2.4, u), "#7CFFB0"); };
const FINAL = (ctx, t, u, S) => { bgToon(ctx, "#7a4a3a", "#1a0c08", 540, 1100); bokeh(ctx, t, 18, 21); const hug = ss(3.4, 4.6, u), relief = ss(5.0, 5.6, u), wink = u > 8.4 && u < 9.2;
  halo(ctx, 540, 1100, 600, `rgba(255,210,150,${.25 + .25 * hug})`);
  ELLA(ctx, 540, 1000, .88, { t: u, look: [-.2, .6 - .6 * relief], brows: [10, 10], tilt: [.28 * (1 - relief), .28 * (1 - relief)], lid: .2 * (1 - relief), mouth: relief ? "smile" : "flat", wink });
  bebe(ctx, 560, 1510, 1.0, u); brazo(ctx, 540 - 250 * .88, 1000 + 440 * .88, 360, 1560, "#7cb7a8"); brazo(ctx, 540 + 250 * .88, 1000 + 440 * .88, 720, 1590, "#7cb7a8");
  if (hug > 0) { ctx.save(); ctx.translate(0, (1 - eOut(hug)) * -900); cobijaT(ctx, 540, 1430, 860, 120, "#e8b83a", "rgba(255,255,255,.2)", 0); ctx.restore(); }
  manosAbrazo(ctx, hug, u); const tp = eBack(clamp((u - 5.8) / .5)); if (tp > 0) { ctx.save(); ctx.translate(900, 1720 + (1 - tp) * 400); taza2(ctx, 0, 0, .8, u); ctx.restore(); }
  for (let i = 0; i < 5; i++) { if (relief <= 0) break; const ph = (u * .4 + i / 5) % 1; ctx.save(); ctx.globalAlpha = relief * Math.sin(ph * Math.PI); corazon(ctx, 180 + i * 180, 900 - ph * 350, .22, 0, u, "#ffb0c8"); ctx.restore(); } };
