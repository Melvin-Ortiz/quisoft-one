import type { BloqueTarjetas } from "./tipos";
import estilos from "./bloques.module.css";

export function Tarjetas({ datos }: { datos: BloqueTarjetas["datos"] }) {
  return (
    <section className={estilos.seccion}>
      <div className={estilos.interior}>
        {datos.titulo ? <h2 className={estilos.tituloSeccion}>{datos.titulo}</h2> : null}
        <ul className={estilos.rejilla}>
          {datos.tarjetas.map((t) => (
            <li key={t.titulo} className={estilos.tarjeta}>
              {t.etiqueta ? <p className={estilos.etiqueta}>{t.etiqueta}</p> : null}
              <h3 className={estilos.tituloTarjeta}>{t.titulo}</h3>
              <p className={estilos.textoTarjeta}>{t.texto}</p>
              {t.enlace ? (
                <a className={estilos.enlaceTarjeta} href={t.enlace}>
                  {t.llamado ?? "Ver más"}
                  <span aria-hidden="true"> →</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
