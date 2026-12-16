using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

namespace QuisoftOne.Compartido.Datos;

/// <summary>
/// Llena fechas y autores al guardar y convierte cada borrado en una marca.
/// Así ningún módulo puede olvidarlo.
/// </summary>
public sealed class InterceptorRegistro(IUsuarioActual usuario, TimeProvider reloj) : SaveChangesInterceptor
{
    public override InterceptionResult<int> SavingChanges(DbContextEventData datos, InterceptionResult<int> resultado)
    {
        Marcar(datos.Context);
        return base.SavingChanges(datos, resultado);
    }

    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData datos, InterceptionResult<int> resultado, CancellationToken ct = default)
    {
        Marcar(datos.Context);
        return base.SavingChangesAsync(datos, resultado, ct);
    }

    private void Marcar(DbContext? contexto)
    {
        if (contexto is null) return;
        var ahora = reloj.GetUtcNow();
        foreach (var entrada in contexto.ChangeTracker.Entries<Registro>())
        {
            switch (entrada.State)
            {
                case EntityState.Added:
                    entrada.Entity.CreadoEn = ahora;
                    entrada.Entity.CreadoPor = usuario.Id;
                    entrada.Entity.ActualizadoEn = ahora;
                    entrada.Entity.ActualizadoPor = usuario.Id;
                    break;
                case EntityState.Modified:
                    entrada.Entity.ActualizadoEn = ahora;
                    entrada.Entity.ActualizadoPor = usuario.Id;
                    break;
                case EntityState.Deleted:
                    entrada.State = EntityState.Modified;
                    entrada.Entity.EliminadoEn = ahora;
                    entrada.Entity.EliminadoPor = usuario.Id;
                    break;
            }
        }
    }
}
