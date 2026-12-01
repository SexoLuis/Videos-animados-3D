// Converts dist-artifact/index.html (single-file demo build) into a page body for
// sharing as a claude.ai Artifact: the host adds <html>/<head>/<body> itself.
// Usage: npx vite build --mode artifact && node scripts/make-artifact.mjs <out.html>
import { readFileSync, writeFileSync } from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/make-artifact.mjs <out.html>');
const html = readFileSync(new URL('../dist-artifact/index.html', import.meta.url), 'utf8');
const grab = (re) => [...html.matchAll(re)].map((m) => m[0]);
const styles = grab(/<style[^>]*>[\s\S]*?<\/style>/g);
const scripts = grab(/<script\b[^>]*>[\s\S]*?<\/script>/g);
if (!styles.length || !scripts.length) throw new Error('unexpected build output');

const page = [
  '<title>FAREPLAY</title>',
  '<meta name="theme-color" content="#101827">',
  ...styles,
  // Fit the host frame (it pads :root by the phone's safe areas).
  '<style>html,body{height:100%;background:#101827;color-scheme:light}.app{height:100%}</style>',
  '<div id="root"></div>',
  ...scripts,
].join('\n');
writeFileSync(out, page);
console.log(`wrote ${out} (${(page.length / 1024).toFixed(0)} KB)`);
