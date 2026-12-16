namespace QuisoftOne.Compartido.Datos;

/// <summary>Quién hace el cambio. En la etapa 2 lo llena Identidad con la sesión.</summary>
public interface IUsuarioActual
{
    string Id { get; }
}

public sealed class UsuarioSistema : IUsuarioActual
{
    public string Id => "sistema";
}
