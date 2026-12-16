import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

/**
 * La API llama aquí al publicar en el panel. Recibe las etiquetas a regenerar.
 * `expire: 0` hace que la siguiente visita ya vea lo publicado (sin servir lo viejo).
 */
export async function POST(solicitud: Request) {
  const secreto = process.env.REVALIDAR_SECRETO;
  const recibido = solicitud.headers.get("x-secreto-revalidar") ?? "";
  if (!secreto || !iguales(secreto, recibido)) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const cuerpo = (await solicitud.json().catch(() => null)) as { etiquetas?: unknown } | null;
  const lista = Array.isArray(cuerpo?.etiquetas)
    ? cuerpo.etiquetas.filter((e): e is string => typeof e === "string" && e.length <= 256)
    : [];
  if (lista.length === 0) {
    return Response.json({ error: "Faltan etiquetas" }, { status: 400 });
  }

  for (const etiqueta of lista) revalidateTag(etiqueta, { expire: 0 });
  return Response.json({ regeneradas: lista });
}

function iguales(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
