import estilos from "./Pie.module.css";
import type { ElementoMenu } from "./Encabezado";

type Props = {
  nombre: string;
  enlaces: ElementoMenu[];
  nota?: string;
  /** Una línea que dice qué hace la empresa. Sale del panel. */
  descripcion?: string;
  logo?: { src: string; ancho: number; alto: number };
};

export function Pie({ nombre, enlaces, nota, descripcion, logo }: Props) {
  const anio = new Date().getFullYear();
  return (
    <footer className={estilos.pie}>
      <div className={estilos.interior}>
        <div className={estilos.bloqueMarca}>
          <p className={estilos.marca}>
            {logo ? <img src={logo.src} width={logo.ancho} height={logo.alto} alt="" /> : null}
            {nombre}
          </p>
          {descripcion ? <p className={estilos.descripcion}>{descripcion}</p> : null}
        </div>
        <nav aria-label="Pie de página">
          <ul>
            {enlaces.map((e) => (
              <li key={e.enlace}>
                <a href={e.enlace}>{e.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className={estilos.nota}>
          © {anio} {nombre}. {nota}
        </p>
      </div>
    </footer>
  );
}
