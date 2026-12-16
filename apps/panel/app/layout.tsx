import type { Metadata } from "next";
import localFont from "next/font/local";
import "@quisoft/ui/tokens.css";
import "./panel.css";

const texto = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--fuente-texto",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s | Panel Quisoft One" },
  robots: { index: false, follow: false },
};

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-DO" className={texto.variable}>
      <body>
        <div className="panel">
          <aside className="lateral">
            <p className="marca">Quisoft One</p>
            <nav aria-label="Panel">
              <ul>
                <li><a href="/">Resumen</a></li>
                <li><a href="/paginas">Páginas</a></li>
              </ul>
            </nav>
          </aside>
          <main className="principal">{children}</main>
        </div>
      </body>
    </html>
  );
}
