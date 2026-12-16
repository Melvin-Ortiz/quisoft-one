import localFont from "next/font/local";

// Fuentes de la marca servidas desde nuestro propio dominio (sin pedirlas a Google en cada visita
// ni al construir). Archivos de @fontsource, subconjunto latino (incluye á, é, ñ, ¿, ¡).
export const texto = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--fuente-texto",
  display: "swap",
});

export const mono = localFont({
  src: [
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});
