import type { Bloque } from "./tipos";
import { Heroe } from "./Heroe";
import { Prueba } from "./Prueba";
import { Tarjetas } from "./Tarjetas";
import { Llamado } from "./Llamado";
import { Texto } from "./Texto";
import { PruebaProducto } from "./PruebaProducto";
import { Publicos } from "./Publicos";
import { Sistemas } from "./Sistemas";
import { Constancia } from "./Constancia";
import { Paquetes } from "./Paquetes";

/**
 * Pinta la lista de bloques de una página.
 * Un tipo desconocido no rompe la página: se omite (el panel puede ir por delante del sitio).
 */
export function Bloques({ bloques }: { bloques: Bloque[] }) {
  let hayH1 = false;
  return (
    <>
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case "heroe": {
            const esPrincipal = !hayH1;
            hayH1 = true;
            return <Heroe key={i} datos={b.datos} esPrincipal={esPrincipal} />;
          }
          case "prueba":
            return <Prueba key={i} datos={b.datos} />;
          case "pruebaProducto":
            return <PruebaProducto key={i} datos={b.datos} />;
          case "publicos":
            return <Publicos key={i} datos={b.datos} />;
          case "sistemas":
            return <Sistemas key={i} datos={b.datos} />;
          case "constancia":
            return <Constancia key={i} datos={b.datos} />;
          case "paquetes":
            return <Paquetes key={i} datos={b.datos} />;
          case "tarjetas":
            return <Tarjetas key={i} datos={b.datos} />;
          case "llamado":
            return <Llamado key={i} datos={b.datos} />;
          case "texto":
            return <Texto key={i} datos={b.datos} />;
          default:
            return null;
        }
      })}
    </>
  );
}
