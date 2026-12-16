import type { Metadata, Viewport } from "next";
import "@quisoft/ui/tokens.css";
import { mono, texto } from "@/lib/fuentes";
import { scriptRevelar } from "@/lib/revelar";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITIO_URL ?? "http://localhost:3000"),
  title: { default: "Quisoft One", template: "%s | Quisoft One" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

/** Raíz mínima: no lee la API, para que el build no dependa de ella. */
export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-DO" className={`${texto.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptRevelar }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
