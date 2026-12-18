import type { BloquePaquetes } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Pieza } from "../componentes/Pieza";
import inicio from "./inicio.module.css";
import e from "./escenas.module.css";

/**
 * Catálogo editorial: una fila por paquete, con el precio a la derecha y una regla de cinta que se dibuja al pasar.
 * Precio fijo y entrega son datos del panel, no del código.
 */
export function Paquetes({ datos }: { datos: BloquePaquetes["datos"] }) {
  return (
    <section className={`${e.catalogo} ${inicio.claro}`}>
      <div className={`${inicio.interior} ${e.catalogoRejilla}`}>
        <div className={e.catalogoLateral}>
          <div data-revelar>
            {datos.rotulo ? <p className={inicio.rotulo}>{datos.rotulo}</p> : null}
            <h2 className={inicio.titularSeccion}>{datos.titulo}</h2>
            {datos.bajada ? <p className={inicio.bajadaSeccion}>{datos.bajada}</p> : null}
          </div>
          {datos.arte ? (
            <div className={e.catalogoArte} data-revelar style={{ "--i": 2 } as React.CSSProperties}>
              <Pieza arte={datos.arte} llenar tamanos="(min-width: 64rem) 28vw, 90vw" />
            </div>
          ) : null}
        </div>
        <div>
          <ul className={e.filas}>
            {datos.paquetes.map((p, i) => (
              <li key={p.codigo} data-revelar style={{ "--i": i } as React.CSSProperties}>
                <a className={e.fila} href={p.enlace}>
                  <span className={e.filaIndice} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={e.filaTexto}>
                    <h3 className={e.filaNombre}>{p.nombre}</h3>
                    <span className={e.filaPara}>{p.para}</span>
                  </span>
                  <span className={e.filaCifras}>
                    <span className={e.filaPrecio}>{p.precio}</span>
                    <span className={e.filaEntrega}>Entrega en {p.entrega}</span>
                  </span>
                  <span className={e.filaFlecha} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {datos.enlace ? (
            <div className={inicio.llamados}>
              <Boton href={datos.enlace.enlace} estilo={datos.enlace.estilo ?? "principal"}>
                {datos.enlace.texto}
              </Boton>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
