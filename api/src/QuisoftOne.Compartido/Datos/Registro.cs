namespace QuisoftOne.Compartido.Datos;

/// <summary>
/// Base de toda entidad: fecha y autor de creación y cambio, y borrado lógico
/// (doc 06 §10: «todo registro lleva fecha y autor; nada se borra de verdad, se marca»).
/// </summary>
public abstract class Registro
{
    public Guid Id { get; set; } = Guid.CreateVersion7();
    public DateTimeOffset CreadoEn { get; set; }
    public string CreadoPor { get; set; } = "";
    public DateTimeOffset ActualizadoEn { get; set; }
    public string ActualizadoPor { get; set; } = "";
    public DateTimeOffset? EliminadoEn { get; set; }
    public string? EliminadoPor { get; set; }
}
