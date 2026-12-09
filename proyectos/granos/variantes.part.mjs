// ================================================================ 3 versiones (VAR=1 cine cálido, 2 pop vibrante, 3 neón nocturno)
const VAR = +(process.env.VAR || 1);
const VL = { 1: { hair: "#3b2420", shirt: "#e86a9a", shirtS: "#c84e7e", rim: "rgba(255,200,160,.6)", acc: "" },
             2: { hair: "#4a2418", shirt: "#ffc83a", shirtS: "#e0a020", rim: "rgba(255,240,200,.65)", acc: "diadema" },
             3: { hair: "#1e1416", shirt: "#2fb5a8", shirtS: "#1f8a80", rim: "rgba(120,230,255,.75)", acc: "aretes" } }[VAR];
let TNOW = 0;
function bgToon(g, c0, c1, cx = 540, cy = 1000) { const t = TNOW;
  if (VAR === 3) { c0 = "#1a1d3a"; c1 = "#05060f"; }
  bgToon0(g, c0, c1, cx, cy);
  if (VAR === 1) { const lg = g.createRadialGradient(120, 380, 20, 120, 380, 1100); lg.addColorStop(0, "rgba(255,200,130,.22)"); lg.addColorStop(1, "rgba(255,200,130,0)"); g.fillStyle = lg; g.fillRect(-600, -600, 2280, 3120); }
  if (VAR === 2) { g.save(); g.globalCompositeOperation = "soft-light"; g.translate(cx, cy - 150); g.rotate(t * .12); for (let k = 0; k < 18; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2200, k * Math.PI / 9, k * Math.PI / 9 + Math.PI / 18); g.closePath(); g.fillStyle = "rgba(255,255,255,.28)"; g.fill(); } g.restore();
    g.save(); g.globalAlpha = .07; g.fillStyle = "#fff"; for (let y = 440; y < 1920; y += 26) for (let x = (y / 26 % 2) * 13; x < 1080; x += 26) { const r = 2.6 * (1 - Math.abs(y - cy) / 1500); if (r > .3) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } g.restore(); }
  if (VAR === 3) { g.save(); g.globalCompositeOperation = "screen"; const hz = 1480;
    for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(540 + k * 40, hz); g.lineTo(540 + k * 260, 2000); g.lineWidth = 2; g.strokeStyle = "rgba(80,220,255,.22)"; g.stroke(); }
    for (let j = 0; j < 9; j++) { const y = hz + Math.pow(((j + (t * .6) % 1) / 9), 1.8) * 520; g.beginPath(); g.moveTo(-600, y); g.lineTo(1700, y); g.lineWidth = 2; g.strokeStyle = `rgba(255,70,200,${.08 + .22 * (j / 9)})`; g.stroke(); }
    halo(g, 900, 520, 700, "rgba(255,60,200,.16)"); halo(g, 120, 1200, 700, "rgba(60,200,255,.14)"); g.restore(); } }
function postVar(c, S) { // gradación de color y resplandor de cada versión
  const b = S.bloom.getContext("2d"); b.save(); b.clearRect(0, 0, 270, 480); b.filter = "blur(5px) brightness(.85) contrast(2.2)"; b.drawImage(c.canvas, 0, 0, 270, 480); b.restore();
  if (VAR === 1) { c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .22; c.drawImage(S.bloom, 0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = "soft-light"; c.fillStyle = "rgba(255,165,80,.28)"; c.fillRect(0, 0, W, H); c.restore(); }
  if (VAR === 2) { const p = S.post.getContext("2d"); p.save(); p.filter = "saturate(1.35) contrast(1.07)"; p.drawImage(c.canvas, 0, 0); p.restore(); c.drawImage(S.post, 0, 0); c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = .12; c.drawImage(S.bloom, 0, 0, W, H); c.restore(); }
  if (VAR === 3) { const p = S.post.getContext("2d"); p.save(); p.filter = "saturate(1.2) contrast(1.12)"; p.drawImage(c.canvas, 0, 0); p.restore(); c.drawImage(S.post, 0, 0);
    c.save(); c.globalCompositeOperation = "soft-light"; const tg = c.createLinearGradient(0, H, 0, 0); tg.addColorStop(0, "rgba(0,150,180,.45)"); tg.addColorStop(1, "rgba(255,120,60,.25)"); c.fillStyle = tg; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = "screen"; c.globalAlpha = .32; c.drawImage(S.bloom, 0, 0, W, H); c.restore(); } }
function accesorio(g, o) { // dibujado en coordenadas locales de "ella"
  if (VL.acc === "diadema") { g.save(); g.beginPath(); g.ellipse(0, -30, 250, 262, 0, -2.75, -.39); g.lineWidth = 30; g.strokeStyle = "#2a1a18"; g.lineCap = "round"; g.stroke(); g.lineWidth = 22; g.strokeStyle = "#ff4f7a"; g.stroke(); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.45)"; g.beginPath(); g.ellipse(-4, -36, 246, 258, 0, -2.6, -1.2); g.stroke();
    for (let k = 0; k < 7; k++) { const a = -2.6 + k * .3; g.beginPath(); g.arc(Math.cos(a) * 250, -30 + Math.sin(a) * 262, 5, 0, 7); g.fillStyle = "#fff4c0"; g.fill(); } g.restore(); }
  if (VL.acc === "aretes") for (const sd of [-1, 1]) { const x = sd * 214, y = 82 + 4 * Math.sin((o.t || 0) * 4 + sd); g.save(); g.beginPath(); g.arc(x, y + 22, 22, 0, 7); g.lineWidth = 9; g.strokeStyle = "#2a1a18"; g.stroke(); g.lineWidth = 5; const gg = g.createLinearGradient(x - 22, y, x + 22, y + 44); gg.addColorStop(0, "#fff3b0"); gg.addColorStop(1, "#c8901e"); g.strokeStyle = gg; g.stroke(); g.restore(); } }
// transiciones por versión
const TRANS_V = { 1: [null, "whip", "zoom", "whip", "zoom", "leak", "whip", "zoom", "leak", "whip"],
                  2: [null, "iris", "wipe", "whip", "iris", "wipe", "iris", "wipe", "whip", "iris"],
                  3: [null, "glitch", "streak", "glitch", "zoom", "streak", "glitch", "streak", "zoom", "glitch"] }[VAR];
function transExtra(ctx, TT, p, S, u) { // transiciones nuevas (v2 y v3); devuelve false si no la maneja
  if (TT === "iris") { ctx.drawImage(S.off, 0, 0); const r = eIO(p) * 1300; ctx.save(); ctx.beginPath(); ctx.arc(540, 1100, Math.max(1, r), 0, 7); ctx.clip(); ctx.drawImage(S.off2, 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(540, 1100, Math.max(1, r), 0, 7); ctx.lineWidth = 26; ctx.strokeStyle = "#ffc83a"; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = "#ff4f7a"; ctx.stroke(); ctx.restore(); return true; }
  if (TT === "wipe") { const x = lerp(-700, 1800, eIO(p)); ctx.drawImage(S.off, 0, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(-800, 0); ctx.lineTo(x, 0); ctx.lineTo(x - 600, H); ctx.lineTo(-800, H); ctx.closePath(); ctx.clip(); ctx.drawImage(S.off2, 0, 0); ctx.restore();
    for (const [dx, col] of [[0, "#ffc83a"], [40, "#ff4f7a"], [80, "#5dd6ff"]]) { ctx.beginPath(); ctx.moveTo(x + dx, 0); ctx.lineTo(x + dx + 30, 0); ctx.lineTo(x + dx - 570, H); ctx.lineTo(x + dx - 600, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } return true; }
  if (TT === "glitch") { const R = rng(Math.floor(u * 60) + 1), src = p < .5 ? S.off : S.off2, k = Math.sin(p * Math.PI); ctx.drawImage(src, 0, 0);
    for (let i = 0; i < 14; i++) { const y = R() * H, h = 20 + R() * 120, dx = (R() - .5) * 260 * k; ctx.drawImage(R() < .5 ? S.off : S.off2, 0, y, W, h, dx, y, W, h); }
    ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = .45 * k; ctx.filter = "sepia(1) saturate(6) hue-rotate(150deg)"; ctx.drawImage(src, 14 * k, 0); ctx.filter = "sepia(1) saturate(6) hue-rotate(270deg)"; ctx.drawImage(src, -14 * k, 0); ctx.restore(); return true; }
  if (TT === "streak") { ctx.drawImage(S.off, 0, 0); ctx.save(); ctx.globalAlpha = eIO(p); ctx.drawImage(S.off2, 0, 0); ctx.restore(); const k = Math.sin(p * Math.PI);
    ctx.save(); ctx.globalCompositeOperation = "screen"; const y = 1100; const lg = ctx.createLinearGradient(0, y - 300 * k, 0, y + 300 * k); lg.addColorStop(0, "rgba(80,220,255,0)"); lg.addColorStop(.5, `rgba(200,250,255,${.95 * k})`); lg.addColorStop(1, "rgba(255,70,200,0)"); ctx.fillStyle = lg; ctx.fillRect(0, y - 300, W, 600);
    ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, y - 3, W, 6); ctx.restore(); return true; }
  return false; }
