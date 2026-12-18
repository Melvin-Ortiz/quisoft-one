import type { ReactNode } from "react";
import estilos from "./Dispositivo.module.css";

type Props = {
  tipo: "escritorio" | "navegador" | "celular";
  /** Rótulo bajo el marco. Por defecto el aviso de datos de ejemplo (doc 09 §3.3). */
  rotulo?: string;
  children: ReactNode;
};

/**
 * Marco de dispositivo dibujado en código (doc 09 §3.3): finos, oscuros, sin marcas de terceros.
 * Las capturas son reales, con datos de ejemplo, y se rotulan como tal.
 */
export function Dispositivo({ tipo, rotulo = "Demostración, datos de ejemplo", children }: Props) {
  return (
    <figure className={`${estilos.marco} ${estilos[tipo]}`}>
      <div className={estilos.cuerpo}>
        {tipo !== "celular" ? (
          <div className={estilos.barra} aria-hidden="true">
            <i />
            <i />
            <i />
            {tipo === "navegador" ? <span className={estilos.direccion} /> : null}
          </div>
        ) : (
          <span className={estilos.muesca} aria-hidden="true" />
        )}
        <div className={estilos.pantalla}>{children}</div>
      </div>
      <figcaption className={estilos.rotulo}>{rotulo}</figcaption>
    </figure>
  );
}
