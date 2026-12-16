import type { BloqueConstancia } from "./tipos";
import { Pieza } from "../componentes/Pieza";
import estilos from "./inicio.module.css";

/** Escena «constancia»: la idea fija de que cada sistema deja registro de lo que pasa. */
export function Constancia({ datos }: { datos: BloqueConstancia["datos"] }) {
  return (
    <section className={`${estilos.constancia} ${estilos.claro} ${estilos.hilo}`}>
      <div className={`${estilos.interior} ${estilos.constanciaRejilla}`}>
        <div data-revelar>
          {datos.rotulo ? <p className={estilos.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={estilos.titularGrande}>{datos.titular}</h2>
          <p className={estilos.bajadaSeccion}>{datos.texto}</p>
          {datos.puntos && datos.puntos.length > 0 ? (
            <ul className={`${estilos.puntos} ${estilos.puntosOscuros}`}>
              {datos.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={`${estilos.constanciaArte} ${estilos.oscuro}`} data-revelar style={{ "--i": 2 } as React.CSSProperties}>
          <Pieza arte={datos.arte} tamanos="(min-width: 64rem) 50vw, 92vw" />
        </div>
      </div>
    </section>
  );
}
