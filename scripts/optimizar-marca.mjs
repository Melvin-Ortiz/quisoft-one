// Genera las versiones web (AVIF, WebP, PNG pequeño) de los archivos aprobados del logo.
// No toca ni redibuja el logo: solo cambia tamaño y formato.
// Uso: node scripts/optimizar-marca.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const origen = "identidad/aprobada";
const destino = "apps/sitio/public/marca";
await mkdir(destino, { recursive: true });

const piezas = [
  // [archivo, nombre de salida, anchos]
  ["ISOTIPO/ISOTIPO_v2_TEMA_OSCURO.png", "isotipo-3d-oscuro", [480, 800]],
  ["ISOTIPO/ISOTIPO_v2_TEMA_CLARO.png", "isotipo-3d-claro", [480, 800]],
  ["ISOTIPO/ISOTIPO_PLANO_TEMA_OSCURO.png", "isotipo-plano-oscuro", [64, 128]],
  ["ISOTIPO/ISOTIPO_PLANO_TEMA_CLARO_v2.png", "isotipo-plano-claro", [64, 128]],
];

for (const [archivo, nombre, anchos] of piezas) {
  for (const ancho of anchos) {
    const base = sharp(`${origen}/${archivo}`).resize({ width: ancho });
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${destino}/${nombre}-${ancho}.avif`);
    await base.clone().webp({ quality: 80 }).toFile(`${destino}/${nombre}-${ancho}.webp`);
    if (ancho <= 128) await base.clone().png({ compressionLevel: 9 }).toFile(`${destino}/${nombre}-${ancho}.png`);
  }
}
console.log("Listo:", destino);
