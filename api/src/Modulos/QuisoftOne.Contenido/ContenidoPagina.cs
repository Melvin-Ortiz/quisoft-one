using System.Text.Json;
using System.Text.Json.Nodes;

namespace QuisoftOne.Contenido;

/// <summary>
/// Validación del JSON de una página. Los tipos de bloque los define el sistema de diseño
/// (packages/ui/src/bloques/tipos.ts); aquí se exige la forma general.
/// </summary>
public static class ContenidoPagina
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    public static readonly HashSet<string> TiposBloque = ["heroe", "prueba", "tarjetas", "llamado", "texto"];

    public static List<string> Validar(JsonObject pagina)
    {
        var errores = new List<string>();
        if (pagina["titulo"] is not JsonValue titulo || titulo.GetValueKind() != JsonValueKind.String ||
            string.IsNullOrWhiteSpace(titulo.GetValue<string>()))
            errores.Add("Falta «titulo».");

        if (pagina["bloques"] is not JsonArray bloques)
        {
            errores.Add("Falta «bloques» (lista).");
            return errores;
        }

        for (var i = 0; i < bloques.Count; i++)
        {
            if (bloques[i] is not JsonObject b)
            {
                errores.Add($"El bloque {i + 1} no es un objeto.");
                continue;
            }
            var tipo = b["tipo"]?.GetValueKind() == JsonValueKind.String ? b["tipo"]!.GetValue<string>() : null;
            if (tipo is null || !TiposBloque.Contains(tipo))
                errores.Add($"El bloque {i + 1} tiene un tipo desconocido.");
            if (b["datos"] is not JsonObject)
                errores.Add($"El bloque {i + 1} no tiene «datos».");
        }
        return errores;
    }
}
