using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace QuisoftOne.Compartido.Datos;

public static class ConfiguracionBaseDatos
{
    public const string NombreCadena = "Principal";

    /// <summary>
    /// Registra el contexto de un módulo: su propio esquema, su propia tabla de migraciones,
    /// nombres en snake_case y el interceptor de registro.
    /// </summary>
    public static IServiceCollection AgregarBaseDatosModulo<TContexto>(
        this IServiceCollection servicios, IConfiguration configuracion, string esquema)
        where TContexto : DbContext
    {
        var cadena = configuracion.GetConnectionString(NombreCadena)
            ?? throw new InvalidOperationException($"Falta la cadena de conexión «{NombreCadena}».");

        servicios.AddDbContext<TContexto>((sp, opciones) => Configurar(opciones, cadena, esquema)
            .AddInterceptors(sp.GetRequiredService<InterceptorRegistro>()));
        return servicios;
    }

    public static DbContextOptionsBuilder Configurar(DbContextOptionsBuilder opciones, string cadena, string esquema) =>
        opciones
            .UseNpgsql(cadena, npg => npg.MigrationsHistoryTable("__migraciones", esquema))
            .UseSnakeCaseNamingConvention();
}
