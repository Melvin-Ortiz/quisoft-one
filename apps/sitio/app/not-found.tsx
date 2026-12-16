/** 404 global (fuera de las páginas por bloques). No lee la API. */
export default function NoEncontrada() {
  return (
    <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
      <h1>No encontramos esta página.</h1>
      <p style={{ marginTop: "1rem" }}>
        <a href="/">Volver al inicio</a>
      </p>
    </main>
  );
}
