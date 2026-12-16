import type { BloquePaquetes } from "./tipos";
import { Boton } from "../componentes/Boton";
import estilos from "./inicio.module.css";

/** Paquetes C: precio fijo publicado y fecha de entrega. Son datos del panel, no del código. */
export function Paquetes({ datos }: { datos: BloquePaquetes["datos"] }) {
  return (
    <section className={`${estilos.seccionClara} ${estilos.claro}`}>
      <div className={estilos.interior}>
        <div className={estilos.encabezadoSeccion} data-revelar>
          {datos.rotulo ? <p className={estilos.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={estilos.titularSeccion}>{datos.titulo}</h2>
          {datos.bajada ? <p className={estilos.bajadaSeccion}>{datos.bajada}</p> : null}
        </div>
        <ul className={estilos.paquetes}>
          {datos.paquetes.map((p, i) => (
            <li key={p.codigo} className={estilos.paquete} data-revelar style={{ "--i": i } as React.CSSProperties}>
              <p className={estilos.paqueteCodigo}>{p.codigo}</p>
              <h3 className={estilos.tituloTarjeta}>{p.nombre}</h3>
              <p className={estilos.textoTarjeta}>{p.para}</p>
              <p className={estilos.precio}>{p.precio}</p>
              <p className={estilos.entrega}>Entrega en {p.entrega}</p>
              <a className={estilos.enlaceTarjeta} href={p.enlace}>
                Ver paquete<span aria-hidden="true"> →</span>
              </a>
            </li>
          ))}
        </ul>
        {datos.enlace ? (
          <div className={`${estilos.llamados} ${estilos.centrado}`}>
            <Boton href={datos.enlace.enlace} estilo={datos.enlace.estilo ?? "principal"}>
              {datos.enlace.texto}
            </Boton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
