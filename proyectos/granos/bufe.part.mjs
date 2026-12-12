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
