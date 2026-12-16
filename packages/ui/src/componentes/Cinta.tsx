import estilos from "./Cinta.module.css";

type Props = {
  forma: "onda" | "ramas";
  /** En fondo claro la franja blanca se pinta gris azulado para que se vea. */
  tono?: "oscuro" | "claro";
};

/* Cada trazo es una franja del lazo: azul, blanco y rojo, en ese orden y con el rojo lo más fino. */
const ONDA = "M-40 96 C 180 10, 420 10, 660 78 S 1100 150, 1480 56";
const RAMAS = [
  "M720 -4 L 720 44",
  "M720 44 C 720 96, 344 80, 344 164",
  "M720 44 L 720 164",
  "M720 44 C 720 96, 1096 80, 1096 164",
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
      viewBox="0 0 1440 170"
      preserveAspectRatio="xMidYMid slice"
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
