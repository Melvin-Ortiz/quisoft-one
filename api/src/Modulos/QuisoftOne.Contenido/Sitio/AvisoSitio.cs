using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using QuisoftOne.Compartido.Salida;

namespace QuisoftOne.Contenido.Sitio;

public sealed class OpcionesSitio
{
    public const string Seccion = "Sitio";

    /// <summary>Dirección del sitio público. Vacía: no se avisa (pruebas).</summary>
    public string? Url { get; set; }

    public string? SecretoRevalidar { get; set; }
}

/// <summary>Etiquetas de caché del sitio. Deben coincidir con apps/sitio/lib/api.ts.</summary>
public static class EtiquetasSitio
{
    public static string Pagina(string slug) => $"pagina:{slug}";
    public static string Menu(string clave) => $"menu:{clave}";
}

/// <summary>
/// Manejador de salida: pide al sitio que regenere las etiquetas indicadas.
/// Es idempotente; regenerar dos veces no hace daño.
/// </summary>
public sealed class RegenerarSitio(HttpClient http, IOptions<OpcionesSitio> opciones, ILogger<RegenerarSitio> log)
    : IManejadorSalida
{
    public const string TipoMensaje = "contenido.regenerar-sitio";

    public string Tipo => TipoMensaje;

    public static string Datos(params string[] etiquetas) =>
        JsonSerializer.Serialize(new { etiquetas }, ContenidoPagina.Json);

    public async Task Manejar(string datos, CancellationToken ct)
    {
        var o = opciones.Value;
        if (string.IsNullOrWhiteSpace(o.Url))
        {
            log.LogInformation("Sitio:Url vacío; no se avisa al sitio ({Datos})", datos);
            return;
        }

        using var cuerpo = JsonDocument.Parse(datos);
        using var solicitud = new HttpRequestMessage(HttpMethod.Post, new Uri(new Uri(o.Url), "/api/revalidar"))
        {
            Content = JsonContent.Create(cuerpo.RootElement),
        };
        solicitud.Headers.Add("x-secreto-revalidar", o.SecretoRevalidar ?? "");

        using var respuesta = await http.SendAsync(solicitud, ct);
        respuesta.EnsureSuccessStatusCode();
    }
}
