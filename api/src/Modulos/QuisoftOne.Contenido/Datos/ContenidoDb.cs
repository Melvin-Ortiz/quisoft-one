using Microsoft.EntityFrameworkCore;
using QuisoftOne.Compartido.Datos;
using QuisoftOne.Compartido.Salida;

namespace QuisoftOne.Contenido.Datos;

public sealed class ContenidoDb(DbContextOptions<ContenidoDb> opciones) : DbContext(opciones), IConSalida
{
    public const string Esquema = "contenido";

    public DbSet<Pagina> Paginas => Set<Pagina>();
    public DbSet<Menu> Menus => Set<Menu>();
    public DbSet<MensajeSalida> Salida => Set<MensajeSalida>();

    protected override void OnModelCreating(ModelBuilder modelo)
    {
        modelo.HasDefaultSchema(Esquema);

        modelo.Entity<Pagina>(e =>
        {
            e.ToTable("paginas");
            e.Property(p => p.Slug).HasMaxLength(200);
            e.HasIndex(p => p.Slug).IsUnique().HasFilter("eliminado_en IS NULL");
            e.Property(p => p.Borrador).HasColumnType("jsonb");
            e.Property(p => p.Publicado).HasColumnType("jsonb");
        });

        modelo.Entity<Menu>(e =>
        {
            e.ToTable("menus");
            e.Property(m => m.Clave).HasMaxLength(60);
            e.HasIndex(m => m.Clave).IsUnique().HasFilter("eliminado_en IS NULL");
            e.Property(m => m.Elementos).HasColumnType("jsonb");
        });

        modelo.ConfigurarSalida();
        modelo.OcultarBorrados();
    }
}
