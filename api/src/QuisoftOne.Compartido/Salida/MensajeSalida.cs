using Microsoft.EntityFrameworkCore;

namespace QuisoftOne.Compartido.Salida;

/// <summary>
/// Tabla de salida (outbox). Un cambio y su aviso se guardan en la misma transacción,
/// así el aviso no se pierde si algo falla a mitad (doc 08 §4.1).
/// Cada módulo tiene su propia tabla de salida en su esquema.
/// </summary>
public sealed class MensajeSalida
{
    public Guid Id { get; set; } = Guid.CreateVersion7();
    public string Tipo { get; set; } = "";
    public string Datos { get; set; } = "{}";
    public DateTimeOffset CreadoEn { get; set; }
    public DateTimeOffset DisponibleEn { get; set; }
    public DateTimeOffset? ProcesadoEn { get; set; }
    public int Intentos { get; set; }
    public string? UltimoError { get; set; }
}

public interface IConSalida
{
    DbSet<MensajeSalida> Salida { get; }
}

public static class ExtensionesSalida
{
    public static void ConfigurarSalida(this ModelBuilder modelo)
    {
        modelo.Entity<MensajeSalida>(e =>
        {
            e.ToTable("salida");
            e.Property(m => m.Datos).HasColumnType("jsonb");
            e.Property(m => m.Tipo).HasMaxLength(120);
            e.HasIndex(m => m.DisponibleEn).HasFilter("procesado_en IS NULL");
        });
    }

    /// <summary>Agrega un mensaje; se guarda con el próximo SaveChanges del mismo contexto.</summary>
    public static void Encolar(this IConSalida contexto, string tipo, string datos, DateTimeOffset ahora) =>
        contexto.Salida.Add(new MensajeSalida { Tipo = tipo, Datos = datos, CreadoEn = ahora, DisponibleEn = ahora });
}
