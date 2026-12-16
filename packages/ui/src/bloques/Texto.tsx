import type { BloqueTexto } from "./tipos";
import estilos from "./bloques.module.css";

export function Texto({ datos }: { datos: BloqueTexto["datos"] }) {
  return (
    <section className={estilos.seccion}>
      <div className={`${estilos.interior} ${estilos.prosa}`}>
        {datos.titulo ? <h2 className={estilos.tituloSeccion}>{datos.titulo}</h2> : null}
        {datos.parrafos.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
