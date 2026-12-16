using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using QuisoftOne.Compartido.Datos;

namespace QuisoftOne.Contenido.Datos;

/// <summary>Solo para `dotnet ef migrations add`. No se usa al correr.</summary>
internal sealed class FabricaDisenio : IDesignTimeDbContextFactory<ContenidoDb>
{
    public ContenidoDb CreateDbContext(string[] args)
    {
        var opciones = new DbContextOptionsBuilder<ContenidoDb>();
        ConfiguracionBaseDatos.Configurar(opciones, "Host=localhost;Database=quisoft_disenio", ContenidoDb.Esquema);
        return new ContenidoDb(opciones.Options);
    }
}
