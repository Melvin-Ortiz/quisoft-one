import type { Cifra } from "./tipos";
import estilos from "./inicio.module.css";

/**
 * Cifras grandes en IBM Plex Mono. Con `valor`, el número cuenta hasta su valor al aparecer
 * (CSS, ver .contador en tokens.css). El número real queda en el texto para lectores de pantalla.
 */
export function Cifras({ cifras }: { cifras: Cifra[] }) {
  return (
    <dl className={estilos.cifras}>
      {cifras.map((c) => (
        <div key={c.etiqueta} className={estilos.cifra}>
          <dt className={estilos.cifraEtiqueta}>{c.etiqueta}</dt>
          <dd className={estilos.cifraValor}>
            {c.valor !== undefined ? (
              <>
                <span className="solo-lectores">{c.valor}</span>
                <span
                  className="contador"
                  aria-hidden="true"
                  style={{ "--fin": c.valor } as React.CSSProperties}
                />
              </>
            ) : (
              c.texto
            )}
            {c.unidad ? <span className={estilos.cifraUnidad}> {c.unidad}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
