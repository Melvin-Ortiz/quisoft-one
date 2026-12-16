using QuisoftOne.Compartido.Datos;

namespace QuisoftOne.Contenido.Datos;

/// <summary>Menú del sitio por clave (principal, llamado, pie).</summary>
public sealed class Menu : Registro
{
    public string Clave { get; set; } = "";

    /// <summary>JSON: lista de { texto, enlace }.</summary>
    public string Elementos { get; set; } = "[]";
}
