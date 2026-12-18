import type { BloquePublicos } from "./tipos";
import { Cinta } from "../componentes/Cinta";
import { Pieza } from "../componentes/Pieza";
import inicio from "./inicio.module.css";
import e from "./escenas.module.css";

/**
 * Tríptico de los tres públicos: tres paneles altos, borde a borde, con la escena de cada uno de fondo.
 * En escritorio el panel activo se ensancha y muestra su detalle. La cinta se abre en tres ramas hacia ellos.
 */
export function Publicos({ datos }: { datos: BloquePublicos["datos"] }) {
  return (
    <section className={`${e.publicos} ${inicio.claro}`}>
      <div className={inicio.interior}>
        <div className={inicio.encabezadoSeccion} data-revelar>
          {datos.rotulo ? <p className={inicio.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={inicio.titularSeccion}>{datos.titulo}</h2>
          {datos.bajada ? <p className={inicio.bajadaSeccion}>{datos.bajada}</p> : null}
        </div>
      </div>
      <div className={e.ramasPublicos} aria-hidden="true">
        <Cinta forma="ramas" tono="claro" />
      </div>
      <ul className={e.triptico}>
        {datos.publicos.map((p, i) => (
          <li key={p.titulo} className={e.panel} data-revelar style={{ "--i": i } as React.CSSProperties}>
            <div className={e.panelFondo}>
              <Pieza arte={p.arte} llenar tamanos="(min-width: 64rem) 40vw, 100vw" />
            </div>
            <span className={e.numeral} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={e.panelCuerpo}>
              <p className={e.panelEtiqueta}>{p.etiqueta}</p>
              <h3 className={e.panelTitulo}>{p.titulo}</h3>
              <p className={e.panelTexto}>{p.texto}</p>
              <div className={e.panelDetalle}>
                <ul className={e.panelPuntos}>
                  {p.puntos.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.prueba ? <p className={e.panelPrueba}>{p.prueba}</p> : null}
              </div>
              <a className={e.panelEnlace} href={p.enlace}>
                {p.llamado}
                <span aria-hidden="true"> →</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
