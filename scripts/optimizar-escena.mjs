// Optimiza una pieza de arte a AVIF y WebP en varios anchos.
// Uso: node scripts/optimizar-escena.mjs <origen> <destino-base> <ancho1,ancho2,...>
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [origen, base, lista] = process.argv.slice(2);
if (!origen || !base || !lista) {
  console.error("Uso: node scripts/optimizar-escena.mjs <origen> <destino-base> <anchos>");
  process.exit(1);
}
mkdirSync(dirname(base), { recursive: true });
const meta = await sharp(origen).metadata();
for (const w of lista.split(",").map(Number)) {
  const ancho = Math.min(w, meta.width);
  const tubo = sharp(origen).resize({ width: ancho });
  await tubo.clone().avif({ quality: 55, effort: 6 }).toFile(`${base}-${w}.avif`);
  await tubo.clone().webp({ quality: 78 }).toFile(`${base}-${w}.webp`);
  console.log(`${base}-${w}`, ancho);
}
