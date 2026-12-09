// ================================================================ bacterias en el bufé (animación detallada)
function corazonB(g, x, y, r, col = "#ff3b5c") { g.save(); g.translate(x, y); g.scale(r / 20, r / 20); g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-26, 0, -18, -20, 0, -8); g.bezierCurveTo(18, -20, 26, 0, 0, 18); g.fillStyle = col; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(-8, -6, 4, 2.5, -.6, 0, 7); g.fillStyle = "rgba(255,255,255,.8)"; g.fill(); g.restore(); }
function cubierto(g, x, y, ang, kind, drop = 0) { g.save(); g.translate(x, y); g.rotate(ang); // apunta en +x
  if (kind === "fork") { line(g, [[0, 0], [58, 0]], 9, "#7d8592"); line(g, [[2, -2], [58, -2]], 3, "#f2f5fa"); line(g, [[56, -12], [60, 12]], 7, "#9aa2ae"); for (const d of [-10, 0, 10]) line(g, [[58, d], [86, d]], 4.5, "#cfd6e0");
    if (drop > 0) { g.save(); g.translate(84, 0); g.rotate(-ang); gotaGrasa(g, 0, -4, .55 * drop); g.restore(); } }
  else { line(g, [[0, 0], [40, 0]], 11, "#6b4a32"); g.beginPath(); g.moveTo(40, -7); g.lineTo(96, -5); g.quadraticCurveTo(104, 2, 96, 7); g.lineTo(40, 7); g.closePath(); const kg = g.createLinearGradient(0, -7, 0, 7); kg.addColorStop(0, "#f4f7fb"); kg.addColorStop(1, "#8a929e"); g.fillStyle = kg; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
function brazoB(g, sx, sy, hx, hy, col, side) { const mx = (sx + hx) / 2 + side * 26, my = (sy + hy) / 2 + 18; thick(g, [[sx, sy], [mx, my], [hx, hy]], 13, col); ink(g, () => { g.beginPath(); g.arc(hx, hy, 14, 0, 7); }, col, 3); }
// o: {sq, look:[x,y], bib, rub, eat (fase 0-1 o -1), heart, drool, stretch, blink, brow, chew}
function bacteriaChef(g, x, y, s, t, k, o = {}) {
  const col = [["#c49af0", "#7a40b8"], ["#a6dc8e", "#4f9a3a"], ["#8ee0e6", "#2f9aa6"], ["#ffb38a", "#c8602a"]][k % 4], sq = o.sq || 0, st = o.stretch || 0, W2 = 110 * (1 + st);
  g.save(); g.translate(x, y); g.scale(s * (1 + sq * .25), s * (1 - sq * .25)); g.translate(0, sq * 30); g.rotate(.06 * Math.sin(t * 5 + k));
  const B = () => { g.beginPath(); g.roundRect(-W2, -60, W2 * 2, 120, 60); };
  // flagelo y pili
  g.beginPath(); for (let i = 0; i <= 40; i++) { const px = -W2 - i * 6, py = 10 + Math.sin(i * .4 - t * 16 + k) * 14 * (i / 40); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.lineWidth = 3; g.strokeStyle = "rgba(42,26,24,.8)"; g.stroke();
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * (W2 - 2), Math.sin(a) * 58); g.lineTo(Math.cos(a) * (W2 + 18), Math.sin(a) * 74 + 3 * Math.sin(t * 10 + i)); g.lineWidth = 1.2; g.strokeStyle = "rgba(42,26,24,.5)"; g.stroke(); }
  { const gr = g.createRadialGradient(-40, -30, 6, 0, 0, 130 * (1 + st)); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); B(); g.fillStyle = gr; g.fill(); }
  g.save(); B(); g.clip(); { const R = rng(31 + k); for (let i = 0; i < 80; i++) { g.beginPath(); g.arc((-95 + R() * 190) * (1 + st), -48 + R() * 96, 1.5 + R() * 2.5, 0, 7); g.fillStyle = `rgba(40,10,50,${.1 + R() * .15})`; g.fill(); } } g.restore();
  brillo(g, B, 110, { spec: .6, sh: .4 }); B(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  if (st > 0) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-14 * st * 3, sd * 60); g.quadraticCurveTo(0, sd * (60 - 40 * st * 2), 14 * st * 3, sd * 60); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); } // se estrangula para dividirse
  // babero
  if (o.bib > 0) { g.save(); g.translate(0, 34 - 40 * (1 - o.bib)); g.globalAlpha = Math.min(1, o.bib * 2); const P = () => { g.beginPath(); g.moveTo(-56, 6); g.lineTo(56, 6); g.lineTo(44, 96); g.quadraticCurveTo(0, 108, -44, 96); g.closePath(); }; P(); g.fillStyle = "#fbf8f2"; g.fill(); g.save(); P(); g.clip(); for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(210,50,60,.35)"; g.fillRect(-60 + i * 22, 0, 11, 120); g.fillRect(-60, 14 + i * 22, 130, 11); } pat(g, texTela(), 1); shadeR(g, -10, 40, 80, .35, .2); g.restore(); P(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    for (const sd of [-1, 1]) ink(g, () => { g.beginPath(); g.ellipse(sd * 60, 4, 12, 8, sd * .5, 0, 7); }, "#fbf8f2", 3); g.restore(); }
  // ojos
  const lk = o.look || [0, 0], bl = o.blink ? 1 : 0;
  for (const ex of [-36, 36]) { ink(g, () => { g.beginPath(); g.ellipse(ex, -16, 23, 26, 0, 0, 7); }, "#fff", 3);
    if (bl) { g.save(); g.beginPath(); g.ellipse(ex, -16, 23, 26, 0, 0, 7); g.clip(); g.fillStyle = col[1]; g.fillRect(ex - 30, -46, 60, 56); g.restore(); line(g, [[ex - 20, -8], [ex + 20, -8]], 3, INK); }
    else if (o.heart > 0) corazonB(g, ex, -14, 20 * (o.heart + .12 * Math.sin(t * 18)));
    else { const ix = ex + lk[0] * 9, iy = -12 + lk[1] * 10; g.beginPath(); g.arc(ix, iy, 11, 0, 7); g.fillStyle = "#3a1a10"; g.fill(); g.beginPath(); g.arc(ix, iy, 6, 0, 7); g.fillStyle = "#050303"; g.fill(); g.beginPath(); g.arc(ix - 4, iy - 5, 3.5, 0, 7); g.fillStyle = "#fff"; g.fill(); } }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 36, -50 - (o.brow || 0) * 8); g.rotate(sd * (o.brow > 0 ? -.25 : .2)); g.beginPath(); g.roundRect(-18, -4, 36, 8, 4); g.fillStyle = INK2; g.fill(); g.restore(); }
  // boca
  const eat = o.eat ?? -1, open = eat >= 0 ? ss(.4, .5, eat) * (1 - ss(.58, .64, eat)) : (o.open || 0), chew = eat >= 0 ? ss(.62, .66, eat) * Math.abs(Math.sin(t * 14 + k)) : (o.chew || 0);
  if (open > .05) { ink(g, () => { g.beginPath(); g.ellipse(4, 26, 26, 6 + 22 * open, 0, 0, 7); }, "#4a1020", 3); g.beginPath(); g.ellipse(4, 26 + 14 * open, 14, 6 * open, 0, 0, 7); g.fillStyle = "#e86a7a"; g.fill(); }
  else { g.beginPath(); g.moveTo(-18, 24); g.quadraticCurveTo(4, 30 + 8 * chew, 26, 22); g.lineWidth = 4; g.strokeStyle = INK; g.lineCap = "round"; g.stroke(); if (o.grin) { ink(g, () => { g.beginPath(); g.moveTo(-26, 18); g.quadraticCurveTo(4, 56, 34, 18); g.closePath(); }, "#4a1020", 3); g.beginPath(); g.ellipse(4, 36, 12, 6, 0, 0, 7); g.fillStyle = "#e86a7a"; g.fill(); } }
  if (eat >= .6) for (const sd of [-1, 1]) { const cr = 12 + 8 * chew * (1 - ss(.9, 1, eat)); g.beginPath(); g.arc(4 + sd * 34, 26, cr, 0, 7); g.fillStyle = col[0]; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(42,26,24,.6)"; g.stroke(); } // cachetes llenos
  if (o.drool > 0) { const dl = 10 + 40 * o.drool; g.beginPath(); g.moveTo(18, 30); g.quadraticCurveTo(22, 30 + dl * .6, 20, 30 + dl); g.lineWidth = 4; g.strokeStyle = "rgba(190,230,255,.85)"; g.stroke(); g.beginPath(); g.arc(20, 32 + dl, 6, 0, 7); g.fillStyle = "rgba(190,230,255,.9)"; g.fill(); }
  // brazos y cubiertos
  let HR = [120, 60], aR = -1.3, HL = [-122, 60], aL = -1.85, drop = 0;
  if (o.rub > 0) { const w = Math.sin(t * 22) * 10; HR = [22 + w, 74]; HL = [-22 + w, 74]; aR = -1.2; aL = -1.95; }
  if (eat >= 0) { const P0 = [120, 60], P1 = [25, 91], P2 = [95, 24]; const e = eIO;
    if (eat < .3) { const q = e(eat / .3); HR = mix(P0, P1, q); aR = lerp(-1.3, 1.75, q); }
    else if (eat < .55) { const q = e((eat - .3) / .25); HR = mix(P1, P2, q); aR = lerp(1.75, Math.PI, q); drop = 1; }
    else { const q = e(clamp((eat - .55) / .3)); HR = mix(P2, P0, q); aR = lerp(Math.PI, -1.3 + Math.PI * 2 * 0, q); drop = eat < .6 ? 1 : 0; }
    HL = [-122, 66 + 10 * Math.sin(eat * 6.28)]; }
  cubierto(g, HL[0], HL[1], aL, "knife"); brazoB(g, -W2 + 14, 18, HL[0], HL[1], col[1], -1);
  cubierto(g, HR[0], HR[1], aR, "fork", drop); brazoB(g, W2 - 14, 18, HR[0], HR[1], col[1], 1);
  g.restore(); }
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
