import type { BloqueConstancia } from "./tipos";
import { Cinta } from "../componentes/Cinta";
import { Pieza } from "../componentes/Pieza";
import inicio from "./inicio.module.css";
import e from "./escenas.module.css";

/**
 * Escena «constancia»: telón de baldosas de vidrio en fuga (I05) y, encima, el registro de ejemplo
 * dibujado en código para que se pueda editar. El lazo recorre cada fila, como en el concepto del doc 09.
 */
export function Constancia({ datos }: { datos: BloqueConstancia["datos"] }) {
  const registros = datos.registros ?? [];
  return (
    <section className={`${e.constancia} ${inicio.oscuro} ${inicio.ruido}`}>
      <div className={e.constanciaCinta}>
        <Cinta forma="onda" />
      </div>
      <div className={e.constanciaFondo}>
        <Pieza arte={datos.arte} llenar tamanos="100vw" />
      </div>
      <div className={`${inicio.interior} ${e.constanciaRejilla}`}>
        <div className={e.constanciaTexto} data-revelar>
          {datos.rotulo ? <p className={inicio.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={inicio.titularGrande}>{datos.titular}</h2>
          <p className={inicio.bajadaSeccion}>{datos.texto}</p>
        </div>
        {registros.length > 0 ? (
          <div className={e.registro} data-revelar style={{ "--i": 2 } as React.CSSProperties}>
            <p className={e.registroRotulo}>{datos.registrosRotulo ?? "Registro de ejemplo"}</p>
            <ol className={e.registroLista}>
              {registros.map((r) => (
                <li key={r.hora + r.accion} className={e.registroFila}>
                  <span className={e.registroPunto} aria-hidden="true" />
                  <time className={e.registroHora}>{r.hora}</time>
                  <span className={e.registroActor}>{r.actor}</span>
                  <span className={e.registroAccion}>{r.accion}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}
