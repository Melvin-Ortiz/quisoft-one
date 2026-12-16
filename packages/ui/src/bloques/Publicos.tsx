import type { BloquePublicos } from "./tipos";
import { Cinta } from "../componentes/Cinta";
import { Pieza } from "../componentes/Pieza";
import estilos from "./inicio.module.css";

/** Los tres públicos, cada uno con su escena y su prueba. La cinta se abre en tres ramas hacia ellos. */
export function Publicos({ datos }: { datos: BloquePublicos["datos"] }) {
  return (
    <section className={`${estilos.seccionClara} ${estilos.claro} ${estilos.hilo}`}>
      <div className={estilos.interior}>
        <div className={estilos.encabezadoSeccion} data-revelar>
          {datos.rotulo ? <p className={estilos.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={estilos.titularSeccion}>{datos.titulo}</h2>
          {datos.bajada ? <p className={estilos.bajadaSeccion}>{datos.bajada}</p> : null}
        </div>
        <Cinta forma="ramas" tono="claro" />
        <ul className={estilos.publicos}>
          {datos.publicos.map((p, i) => (
            <li key={p.titulo} className={estilos.publico} data-revelar style={{ "--i": i } as React.CSSProperties}>
              <div className={estilos.publicoArte}>
                <Pieza arte={p.arte} tamanos="(min-width: 64rem) 30vw, 92vw" />
              </div>
              <div className={estilos.publicoCuerpo}>
                <p className={estilos.etiqueta}>{p.etiqueta}</p>
                <h3 className={estilos.tituloTarjeta}>{p.titulo}</h3>
                <p className={estilos.textoTarjeta}>{p.texto}</p>
                <ul className={estilos.puntos}>
                  {p.puntos.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.prueba ? <p className={estilos.publicoPrueba}>{p.prueba}</p> : null}
                <a className={estilos.enlaceTarjeta} href={p.enlace}>
                  {p.llamado}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
