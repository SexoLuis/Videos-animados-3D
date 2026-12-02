// Genera los iconos PNG de la PWA a partir del símbolo vectorial.
// Uso: node scripts/generate-icons.mjs
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const bars = (s) => `
  <rect x="${15 * s}" y="${16 * s}" width="${34 * s}" height="${7.5 * s}" rx="${3.75 * s}" fill="#E8F0DC"/>
  <rect x="${15 * s}" y="${28.25 * s}" width="${21 * s}" height="${7.5 * s}" rx="${3.75 * s}" fill="#B7F34A"/>
  <circle cx="${45.25 * s}" cy="${32 * s}" r="${3.75 * s}" fill="#B7F34A"/>
  <rect x="${15 * s}" y="${40.5 * s}" width="${34 * s}" height="${7.5 * s}" rx="${3.75 * s}" fill="#E8F0DC"/>`;

// Icono "any": esquinas redondeadas propias.
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#171A1D"/>${bars(1)}</svg>`;
// Icono a sangre completa (iOS y "maskable" recortan ellos mismos). El símbolo
// se reduce al 80% para quedar dentro de la zona segura.
const fullBleed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#171A1D"/><g transform="translate(6.4 6.4) scale(0.8)">${bars(1)}</g></svg>`;

await mkdir("public/icons", { recursive: true });
const jobs = [
  ["icon-192.png", rounded, 192],
  ["icon-512.png", rounded, 512],
  ["maskable-512.png", fullBleed, 512],
  ["apple-touch-icon.png", fullBleed, 180],
  ["favicon-32.png", rounded, 32],
];
for (const [name, svg, size] of jobs) {
  const png = await sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();
  await writeFile(`public/icons/${name}`, png);
  console.log("✓", name);
}
