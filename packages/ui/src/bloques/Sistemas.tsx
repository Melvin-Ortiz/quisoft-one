import type { BloqueSistemas } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Dispositivo } from "../componentes/Dispositivo";
import { Pieza } from "../componentes/Pieza";
import inicio from "./inicio.module.css";
import e from "./escenas.module.css";

const claseEstado = { "En producción": "vivo", "En vivo": "vivo", "En desarrollo": "desarrollo", "En diseño": "diseno" } as const;

/**
 * Cada sistema es una escena de producto: telón atmosférico propio y el dispositivo con la captura encima.
 * El estado es siempre visible: nada en desarrollo se presenta como disponible (doc 07 §6).
 */
export function Sistemas({ datos }: { datos: BloqueSistemas["datos"] }) {
  return (
    <section className={`${e.sistemas} ${inicio.oscuro} ${inicio.ruido}`}>
      <div className={inicio.interior}>
        <div className={inicio.encabezadoSeccion} data-revelar>
          {datos.rotulo ? <p className={inicio.rotulo}>{datos.rotulo}</p> : null}
          <h2 className={inicio.titularSeccion}>{datos.titulo}</h2>
          {datos.bajada ? <p className={inicio.bajadaSeccion}>{datos.bajada}</p> : null}
        </div>
      </div>
      <ol className={e.escenas}>
        {datos.sistemas.map((s, i) => (
          <li key={s.nombre} className={`${e.escena} ${e[`matiz_${s.matiz ?? "azul"}`]} ${i % 2 ? e.invertida : ""}`}>
            <div className={e.escenaFondo}>
              <Pieza arte={s.fondo ?? { codigo: `I08-${"ABC"[i] ?? i + 1}`, descripcion: `Telón de la escena de ${s.nombre}` }} llenar tamanos="100vw" />
            </div>
            <div className={`${inicio.interior} ${e.escenaRejilla}`}>
              <div className={e.escenaTexto} data-revelar>
                <p className={e.escenaNumero} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className={inicio.etiqueta}>{s.familia}</p>
                <h3 className={e.escenaNombre}>
                  {s.nombre}
                  <span className={`${inicio.estado} ${inicio[claseEstado[s.estado]]}`}>{s.estado}</span>
                </h3>
                <p className={e.escenaLinea}>{s.linea}</p>
                <a className={e.enlaceEscena} href={s.enlace}>
                  Ver {s.nombre}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
              <div className={`${e.escenaDispositivo} ${e[`disp_${s.dispositivo}`]}`} data-revelar style={{ "--i": 2 } as React.CSSProperties}>
                <Dispositivo tipo={s.dispositivo}>
                  <Pieza arte={s.captura} tamanos="(min-width: 64rem) 46vw, 90vw" />
                </Dispositivo>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {datos.enlace ? (
        <div className={`${inicio.llamados} ${inicio.centrado} ${e.cierreSistemas}`}>
          <Boton href={datos.enlace.enlace} estilo={datos.enlace.estilo ?? "secundario"}>
            {datos.enlace.texto}
          </Boton>
        </div>
      ) : null}
    </section>
  );
}
