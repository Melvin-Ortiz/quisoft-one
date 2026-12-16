using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace QuisoftOne.Compartido.Salida;

/// <summary>
/// Servicio en segundo plano que lee la tabla de salida de un módulo y despacha cada mensaje.
/// Usa FOR UPDATE SKIP LOCKED para que varias instancias no tomen el mismo mensaje.
/// Reintenta con espera creciente; tras 10 intentos el mensaje queda con su error para revisión.
/// </summary>
public sealed class ProcesadorSalida<TContexto>(
    IServiceScopeFactory alcances,
    TimeProvider reloj,
    ILogger<ProcesadorSalida<TContexto>> log) : BackgroundService
    where TContexto : DbContext, IConSalida
{
    private static readonly TimeSpan Pausa = TimeSpan.FromSeconds(1);
    private const int MaxIntentos = 10;
    private const int Lote = 20;

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            var procesados = 0;
            try
            {
                procesados = await ProcesarLote(ct);
            }
            catch (Exception ex) when (!ct.IsCancellationRequested)
            {
                log.LogError(ex, "Falló la lectura de la tabla de salida de {Contexto}", typeof(TContexto).Name);
            }

            if (procesados == 0)
            {
                try { await Task.Delay(Pausa, reloj, ct); }
                catch (OperationCanceledException) { return; }
            }
        }
    }

    public async Task<int> ProcesarLote(CancellationToken ct)
    {
        using var alcance = alcances.CreateScope();
        var db = alcance.ServiceProvider.GetRequiredService<TContexto>();
        var manejadores = alcance.ServiceProvider.GetServices<IManejadorSalida>().ToDictionary(m => m.Tipo);

        var tabla = db.Model.FindEntityType(typeof(MensajeSalida))!;
        var nombre = $"\"{tabla.GetSchema()}\".\"{tabla.GetTableName()}\"";
        var ahora = reloj.GetUtcNow();

        await using var tx = await db.Database.BeginTransactionAsync(ct);
#pragma warning disable EF1002, EF1003 // El nombre de la tabla sale del modelo, no de datos externos.
        var mensajes = await db.Salida
            .FromSqlRaw(
                $"SELECT * FROM {nombre} WHERE procesado_en IS NULL AND disponible_en <= {{0}} AND intentos < {MaxIntentos} " +
                $"ORDER BY disponible_en LIMIT {Lote} FOR UPDATE SKIP LOCKED", ahora)
            .ToListAsync(ct);
#pragma warning restore EF1002, EF1003

        foreach (var m in mensajes)
        {
            try
            {
                if (!manejadores.TryGetValue(m.Tipo, out var manejador))
                    throw new InvalidOperationException($"No hay manejador para «{m.Tipo}».");
                await manejador.Manejar(m.Datos, ct);
                m.ProcesadoEn = reloj.GetUtcNow();
                m.UltimoError = null;
            }
            catch (Exception ex) when (!ct.IsCancellationRequested)
            {
                m.Intentos++;
                m.UltimoError = ex.Message.Length > 2000 ? ex.Message[..2000] : ex.Message;
                m.DisponibleEn = reloj.GetUtcNow().AddSeconds(Math.Pow(2, m.Intentos));
                log.LogWarning(ex, "Mensaje {Id} ({Tipo}) falló, intento {Intentos}", m.Id, m.Tipo, m.Intentos);
            }
        }

        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return mensajes.Count;
    }
}
