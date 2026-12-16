import type { BloqueSistemas } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Dispositivo } from "../componentes/Dispositivo";
import { Pieza } from "../componentes/Pieza";
import estilos from "./inicio.module.css";

const claseEstado = { "En producción": "vivo", "En vivo": "vivo", "En desarrollo": "desarrollo", "En diseño": "diseno" } as const;

/** Sistemas destacados con su estado visible: nada en desarrollo se presenta como disponible (doc 07 §6). */
export function Sistemas({ datos }: { datos: BloqueSistemas["datos"] }) {
  return (
    <section className={`${estilos.seccionOscura} ${estilos.oscuro} ${estilos.ruido} ${estilos.hilo}`}>
      <div className={estilos.interior}>
        <div className={estilos.encabezadoSeccion} data-revelar>
          {datos.rotulo ? <p className={estilos.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={estilos.titularSeccion}>{datos.titulo}</h2>
          {datos.bajada ? <p className={estilos.bajadaSeccion}>{datos.bajada}</p> : null}
        </div>
        <ul className={estilos.sistemas}>
          {datos.sistemas.map((s, i) => (
            <li key={s.nombre} className={`${estilos.sistema} ${estilos[`sistema_${s.dispositivo}`]}`} data-revelar style={{ "--i": i } as React.CSSProperties}>
              <Dispositivo tipo={s.dispositivo}>
                <Pieza arte={s.captura} tamanos="(min-width: 64rem) 28vw, 80vw" />
              </Dispositivo>
              <div className={estilos.sistemaTexto}>
                <p className={estilos.etiqueta}>{s.familia}</p>
                <h3 className={estilos.tituloTarjeta}>
                  {s.nombre}
                  <span className={`${estilos.estado} ${estilos[claseEstado[s.estado]]}`}>{s.estado}</span>
                </h3>
                <p className={estilos.textoTarjeta}>{s.linea}</p>
                <a className={estilos.enlaceTarjeta} href={s.enlace}>
                  Ver {s.nombre}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
        {datos.enlace ? (
          <div className={`${estilos.llamados} ${estilos.centrado}`}>
            <Boton href={datos.enlace.enlace} estilo={datos.enlace.estilo ?? "secundario"}>
              {datos.enlace.texto}
            </Boton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
