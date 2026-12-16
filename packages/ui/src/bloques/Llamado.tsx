import type { BloqueLlamado } from "./tipos";
import { Boton } from "../componentes/Boton";
import estilos from "./bloques.module.css";

export function Llamado({ datos }: { datos: BloqueLlamado["datos"] }) {
  return (
    <section className={estilos.seccion}>
      <div className={estilos.interior}>
        <div className={estilos.llamadoCaja}>
          <h2 className={estilos.tituloSeccion}>{datos.titulo}</h2>
          {datos.texto ? <p className={estilos.bajada}>{datos.texto}</p> : null}
          <div className={estilos.llamados}>
            <Boton href={datos.boton.enlace}>{datos.boton.texto}</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}
