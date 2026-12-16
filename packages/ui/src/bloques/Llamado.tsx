import type { BloqueLlamado } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Cinta } from "../componentes/Cinta";
import estilos from "./inicio.module.css";

/** Llamado final: oscuro, con la cinta que termina en el botón. */
export function Llamado({ datos }: { datos: BloqueLlamado["datos"] }) {
  return (
    <section className={`${estilos.llamadoFinal} ${estilos.oscuro} ${estilos.ruido}`}>
      <div className={estilos.llamadoCinta}>
        <Cinta forma="onda" />
      </div>
      <div className={`${estilos.interior} ${estilos.llamadoCuerpo}`} data-revelar>
        <h2 className={estilos.titularGrande}>{datos.titulo}</h2>
        {datos.texto ? <p className={estilos.bajadaSeccion}>{datos.texto}</p> : null}
        <div className={`${estilos.llamados} ${estilos.centrado}`}>
          <Boton href={datos.boton.enlace}>{datos.boton.texto}</Boton>
        </div>
      </div>
    </section>
  );
}
