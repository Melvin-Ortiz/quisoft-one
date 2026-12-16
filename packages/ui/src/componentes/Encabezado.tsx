import estilos from "./Encabezado.module.css";
import { Boton } from "./Boton";

export type ElementoMenu = { texto: string; enlace: string };

type Props = {
  nombre: string;
  /** Logo plano para interfaz (kit de marca). Si falta, se muestra el nombre. */
  logo?: { src: string; ancho: number; alto: number };
  menu: ElementoMenu[];
  llamado?: ElementoMenu;
};

/**
 * Encabezado del sitio. El menú llega como datos (lo administra el panel).
 * En celular el menú se despliega con <details>, sin JavaScript.
 */
export function Encabezado({ nombre, logo, menu, llamado }: Props) {
  return (
    <header className={estilos.encabezado}>
      <div className={estilos.interior}>
        <a href="/" className={estilos.marca} aria-label={`${nombre}, ir al inicio`}>
          {logo ? <img src={logo.src} width={logo.ancho} height={logo.alto} alt="" /> : null}
          <span>{nombre}</span>
        </a>
        <nav aria-label="Principal" className={estilos.navegacion}>
          <ul>
            {menu.map((e) => (
              <li key={e.enlace}>
                <a href={e.enlace}>{e.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
        {llamado ? (
          <div className={estilos.llamado}>
            <Boton href={llamado.enlace}>{llamado.texto}</Boton>
          </div>
        ) : null}
        <details className={estilos.movil}>
          <summary>
            <span className="solo-lectores">Abrir menú</span>
            <span aria-hidden="true">Menú</span>
          </summary>
          <ul>
            {menu.map((e) => (
              <li key={e.enlace}>
                <a href={e.enlace}>{e.texto}</a>
              </li>
            ))}
            {llamado ? (
              <li>
                <a href={llamado.enlace}>{llamado.texto}</a>
              </li>
            ) : null}
          </ul>
        </details>
      </div>
    </header>
  );
}
