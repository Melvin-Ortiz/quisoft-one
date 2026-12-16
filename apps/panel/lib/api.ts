import "server-only";

const API_URL = process.env.API_URL ?? "http://localhost:5080";

export type ResumenPagina = {
  slug: string;
  titulo: string;
  estado: "Borrador" | "Publicada" | "ConCambios";
  actualizadaEn: string;
  publicadaEn: string | null;
};

/** El panel siempre lee datos frescos: nada de caché aquí. */
export async function api<T>(ruta: string, init?: RequestInit): Promise<T> {
  const encabezados = new Headers(init?.headers);
  // Hasta la etapa 2 (Identidad), los cambios se autorizan con una clave interna que solo tiene el panel.
  encabezados.set("x-clave-panel", process.env.PANEL_CLAVE_INTERNA ?? "");
  const r = await fetch(`${API_URL}${ruta}`, { ...init, headers: encabezados, cache: "no-store" });
  if (!r.ok) throw new Error(`La API respondió ${r.status} en ${ruta}`);
  return (await r.json()) as T;
}
