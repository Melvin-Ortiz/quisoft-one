import type { BloqueHeroe } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Pieza } from "../componentes/Pieza";
import { Cinta } from "../componentes/Cinta";
import estilos from "./inicio.module.css";

/** Héroe: el isotipo es el protagonista (doc 09 §3.2). Escenario oscuro, titular a la izquierda. */
export function Heroe({ datos, esPrincipal }: { datos: BloqueHeroe["datos"]; esPrincipal?: boolean }) {
  const Titulo = esPrincipal ? "h1" : "h2";
  return (
    <section className={`${estilos.heroe} ${estilos.oscuro} ${estilos.ruido}`}>
      <div className={`${estilos.interior} ${estilos.heroeRejilla}`}>
        <div className={estilos.heroeTexto}>
          {datos.rotulo ? <p className={estilos.rotulo}>{datos.rotulo}</p> : null}
          <Titulo className={estilos.titularHeroe}>{datos.titular}</Titulo>
          <p className={estilos.bajadaHeroe}>{datos.bajada}</p>
          {datos.llamados.length > 0 ? (
            <div className={estilos.llamados}>
              {datos.llamados.map((l) => (
                <Boton key={l.enlace} href={l.enlace} estilo={l.estilo}>
                  {l.texto}
                </Boton>
              ))}
            </div>
          ) : null}
          {datos.prueba ? <p className={estilos.heroePrueba}>{datos.prueba}</p> : null}
        </div>
        {datos.arte ? (
          <div className={estilos.heroeArte}>
            <Pieza arte={datos.arte} prioridad tamanos="(min-width: 64rem) 40vw, 80vw" />
          </div>
        ) : null}
      </div>
      <div className={estilos.heroeCinta}>
        <Cinta forma="onda" />
      </div>
    </section>
  );
}
