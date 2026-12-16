import type { ReactNode } from "react";
import estilos from "./Contenedor.module.css";

export function Contenedor({ children, como: Etiqueta = "div" }: { children: ReactNode; como?: "div" | "section" | "header" | "footer" }) {
  return <Etiqueta className={estilos.contenedor}>{children}</Etiqueta>;
}
