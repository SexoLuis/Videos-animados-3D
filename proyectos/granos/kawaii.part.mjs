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
