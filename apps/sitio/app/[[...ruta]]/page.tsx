import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bloques } from "@quisoft/ui";
import { obtenerPagina } from "@/lib/api";

type Props = { params: Promise<{ ruta?: string[] }> };

/**
 * Toda página del sitio sale de la API por su dirección: "/" es "inicio", "/empresa" es "empresa".
 * Ninguna se genera al construir: se genera en la primera visita, queda guardada
 * y se regenera cuando la API avisa que se publicó un cambio.
 */
export async function generateStaticParams() {
  return [];
}

function slugDe(ruta?: string[]) {
  return ruta && ruta.length > 0 ? ruta.join("/") : "inicio";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = await obtenerPagina(slugDe((await params).ruta));
  if (!pagina) return {};
  return {
    title: pagina.seo?.titulo ? { absolute: pagina.seo.titulo } : pagina.titulo,
    description: pagina.seo?.descripcion,
    openGraph: pagina.seo?.imagen ? { images: [pagina.seo.imagen] } : undefined,
  };
}

export default async function PaginaPorBloques({ params }: Props) {
  const pagina = await obtenerPagina(slugDe((await params).ruta));
  if (!pagina) notFound();
  return <Bloques bloques={pagina.bloques} />;
}
