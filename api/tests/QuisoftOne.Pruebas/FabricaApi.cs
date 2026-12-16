using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Testcontainers.PostgreSql;

namespace QuisoftOne.Pruebas;

/// <summary>
/// Levanta la API contra un PostgreSQL real en contenedor (doc 08: pruebas de integración contra PostgreSQL real).
/// </summary>
public sealed class FabricaApi : WebApplicationFactory<Program>, IAsyncLifetime
{
    public const string Clave = "clave-de-prueba";

    private readonly PostgreSqlContainer _pg = new PostgreSqlBuilder("postgres:16-alpine").Build();

    public async Task InitializeAsync() => await _pg.StartAsync();

    public new async Task DisposeAsync()
    {
        await base.DisposeAsync();
        await _pg.DisposeAsync();
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Pruebas");
        builder.UseSetting("ConnectionStrings:Principal", _pg.GetConnectionString());
        builder.UseSetting("BaseDatos:PrepararAlIniciar", "true");
        builder.UseSetting("BaseDatos:CargarSemilla", "true");
        builder.UseSetting("Panel:ClaveInterna", Clave);
        builder.UseSetting("Sitio:Url", "");
    }

    public HttpClient ClientePanel()
    {
        var c = CreateClient();
        c.DefaultRequestHeaders.Add("x-clave-panel", Clave);
        return c;
    }
}
