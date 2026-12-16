using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;

namespace QuisoftOne.Compartido.Datos;

public static class ExtensionesModelo
{
    /// <summary>Oculta lo marcado como borrado en todas las entidades que heredan de <see cref="Registro"/>.</summary>
    public static void OcultarBorrados(this ModelBuilder modelo)
    {
        foreach (var tipo in modelo.Model.GetEntityTypes().Where(t => typeof(Registro).IsAssignableFrom(t.ClrType)))
        {
            var p = Expression.Parameter(tipo.ClrType, "r");
            var filtro = Expression.Lambda(
                Expression.Equal(
                    Expression.Property(p, nameof(Registro.EliminadoEn)),
                    Expression.Constant(null, typeof(DateTimeOffset?))),
                p);
            modelo.Entity(tipo.ClrType).HasQueryFilter(filtro);
        }
    }
}
