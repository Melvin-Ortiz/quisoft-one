import { revalidatePath } from "next/cache";
import { api, type ResumenPagina } from "@/lib/api";

export const metadata = { title: "Páginas" };

async function publicar(datos: FormData) {
  "use server";
  const slug = String(datos.get("slug"));
  await api(`/api/contenido/paginas/${encodeURIComponent(slug)}/publicar`, { method: "POST" });
  revalidatePath("/paginas");
}

const nombresEstado: Record<ResumenPagina["estado"], string> = {
  Borrador: "Borrador",
  Publicada: "Publicada",
  ConCambios: "Con cambios sin publicar",
};

export default async function Paginas() {
  const paginas = await api<ResumenPagina[]>("/api/contenido/paginas");
  return (
    <>
      <h1>Páginas</h1>
      <table>
        <thead>
          <tr>
            <th>Página</th>
            <th>Dirección</th>
            <th>Estado</th>
            <th>Publicada</th>
            <th><span className="solo-lectores">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          {paginas.map((p) => (
            <tr key={p.slug}>
              <td>{p.titulo}</td>
              <td>/{p.slug === "inicio" ? "" : p.slug}</td>
              <td className="estado">{nombresEstado[p.estado]}</td>
              <td>{p.publicadaEn ? new Date(p.publicadaEn).toLocaleString("es-DO") : "Nunca"}</td>
              <td>
                <form action={publicar}>
                  <input type="hidden" name="slug" value={p.slug} />
                  <button type="submit">Publicar</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
