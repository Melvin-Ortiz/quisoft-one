import type { BloquePruebaProducto } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Dispositivo } from "../componentes/Dispositivo";
import { Pieza } from "../componentes/Pieza";
import { Cifras } from "./Cifras";
import estilos from "./inicio.module.css";

/** Prueba con producto: el resultado, sus cifras y una captura real del sistema. */
export function PruebaProducto({ datos }: { datos: BloquePruebaProducto["datos"] }) {
  return (
    <section className={`${estilos.seccionOscura} ${estilos.oscuro} ${estilos.ruido} ${estilos.prueba} ${estilos.hilo}`} aria-label="Prueba">
      <div className={`${estilos.interior} ${estilos.pruebaRejilla}`}>
        <div className={estilos.pruebaTexto} data-revelar>
          <p className={estilos.rotulo}>{datos.rotulo}</p>
          <h2 className={estilos.titularGrande}>{datos.titular}</h2>
          <p className={estilos.bajadaSeccion}>{datos.texto}</p>
          <Cifras cifras={datos.cifras} />
          {datos.fuente ? <p className={estilos.fuente}>{datos.fuente}</p> : null}
          {datos.enlace ? (
            <div className={estilos.llamados}>
              <Boton href={datos.enlace.enlace} estilo={datos.enlace.estilo ?? "secundario"}>
                {datos.enlace.texto}
              </Boton>
            </div>
          ) : null}
        </div>
        <div className={estilos.pruebaDispositivo} data-revelar style={{ "--i": 2 } as React.CSSProperties}>
          <Dispositivo tipo="escritorio">
            <Pieza arte={datos.captura} tamanos="(min-width: 64rem) 45vw, 92vw" />
          </Dispositivo>
        </div>
      </div>
    </section>
  );
}
