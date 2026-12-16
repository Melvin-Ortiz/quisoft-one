using System.Security.Cryptography;
using System.Text;
using QuisoftOne.Compartido.Datos;
using QuisoftOne.Compartido.Modulos;
using QuisoftOne.Contenido;
using QuisoftOne.Contenido.Datos;

var builder = WebApplication.CreateBuilder(args);

// Módulos del monolito. Cada etapa suma los suyos (Identidad y Auditoría en la etapa 2).
IModulo[] modulos = [new ModuloContenido()];

builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddScoped<IUsuarioActual, UsuarioSistema>();
builder.Services.AddScoped<InterceptorRegistro>();
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks().AddDbContextCheck<ContenidoDb>("postgres");

foreach (var m in modulos) m.Registrar(builder.Services, builder.Configuration);

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();

// Hasta que llegue Identidad (etapa 2), todo cambio exige la clave interna que solo tiene el panel.
var claveInterna = app.Configuration["Panel:ClaveInterna"];
app.Use(async (ctx, siguiente) =>
{
    var esCambio = !HttpMethods.IsGet(ctx.Request.Method) && !HttpMethods.IsHead(ctx.Request.Method);
    if (esCambio && ctx.Request.Path.StartsWithSegments("/api") && !ClaveValida(claveInterna, ctx.Request.Headers["x-clave-panel"]))
    {
        ctx.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return;
    }
    await siguiente(ctx);
});

if (app.Environment.IsDevelopment()) app.MapOpenApi();
app.MapHealthChecks("/salud");
foreach (var m in modulos) m.MapearRutas(app);

// Migraciones al arrancar solo donde se permite (desarrollo y pruebas).
// En producción se aplican en el despliegue, antes de cambiar de versión.
if (app.Configuration.GetValue<bool>("BaseDatos:PrepararAlIniciar"))
{
    var semilla = app.Configuration.GetValue<bool>("BaseDatos:CargarSemilla");
    foreach (var m in modulos) await m.Preparar(app.Services, semilla, CancellationToken.None);
}

app.Run();

static bool ClaveValida(string? esperada, string? recibida) =>
    !string.IsNullOrEmpty(esperada) && recibida is not null &&
    CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(esperada), Encoding.UTF8.GetBytes(recibida));

public partial class Program;
