using QuisoftOne.Compartido.Datos;

namespace QuisoftOne.Contenido.Datos;

/// <summary>
/// Página armada por bloques. Guarda dos versiones: el borrador que se edita en el panel
/// y lo publicado que ve el sitio. Publicar copia el borrador.
/// </summary>
public sealed class Pagina : Registro
{
    public string Slug { get; set; } = "";

    /// <summary>JSON con título, SEO y bloques (ver <see cref="ContenidoPagina"/>).</summary>
    public string Borrador { get; set; } = "{}";

    public string? Publicado { get; set; }
    public DateTimeOffset? PublicadaEn { get; set; }
    public string? PublicadaPor { get; set; }
}

public enum EstadoPagina
{
    Borrador,
    Publicada,
    ConCambios,
}
