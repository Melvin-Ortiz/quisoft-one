import type { BloqueHeroe } from "./tipos";
import { Boton } from "../componentes/Boton";
import estilos from "./bloques.module.css";

export function Heroe({ datos, esPrincipal }: { datos: BloqueHeroe["datos"]; esPrincipal?: boolean }) {
  const Titulo = esPrincipal ? "h1" : "h2";
  return (
    <section className={estilos.heroe}>
      <div className={estilos.interior}>
        <Titulo className={estilos.titular}>{datos.titular}</Titulo>
        <p className={estilos.bajada}>{datos.bajada}</p>
        {datos.llamados.length > 0 ? (
          <div className={estilos.llamados}>
            {datos.llamados.map((l) => (
              <Boton key={l.enlace} href={l.enlace} estilo={l.estilo}>
                {l.texto}
              </Boton>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
