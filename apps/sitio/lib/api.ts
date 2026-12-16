import "server-only";
import type { ElementoMenu, Pagina } from "@quisoft/ui";
import semillaInicio from "../../../contenido/semilla/inicio.json";
import semillaMenus from "../../../contenido/semilla/menus.json";

const API_URL = process.env.API_URL ?? "http://localhost:5080";

/**
 * Etiquetas de caché. La API las usa al publicar para avisar qué regenerar.
 * Deben coincidir con QuisoftOne.Contenido.EtiquetasSitio en la API.
 */
export const etiquetas = {
  pagina: (slug: string) => `pagina:${slug}`,
  menu: (clave: string) => `menu:${clave}`,
};

/**
 * Lee de la API con caché por etiqueta: la página queda generada y servida desde la red,
 * y se regenera cuando la API avisa de un cambio (ver app/api/revalidar).
 */
async function leer<T>(ruta: string, etiqueta: string): Promise<T | null> {
  try {
    const r = await fetch(`${API_URL}${ruta}`, {
      cache: "force-cache",
      next: { tags: [etiqueta] },
      signal: AbortSignal.timeout(5000),
    });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`La API respondió ${r.status} en ${ruta}`);
    return (await r.json()) as T;
  } catch (error) {
    // Solo fuera de producción: si la API no está arriba, se usa el contenido semilla
    // para poder trabajar el diseño. En producción el error sube y no se cachea.
    if (process.env.USAR_SEMILLA === "1") {
      console.warn(`[sitio] API no disponible (${ruta}); usando contenido semilla.`);
      return semilla(ruta) as T | null;
    }
    throw error;
  }
}

function semilla(ruta: string): unknown {
  if (ruta === "/api/contenido/paginas/inicio") return semillaInicio;
  const menu = ruta.match(/^\/api\/contenido\/menus\/(.+)$/);
  if (menu) return semillaMenus.find((m) => m.clave === menu[1]) ?? null;
  return null;
}

export function obtenerPagina(slug: string) {
  return leer<Pagina>(`/api/contenido/paginas/${encodeURIComponent(slug)}`, etiquetas.pagina(slug));
}

export async function obtenerMenu(clave: string): Promise<ElementoMenu[]> {
  const menu = await leer<{ clave: string; elementos: ElementoMenu[] }>(
    `/api/contenido/menus/${encodeURIComponent(clave)}`,
    etiquetas.menu(clave),
  );
  return menu?.elementos ?? [];
}
