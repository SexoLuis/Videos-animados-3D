// Renderiza el recorrido 3D de casa3d.html a MP4 (1080x1920, 30 fps).
// Uso: node render.cjs <ruta_three.min.js r128> [salida.mp4] [--stills t1,t2,...]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const threePath = process.argv[2];
const out = process.argv[3] || path.join(__dirname, 'casa93_recorrido.mp4');
const stillsArg = process.argv.indexOf('--stills');
const FPS = 30, DUR = 62;
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.route('https://cdnjs.cloudflare.com/**', r => r.fulfill({ body: fs.readFileSync(threePath), contentType: 'application/javascript' }));
  await page.goto('file://' + path.join(__dirname, 'casa3d.html') + '?render');
  await page.waitForFunction(() => window.__ready);
  await page.evaluate(() => document.fonts.ready);
  if (stillsArg > 0) {
    const ts = process.argv[stillsArg + 1].split(',').map(Number);
    for (const t of ts) { const s = Date.now(); await page.evaluate(t => window.__seek(t), t); await page.screenshot({ path: path.join(process.argv[stillsArg + 2] || '.', `still_${t}.jpg`), type: 'jpeg', quality: 85 }); console.log('still', t, Date.now() - s, 'ms'); }
    await browser.close(); return;
  }
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = FPS * DUR, t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => window.__seek(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await browser.close(); console.log('listo', out);
})();
