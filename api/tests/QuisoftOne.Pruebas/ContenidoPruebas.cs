using System.Net;
using System.Net.Http.Json;
using System.Text.Json.Nodes;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using QuisoftOne.Compartido.Salida;
using QuisoftOne.Contenido.Datos;
using QuisoftOne.Contenido.Sitio;

namespace QuisoftOne.Pruebas;

public sealed class ContenidoPruebas(FabricaApi api) : IClassFixture<FabricaApi>
{
    [Fact]
    public async Task Inicio_publicado_sale_de_la_semilla()
    {
        var pagina = await api.CreateClient().GetFromJsonAsync<JsonObject>("/api/contenido/paginas/inicio");

        Assert.NotNull(pagina);
        Assert.Equal("inicio", pagina["slug"]!.GetValue<string>());
        var bloques = pagina["bloques"]!.AsArray();
        Assert.Equal("heroe", bloques[0]!["tipo"]!.GetValue<string>());
        Assert.Equal("Lo que construimos funciona y se queda funcionando.", bloques[0]!["datos"]!["titular"]!.GetValue<string>());
    }

    [Fact]
    public async Task Menu_principal_existe()
    {
        var menu = await api.CreateClient().GetFromJsonAsync<JsonObject>("/api/contenido/menus/principal");
        Assert.True(menu!["elementos"]!.AsArray().Count > 0);
    }

    [Fact]
    public async Task Pagina_inexistente_da_404()
    {
        var r = await api.CreateClient().GetAsync("/api/contenido/paginas/no-existe");
        Assert.Equal(HttpStatusCode.NotFound, r.StatusCode);
    }

    [Fact]
    public async Task Cambios_sin_clave_del_panel_se_rechazan()
    {
        var r = await api.CreateClient().PostAsync("/api/contenido/paginas/inicio/publicar", null);
        Assert.Equal(HttpStatusCode.Unauthorized, r.StatusCode);
    }

    [Fact]
    public async Task Borrador_no_se_ve_hasta_publicar_y_publicar_deja_aviso_al_sitio()
    {
        var panel = api.ClientePanel();
        var publico = api.CreateClient();
        const string slug = "prueba-publicar";

        var borrador = new JsonObject
        {
            ["titulo"] = "Prueba",
            ["bloques"] = new JsonArray(new JsonObject
            {
                ["tipo"] = "texto",
                ["datos"] = new JsonObject { ["parrafos"] = new JsonArray("Versión 1") },
            }),
        };
        (await panel.PutAsJsonAsync($"/api/contenido/paginas/{slug}/borrador", borrador)).EnsureSuccessStatusCode();

        // Solo borrador: el sitio no la ve.
        Assert.Equal(HttpStatusCode.NotFound, (await publico.GetAsync($"/api/contenido/paginas/{slug}")).StatusCode);

        (await panel.PostAsync($"/api/contenido/paginas/{slug}/publicar", null)).EnsureSuccessStatusCode();
        var visible = await publico.GetFromJsonAsync<JsonObject>($"/api/contenido/paginas/{slug}");
        Assert.Equal("Versión 1", visible!["bloques"]![0]!["datos"]!["parrafos"]![0]!.GetValue<string>());

        // Un cambio nuevo queda en borrador y lo publicado sigue igual.
        borrador["bloques"]![0]!["datos"]!["parrafos"] = new JsonArray("Versión 2");
        (await panel.PutAsJsonAsync($"/api/contenido/paginas/{slug}/borrador", borrador)).EnsureSuccessStatusCode();
        visible = await publico.GetFromJsonAsync<JsonObject>($"/api/contenido/paginas/{slug}");
        Assert.Equal("Versión 1", visible!["bloques"]![0]!["datos"]!["parrafos"]![0]!.GetValue<string>());

        var lista = await panel.GetFromJsonAsync<JsonArray>("/api/contenido/paginas");
        var fila = lista!.Single(p => p!["slug"]!.GetValue<string>() == slug)!;
        Assert.Equal("ConCambios", fila["estado"]!.GetValue<string>());

        // La publicación dejó un aviso al sitio en la tabla de salida, con su etiqueta.
        using var alcance = api.Services.CreateScope();
        var db = alcance.ServiceProvider.GetRequiredService<ContenidoDb>();
        var aviso = await db.Salida.AsNoTracking()
            .Where(m => m.Tipo == RegenerarSitio.TipoMensaje)
            .OrderByDescending(m => m.CreadoEn)
            .FirstAsync();
        Assert.Contains(EtiquetasSitio.Pagina(slug), aviso.Datos);
    }

    [Fact]
    public async Task Borrador_con_bloque_desconocido_se_rechaza()
    {
        var malo = new JsonObject
        {
            ["titulo"] = "Mala",
            ["bloques"] = new JsonArray(new JsonObject { ["tipo"] = "inventado", ["datos"] = new JsonObject() }),
        };
        var r = await api.ClientePanel().PutAsJsonAsync("/api/contenido/paginas/mala/borrador", malo);
        Assert.Equal(HttpStatusCode.BadRequest, r.StatusCode);
    }

    [Fact]
    public async Task Registro_lleva_fecha_y_autor_y_el_borrado_solo_marca()
    {
        using var alcance = api.Services.CreateScope();
        var db = alcance.ServiceProvider.GetRequiredService<ContenidoDb>();
        var menu = new Menu { Clave = "temporal", Elementos = "[]" };
        db.Menus.Add(menu);
        await db.SaveChangesAsync();
        Assert.Equal("sistema", menu.CreadoPor);
        Assert.NotEqual(default, menu.CreadoEn);

        db.Menus.Remove(menu);
        await db.SaveChangesAsync();

        Assert.False(await db.Menus.AnyAsync(m => m.Clave == "temporal"));
        var marcado = await db.Menus.IgnoreQueryFilters().SingleAsync(m => m.Clave == "temporal");
        Assert.NotNull(marcado.EliminadoEn);
    }

    [Fact]
    public async Task Procesador_de_salida_marca_los_avisos_como_procesados()
    {
        using (var alcance = api.Services.CreateScope())
        {
            var db = alcance.ServiceProvider.GetRequiredService<ContenidoDb>();
            db.Encolar(RegenerarSitio.TipoMensaje, RegenerarSitio.Datos("pagina:x"), DateTimeOffset.UtcNow);
            await db.SaveChangesAsync();
        }

        var procesador = api.Services.GetRequiredService<ProcesadorSalida<ContenidoDb>>();
        await procesador.ProcesarLote(CancellationToken.None);

        using var otro = api.Services.CreateScope();
        var pendientes = await otro.ServiceProvider.GetRequiredService<ContenidoDb>()
            .Salida.CountAsync(m => m.ProcesadoEn == null);
        Assert.Equal(0, pendientes);
    }
}
