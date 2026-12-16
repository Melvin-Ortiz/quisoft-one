using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace QuisoftOne.Compartido.Modulos;

/// <summary>
/// Contrato de un módulo del monolito. Cada módulo es dueño de sus datos (su propio esquema)
/// y solo se comunica con otros por interfaces o mensajes, nunca leyendo sus tablas.
/// </summary>
public interface IModulo
{
    /// <summary>Nombre corto; también es el nombre de su esquema en PostgreSQL.</summary>
    string Nombre { get; }

    void Registrar(IServiceCollection servicios, IConfiguration configuracion);

    void MapearRutas(IEndpointRouteBuilder rutas);

    /// <summary>Aplica migraciones y carga datos semilla. Solo en desarrollo y pruebas.</summary>
    Task Preparar(IServiceProvider servicios, bool cargarSemilla, CancellationToken ct);
}
