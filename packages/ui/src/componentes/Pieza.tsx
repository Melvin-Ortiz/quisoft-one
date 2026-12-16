import type { Arte } from "../bloques/tipos";
import estilos from "./Pieza.module.css";

type Props = {
  arte: Arte;
  /** Atributo `sizes` de la imagen, para que el navegador elija el tamaño justo. */
  tamanos?: string;
  /** Solo para lo primero que se ve (LCP): carga con prioridad. */
  prioridad?: boolean;
  /** Rellena su contenedor (telón de fondo): la imagen recorta con object-fit y el marcador es atmosférico. */
  llenar?: boolean;
};

/**
 * Pieza de arte: imagen en AVIF con WebP de respaldo y varios tamaños,
 * o un marcador gris con su código (doc 09 §4) mientras la pieza no existe.
 */
export function Pieza({ arte, tamanos = "100vw", prioridad = false, llenar = false }: Props) {
  const img = arte.imagen;
  return (
    <div className={`${estilos.pieza} ${llenar ? estilos.llenar : ""}`}>
      {img ? (
        <picture>
          <source type="image/avif" sizes={tamanos} srcSet={img.anchos.map((w) => `${img.base}-${w}.avif ${w}w`).join(", ")} />
          <source type="image/webp" sizes={tamanos} srcSet={img.anchos.map((w) => `${img.base}-${w}.webp ${w}w`).join(", ")} />
          <img
            src={`${img.base}-${img.anchos[img.anchos.length - 1]}.webp`}
            width={img.ancho}
            height={img.alto}
            alt={img.alt}
            sizes={tamanos}
            loading={prioridad ? "eager" : "lazy"}
            fetchPriority={prioridad ? "high" : "auto"}
            decoding="async"
            className={estilos.imagen}
          />
        </picture>
      ) : (
        <div className={`${estilos.marcador} ${llenar ? estilos.marcadorFondo : ""}`} role="img" aria-label={`Pieza pendiente ${arte.codigo}: ${arte.descripcion}`}>
          <span className={estilos.codigo}>{arte.codigo}</span>
          <span className={estilos.descripcion}>{arte.descripcion}</span>
        </div>
      )}
      {arte.pendiente ? (
        <span className={estilos.aviso} data-marcador>
          {arte.codigo} · pieza definitiva pendiente
        </span>
      ) : null}
    </div>
  );
}
