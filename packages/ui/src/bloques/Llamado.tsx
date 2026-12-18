import type { BloqueLlamado } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Cinta } from "../componentes/Cinta";
import { Pieza } from "../componentes/Pieza";
import inicio from "./inicio.module.css";
import e from "./escenas.module.css";

/** Cierre: el lazo 3D ondulando a todo el ancho sobre azul noche y el llamado final encima. */
export function Llamado({ datos }: { datos: BloqueLlamado["datos"] }) {
  return (
    <section className={`${e.cierre} ${inicio.oscuro} ${inicio.ruido}`}>
      {datos.arte ? (
        <div className={e.cierreFondo}>
          <Pieza arte={datos.arte} llenar tamanos="100vw" />
        </div>
      ) : null}
      {datos.arte?.imagen ? null : (
        <div className={e.cierreCinta}>
          <Cinta forma="onda" />
        </div>
      )}
      <div className={`${inicio.interior} ${e.cierreCuerpo}`} data-revelar>
        <h2 className={e.cierreTitular}>{datos.titulo}</h2>
        {datos.texto ? <p className={inicio.bajadaSeccion}>{datos.texto}</p> : null}
        <div className={`${inicio.llamados} ${inicio.centrado}`}>
          <Boton href={datos.boton.enlace}>{datos.boton.texto}</Boton>
        </div>
      </div>
    </section>
  );
}
