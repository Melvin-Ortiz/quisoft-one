import { useId } from "react";
import estilos from "./Cinta.module.css";

type Props = {
  forma: "onda" | "ramas";
  /** En fondo claro la franja blanca se pinta gris azulado para que se vea. */
  tono?: "oscuro" | "claro";
};

/* Cada trazo es una franja del lazo: azul, blanco y rojo, en ese orden y con el rojo lo más fino. */
const ONDA = "M1500 70 C 1200 200, 930 200, 660 128 S 170 36, -30 190";
/* Ramas en coordenadas del contenedor (1104 de ancho): caen al centro de cada tarjeta de público. */
const RAMAS = [
  "M552 -4 L 552 40",
  "M552 40 C 552 96, 176 70, 176 150",
  "M552 40 L 552 150",
  "M552 40 C 552 96, 928 70, 928 150",
];

/**
 * La cinta que deja constancia (doc 09 §3.1): lazo con las tres franjas, dibujado en SVG (no generado),
 * con un brillo satinado y sombra suave para que tenga cuerpo. Se dibuja al desplazarse y es decorativa.
 */
export function Cinta({ forma, tono = "oscuro" }: Props) {
  const id = useId().replace(/:/g, "");
  const onda = forma === "onda";
  const trazos = onda ? [ONDA] : RAMAS;
  const k = onda ? 1 : 0.55;
  const franjas = [
    { clase: estilos.azul, dy: -8 * k, ancho: 9 * k },
    { clase: estilos.blanco, dy: 0, ancho: 7.5 * k },
    { clase: estilos.rojo, dy: 6.5 * k, ancho: 4 * k },
  ];
  return (
    <svg
      className={`${estilos.cinta} ${estilos[forma]} ${tono === "claro" ? estilos.claro : ""}`}
      viewBox={onda ? "0 0 1440 240" : "0 0 1104 150"}
      preserveAspectRatio={onda ? "xMidYMid slice" : "none"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={`s${id}`} x="-5%" y="-40%" width="110%" height="190%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#000" floodOpacity={tono === "claro" ? 0.14 : 0.5} />
        </filter>
      </defs>
      <g filter={onda ? `url(#s${id})` : undefined}>
        {franjas.map((f) => (
          <g key={f.clase} className={f.clase} transform={`translate(${f.dy * 0.5} ${f.dy})`}>
            {trazos.map((d) => (
              <path key={d} d={d} pathLength={1} className="cinta-traza" strokeWidth={f.ancho} />
            ))}
          </g>
        ))}
        {/* Brillo satinado sobre la franja azul */}
        <g transform={`translate(${-4.2 * k} ${-11.5 * k})`} className={estilos.brillo}>
          {trazos.map((d) => (
            <path key={d} d={d} pathLength={1} className="cinta-traza" strokeWidth={1.6 * k} />
          ))}
        </g>
      </g>
    </svg>
  );
}
