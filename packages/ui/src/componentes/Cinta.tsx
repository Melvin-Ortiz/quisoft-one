import estilos from "./Cinta.module.css";

type Props = {
  forma: "onda" | "ramas";
  /** En fondo claro la franja blanca se pinta gris azulado para que se vea. */
  tono?: "oscuro" | "claro";
};

/* Cada trazo es una franja del lazo: azul, blanco y rojo, en ese orden y con el rojo lo más fino. */
const ONDA = "M1480 40 C 1180 150, 900 150, 640 90 S 160 20, 14 160";
/* Ramas en coordenadas del contenedor (1104 de ancho): caen al centro de cada tarjeta de público. */
const RAMAS = [
  "M552 -4 L 552 40",
  "M552 40 C 552 96, 176 70, 176 150",
  "M552 40 L 552 150",
  "M552 40 C 552 96, 928 70, 928 150",
];

/**
 * La cinta que deja constancia (doc 09 §3.1): línea vectorial plana con las tres franjas del lazo,
 * dibujada en SVG, no generada. Se dibuja al desplazarse (movimiento en tokens.css) y es decorativa.
 */
export function Cinta({ forma, tono = "oscuro" }: Props) {
  const trazos = forma === "onda" ? [ONDA] : RAMAS;
  const franjas = [
    { clase: estilos.azul, dy: -2.6, ancho: 2.6 },
    { clase: estilos.blanco, dy: 0, ancho: 2.2 },
    { clase: estilos.rojo, dy: 2.4, ancho: 1.6 },
  ];
  return (
    <svg
      className={`${estilos.cinta} ${estilos[forma]} ${tono === "claro" ? estilos.claro : ""}`}
      viewBox={forma === "onda" ? "0 0 1440 170" : "0 0 1104 150"}
      preserveAspectRatio={forma === "onda" ? "xMinYMid slice" : "none"}
      aria-hidden="true"
      focusable="false"
    >
      {franjas.map((f) => (
        <g key={f.clase} className={f.clase} transform={`translate(${f.dy * 0.9} ${f.dy})`}>
          {trazos.map((d) => (
            <path key={d} d={d} pathLength={1} className="cinta-traza" strokeWidth={f.ancho} />
          ))}
        </g>
      ))}
    </svg>
  );
}
