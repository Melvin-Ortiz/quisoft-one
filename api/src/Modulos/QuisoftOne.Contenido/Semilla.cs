using System.Text.Json.Nodes;
using Microsoft.EntityFrameworkCore;
using QuisoftOne.Contenido.Datos;

namespace QuisoftOne.Contenido;

/// <summary>
/// Carga el contenido inicial (contenido/semilla/*.json) si la base está vacía.
/// Solo desarrollo y pruebas: en producción el contenido se carga desde el panel.
/// </summary>
internal static class Semilla
{
    public static async Task Cargar(ContenidoDb db, CancellationToken ct)
    {
        var carpeta = Path.Combine(AppContext.BaseDirectory, "semilla");
        if (!Directory.Exists(carpeta)) return;

        var inicio = Path.Combine(carpeta, "inicio.json");
        if (File.Exists(inicio) && !await db.Paginas.IgnoreQueryFilters().AnyAsync(p => p.Slug == "inicio", ct))
        {
            var nodo = JsonNode.Parse(await File.ReadAllTextAsync(inicio, ct))!.AsObject();
            nodo.Remove("slug");
            var json = nodo.ToJsonString();
            db.Paginas.Add(new Pagina { Slug = "inicio", Borrador = json, Publicado = json, PublicadaEn = DateTimeOffset.UtcNow, PublicadaPor = "semilla" });
        }

        var menus = Path.Combine(carpeta, "menus.json");
        if (File.Exists(menus) && !await db.Menus.IgnoreQueryFilters().AnyAsync(ct))
        {
            foreach (var m in JsonNode.Parse(await File.ReadAllTextAsync(menus, ct))!.AsArray())
                db.Menus.Add(new Menu { Clave = m!["clave"]!.GetValue<string>(), Elementos = m["elementos"]!.ToJsonString() });
        }

        await db.SaveChangesAsync(ct);
    }
}
