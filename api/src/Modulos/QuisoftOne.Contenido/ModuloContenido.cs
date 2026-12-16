using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using QuisoftOne.Compartido.Datos;
using QuisoftOne.Compartido.Modulos;
using QuisoftOne.Compartido.Salida;
using QuisoftOne.Contenido.Datos;
using QuisoftOne.Contenido.Sitio;

namespace QuisoftOne.Contenido;

public sealed class ModuloContenido : IModulo
{
    public string Nombre => ContenidoDb.Esquema;

    public void Registrar(IServiceCollection servicios, IConfiguration configuracion)
    {
        servicios.AgregarBaseDatosModulo<ContenidoDb>(configuracion, ContenidoDb.Esquema);
        servicios.Configure<OpcionesSitio>(configuracion.GetSection(OpcionesSitio.Seccion));
        servicios.AddHttpClient<RegenerarSitio>(c => c.Timeout = TimeSpan.FromSeconds(10));
        servicios.AddScoped<IManejadorSalida>(sp => sp.GetRequiredService<RegenerarSitio>());
        servicios.AddSingleton<ProcesadorSalida<ContenidoDb>>();
        servicios.AddHostedService(sp => sp.GetRequiredService<ProcesadorSalida<ContenidoDb>>());
    }

    public void MapearRutas(IEndpointRouteBuilder rutas)
    {
        var g = rutas.MapGroup("/api/contenido").WithTags("Contenido");

        // Lectura pública (la usa el sitio).
        g.MapGet("/paginas/{slug}", async (string slug, ContenidoDb db, CancellationToken ct) =>
        {
            var publicado = await db.Paginas.AsNoTracking()
                .Where(p => p.Slug == slug && p.Publicado != null)
                .Select(p => p.Publicado)
                .FirstOrDefaultAsync(ct);
            return publicado is null
                ? Results.NotFound()
                : Results.Text(ConSlug(publicado, slug), "application/json; charset=utf-8");
        });

        g.MapGet("/menus/{clave}", async (string clave, ContenidoDb db, CancellationToken ct) =>
        {
            var menu = await db.Menus.AsNoTracking().FirstOrDefaultAsync(m => m.Clave == clave, ct);
            return menu is null
                ? Results.NotFound()
                : Results.Text($"{{\"clave\":{JsonSerializer.Serialize(clave)},\"elementos\":{menu.Elementos}}}",
                    "application/json; charset=utf-8");
        });

        // Panel. En la etapa 2 estas rutas exigen sesión con rol; hoy las cuida la clave interna.
        g.MapGet("/paginas", async (ContenidoDb db, CancellationToken ct) =>
        {
            var paginas = await db.Paginas.AsNoTracking().OrderBy(p => p.Slug).ToListAsync(ct);
            return paginas.Select(p => new
            {
                p.Slug,
                Titulo = LeerTitulo(p.Borrador) ?? p.Slug,
                Estado = Estado(p).ToString(),
                p.ActualizadoEn,
                p.PublicadaEn,
            });
        });

        g.MapGet("/paginas/{slug}/borrador", async (string slug, ContenidoDb db, CancellationToken ct) =>
        {
            var p = await db.Paginas.AsNoTracking().FirstOrDefaultAsync(x => x.Slug == slug, ct);
            return p is null ? Results.NotFound() : Results.Text(ConSlug(p.Borrador, slug), "application/json; charset=utf-8");
        });

        g.MapPut("/paginas/{slug}/borrador", async (string slug, JsonObject cuerpo, ContenidoDb db, CancellationToken ct) =>
        {
            if (!SlugValido(slug)) return Results.ValidationProblem(new Dictionary<string, string[]> { ["slug"] = ["Dirección no válida."] });
            var errores = ContenidoPagina.Validar(cuerpo);
            if (errores.Count > 0) return Results.ValidationProblem(new Dictionary<string, string[]> { ["pagina"] = [.. errores] });

            cuerpo.Remove("slug");
            var p = await db.Paginas.FirstOrDefaultAsync(x => x.Slug == slug, ct);
            if (p is null) db.Paginas.Add(p = new Pagina { Slug = slug });
            p.Borrador = cuerpo.ToJsonString();
            await db.SaveChangesAsync(ct);
            return Results.Ok(new { p.Slug, Estado = Estado(p).ToString() });
        });

        g.MapPost("/paginas/{slug}/publicar", async (string slug, ContenidoDb db, IUsuarioActual usuario, TimeProvider reloj, CancellationToken ct) =>
        {
            var p = await db.Paginas.FirstOrDefaultAsync(x => x.Slug == slug, ct);
            if (p is null) return Results.NotFound();

            var ahora = reloj.GetUtcNow();
            p.Publicado = p.Borrador;
            p.PublicadaEn = ahora;
            p.PublicadaPor = usuario.Id;
            // El aviso al sitio se guarda en la misma transacción que el cambio.
            db.Encolar(RegenerarSitio.TipoMensaje, RegenerarSitio.Datos(EtiquetasSitio.Pagina(slug)), ahora);
            await db.SaveChangesAsync(ct);
            return Results.Ok(new { p.Slug, p.PublicadaEn });
        });
    }

    public async Task Preparar(IServiceProvider servicios, bool cargarSemilla, CancellationToken ct)
    {
        using var alcance = servicios.CreateScope();
        var db = alcance.ServiceProvider.GetRequiredService<ContenidoDb>();
        await db.Database.MigrateAsync(ct);
        if (cargarSemilla) await Semilla.Cargar(db, ct);
    }

    internal static EstadoPagina Estado(Pagina p) =>
        p.Publicado is null ? EstadoPagina.Borrador
        : JsonNode.DeepEquals(JsonNode.Parse(p.Publicado), JsonNode.Parse(p.Borrador)) ? EstadoPagina.Publicada
        : EstadoPagina.ConCambios;

    private static string? LeerTitulo(string json) =>
        JsonNode.Parse(json)?["titulo"]?.GetValueKind() == JsonValueKind.String ? JsonNode.Parse(json)!["titulo"]!.GetValue<string>() : null;

    private static string ConSlug(string json, string slug)
    {
        var nodo = JsonNode.Parse(json)!.AsObject();
        nodo["slug"] = slug;
        return nodo.ToJsonString();
    }

    private static bool SlugValido(string slug) =>
        slug.Length is > 0 and <= 200 && slug.All(c => c is >= 'a' and <= 'z' or >= '0' and <= '9' or '-' or '/');
}
