/**
 * Contrato de los bloques de página.
 * La API guarda cada página como una lista de bloques; el sitio los pinta y el panel los edita.
 * Agregar un tipo de bloque nuevo es código; usarlo, moverlo y llenarlo es contenido.
 */

export type EnlaceLlamado = {
  texto: string;
  enlace: string;
  estilo?: "principal" | "secundario";
};

export type BloqueHeroe = {
  tipo: "heroe";
  datos: { titular: string; bajada: string; llamados: EnlaceLlamado[] };
};

export type BloquePrueba = {
  tipo: "prueba";
  datos: { texto: string; cifra?: string; fuente?: string };
};

export type Tarjeta = {
  etiqueta?: string;
  titulo: string;
  texto: string;
  enlace?: string;
  llamado?: string;
};

export type BloqueTarjetas = {
  tipo: "tarjetas";
  datos: { titulo?: string; tarjetas: Tarjeta[] };
};

export type BloqueLlamado = {
  tipo: "llamado";
  datos: { titulo: string; texto?: string; boton: { texto: string; enlace: string } };
};

export type BloqueTexto = {
  tipo: "texto";
  datos: { titulo?: string; parrafos: string[] };
};

export type Bloque = BloqueHeroe | BloquePrueba | BloqueTarjetas | BloqueLlamado | BloqueTexto;

export type TipoBloque = Bloque["tipo"];

export type Pagina = {
  slug: string;
  titulo: string;
  seo?: { titulo?: string; descripcion?: string; imagen?: string };
  bloques: Bloque[];
};
