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

/**
 * Imagen optimizada en varios tamaños. Para `base = "/marca/isotipo-3d-oscuro"` y `anchos = [480, 800]`
 * el sitio pide `/marca/isotipo-3d-oscuro-480.avif` y `.webp` (y los de 800). El texto alternativo es obligatorio.
 */
export type ImagenWeb = {
  base: string;
  anchos: number[];
  ancho: number;
  alto: number;
  alt: string;
};

/**
 * Pieza de arte con su código del doc 09 §4 (I01, V01, C01…).
 * Sin `imagen` se pinta un marcador gris con el código; con `pendiente` se muestra una nota
 * de que la pieza definitiva aún no está integrada.
 */
export type Arte = {
  codigo: string;
  descripcion: string;
  imagen?: ImagenWeb;
  pendiente?: boolean;
};

/** Escenario de fondo de una escena, con versión de escritorio y de celular (la Q y el texto van en código encima). */
export type Escenario = {
  codigo: string;
  escritorio: ImagenWeb;
  movil: ImagenWeb;
};

export type BloqueHeroe = {
  tipo: "heroe";
  datos: { rotulo?: string; titular: string; bajada: string; llamados: EnlaceLlamado[]; prueba?: string; arte?: Arte; escenario?: Escenario };
};

export type BloquePrueba = {
  tipo: "prueba";
  datos: { texto: string; cifra?: string; fuente?: string };
};

/** Cifra grande. Con `valor` se anima un contador; con `texto` se muestra tal cual. */
export type Cifra = {
  valor?: number;
  texto?: string;
  unidad?: string;
  etiqueta: string;
};

export type BloquePruebaProducto = {
  tipo: "pruebaProducto";
  datos: {
    rotulo: string;
    titular: string;
    texto: string;
    cifras: Cifra[];
    fuente?: string;
    captura: Arte;
    /** Telón de fondo de la escena (I03). */
    fondo?: Arte;
    enlace?: EnlaceLlamado;
  };
};

export type Publico = {
  etiqueta: string;
  titulo: string;
  texto: string;
  puntos: string[];
  prueba?: string;
  enlace: string;
  llamado: string;
  arte: Arte;
};

export type BloquePublicos = {
  tipo: "publicos";
  datos: { rotulo?: string; titulo: string; bajada?: string; publicos: Publico[] };
};

export type EstadoSistema = "En producción" | "En vivo" | "En desarrollo" | "En diseño";

export type Sistema = {
  nombre: string;
  familia: string;
  estado: EstadoSistema;
  linea: string;
  enlace: string;
  dispositivo: "escritorio" | "navegador" | "celular";
  captura: Arte;
  /** Telón de fondo atmosférico de la escena (I08). */
  fondo?: Arte;
  /** Matiz de la escena, dentro de la paleta: azul, noche o acero. */
  matiz?: "azul" | "noche" | "acero";
};

export type BloqueSistemas = {
  tipo: "sistemas";
  datos: { rotulo?: string; titulo: string; bajada?: string; sistemas: Sistema[]; enlace?: EnlaceLlamado };
};

/** Fila de registro de ejemplo que se dibuja en código sobre la escena de constancia. */
export type RegistroEjemplo = { hora: string; actor: string; accion: string };

export type BloqueConstancia = {
  tipo: "constancia";
  datos: { rotulo?: string; titular: string; texto: string; puntos?: string[]; arte: Arte; registros?: RegistroEjemplo[]; registrosRotulo?: string };
};

export type Paquete = {
  codigo: string;
  nombre: string;
  para: string;
  precio: string;
  entrega: string;
  enlace: string;
};

export type BloquePaquetes = {
  tipo: "paquetes";
  datos: { rotulo?: string; titulo: string; bajada?: string; paquetes: Paquete[]; enlace?: EnlaceLlamado; arte?: Arte };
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
  datos: { titulo: string; texto?: string; boton: { texto: string; enlace: string }; arte?: Arte };
};

export type BloqueTexto = {
  tipo: "texto";
  datos: { titulo?: string; parrafos: string[] };
};

export type Bloque =
  | BloqueHeroe
  | BloquePrueba
  | BloquePruebaProducto
  | BloquePublicos
  | BloqueSistemas
  | BloqueConstancia
  | BloquePaquetes
  | BloqueTarjetas
  | BloqueLlamado
  | BloqueTexto;

export type TipoBloque = Bloque["tipo"];

export type Pagina = {
  slug: string;
  titulo: string;
  seo?: { titulo?: string; descripcion?: string; imagen?: string };
  bloques: Bloque[];
};
