import type { ReactNode } from "react";
import estilos from "./Boton.module.css";

type Props = {
  href: string;
  estilo?: "principal" | "secundario";
  children: ReactNode;
};

/** Enlace con forma de botón. Sin JavaScript en el cliente. */
export function Boton({ href, estilo = "principal", children }: Props) {
  return (
    <a href={href} className={`${estilos.boton} ${estilos[estilo]}`}>
      {children}
    </a>
  );
}
