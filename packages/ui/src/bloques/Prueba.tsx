import type { BloquePrueba } from "./tipos";
import estilos from "./bloques.module.css";

/** Prueba: un hecho con cifra. Sin cifra no hay prueba (regla de voz del doc 03). */
export function Prueba({ datos }: { datos: BloquePrueba["datos"] }) {
  return (
    <section className={estilos.prueba} aria-label="Prueba">
      <div className={estilos.interior}>
        <figure className={estilos.pruebaCaja}>
          {datos.cifra ? <p className={estilos.cifra}>{datos.cifra}</p> : null}
          <blockquote className={estilos.pruebaTexto}>
            <p>{datos.texto}</p>
          </blockquote>
          {datos.fuente ? <figcaption className={estilos.fuente}>{datos.fuente}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}
