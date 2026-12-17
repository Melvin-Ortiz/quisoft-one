import type { BloqueHeroe, Escenario } from "./tipos";
import { Boton } from "../componentes/Boton";
import { Pieza } from "../componentes/Pieza";
import { Cinta } from "../componentes/Cinta";
import estilos from "./inicio.module.css";

/** Héroe: el isotipo es el protagonista (doc 09 §3.2). Escenario oscuro, titular a la izquierda. */
export function Heroe({ datos, esPrincipal }: { datos: BloqueHeroe["datos"]; esPrincipal?: boolean }) {
  const Titulo = esPrincipal ? "h1" : "h2";
  return (
    <section className={`${estilos.heroe} ${estilos.oscuro} ${estilos.ruido}`}>
      {datos.escenario ? <Escena escenario={datos.escenario} /> : null}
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

/** Telón del héroe: fotografía del escenario (sin símbolo). Móvil vertical por debajo de 48rem. */
function Escena({ escenario }: { escenario: Escenario }) {
  const { escritorio: e, movil: m } = escenario;
  const set = (i: typeof e, ext: string) => i.anchos.map((w) => `${i.base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={estilos.heroeEscena} aria-hidden="true">
      <source media="(max-width: 47.99rem)" type="image/avif" srcSet={set(m, "avif")} sizes="100vw" />
      <source media="(max-width: 47.99rem)" type="image/webp" srcSet={set(m, "webp")} sizes="100vw" />
      <source type="image/avif" srcSet={set(e, "avif")} sizes="100vw" />
      <source type="image/webp" srcSet={set(e, "webp")} sizes="100vw" />
      <img src={`${e.base}-${e.anchos[e.anchos.length - 1]}.webp`} width={e.ancho} height={e.alto} alt="" fetchPriority="high" decoding="async" />
    </picture>
  );
}
