// Mide el peso de una página contra el presupuesto del doc 08 §4.3:
// JavaScript inicial ≤ 150 KB comprimido y peso total ≤ 1 MB.
// Uso: node scripts/peso-js.mjs http://localhost:3000/
import { gzipSync } from "node:zlib";

const url = process.argv[2] ?? "http://localhost:3000/";
const LIMITE_JS = 150 * 1024;
const LIMITE_TOTAL = 1024 * 1024;

const html = await (await fetch(url)).text();
const base = new URL(url);
const recursos = new Set();
// Los scripts noModule solo los bajan navegadores viejos; no cuentan para el presupuesto.
for (const m of html.matchAll(/<script([^>]*)src="([^"]+)"([^>]*)>/g))
  if (!/nomodule/i.test(m[1] + m[3])) recursos.add(["js", m[2]]);
for (const m of html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"|<link[^>]+href="([^"]+)"[^>]+rel="stylesheet"/g))
  recursos.add(["css", m[1] ?? m[2]]);
for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+href="([^"]+\.woff2)"/g)) recursos.add(["fuente", m[1]]);

const comprimido = (b) => gzipSync(b, { level: 9 }).length;
let js = 0;
let total = comprimido(Buffer.from(html));
const filas = [["html", url, total]];
for (const [tipo, ruta] of recursos) {
  const r = await fetch(new URL(ruta, base));
  if (!r.ok) throw new Error(`${ruta} respondió ${r.status}`);
  const cuerpo = Buffer.from(await r.arrayBuffer());
  const peso = tipo === "fuente" ? cuerpo.length : comprimido(cuerpo);
  filas.push([tipo, ruta, peso]);
  total += peso;
  if (tipo === "js") js += peso;
}

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
for (const [t, r, p] of filas) console.log(`${t.padEnd(7)} ${kb(p).padStart(9)}  ${r}`);
console.log(`\nJavaScript inicial (gzip): ${kb(js)} de ${kb(LIMITE_JS)} ${js <= LIMITE_JS ? "✓" : "✗"}`);
console.log(`Peso total (gzip, sin imágenes diferidas): ${kb(total)} de ${kb(LIMITE_TOTAL)} ${total <= LIMITE_TOTAL ? "✓" : "✗"}`);
process.exit(js <= LIMITE_JS && total <= LIMITE_TOTAL ? 0 : 1);
