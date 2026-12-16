import estilos from "./Pie.module.css";
import type { ElementoMenu } from "./Encabezado";

type Props = { nombre: string; enlaces: ElementoMenu[]; nota?: string };

export function Pie({ nombre, enlaces, nota }: Props) {
  const anio = new Date().getFullYear();
  return (
    <footer className={estilos.pie}>
      <div className={estilos.interior}>
        <p className={estilos.marca}>{nombre}</p>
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
