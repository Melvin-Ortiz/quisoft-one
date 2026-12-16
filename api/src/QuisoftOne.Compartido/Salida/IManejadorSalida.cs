namespace QuisoftOne.Compartido.Salida;

/// <summary>Procesa un tipo de mensaje de salida. Debe ser idempotente: puede repetirse.</summary>
public interface IManejadorSalida
{
    string Tipo { get; }
    Task Manejar(string datos, CancellationToken ct);
}
