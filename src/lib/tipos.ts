/**
 * Tipos del dominio, compartidos entre `data/`, `lib/` y los componentes.
 * Todo lo que modela el negocio vive acá para que haya una sola definición.
 */

export type Unidad = "g" | "ml" | "u";

export type CategoriaProducto = "miel" | "derivado";

export type Disponibilidad = "disponible" | "por-temporada" | "agotado";

/** Identificadores de floración. Atan un producto a su ficha en `floraciones.ts`. */
export type FloracionId =
  | "algarrobo"
  | "mistol"
  | "tusca"
  | "chanar"
  | "quebracho-blanco"
  | "monte";

export type Presentacion = {
  id: string;
  /** Cantidad numérica; la etiqueta visible se deriva con `formatearPresentacion`. */
  cantidad: number;
  unidad: Unidad;
  /** Precio minorista en pesos argentinos. `null` = se muestra "Consultar". */
  precio: number | null;
  /** Presentación preseleccionada en la card del producto. */
  destacada?: boolean;
};

export type Producto = {
  id: string;
  nombre: string;
  categoria: CategoriaProducto;
  /** Bajada corta para la card (1-2 líneas). */
  resumen: string;
  /** Texto largo para el detalle. */
  descripcion: string;
  presentaciones: Presentacion[];
  foto: string;
  /** Toma complementaria que se ve al desplegar los detalles del producto. */
  fotoSecundaria?: {
    src: string;
    alt: string;
  };
  disponibilidad: Disponibilidad;
  /** Sólo para mieles monoflorales: enlaza con la ficha de floración. */
  floracion?: FloracionId;
  /** Viñetas factuales (composición, tratamiento). Nunca afirmaciones terapéuticas. */
  caracteristicas: string[];
  destacado?: boolean;
};

/** Índice de mes, 0 = enero, 11 = diciembre. */
export type IndiceMes = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export type Floracion = {
  id: FloracionId;
  nombre: string;
  /** Nombre científico de la especie. */
  especie: string;
  /** Meses en que florece, como índices de mes. */
  meses: IndiceMes[];
  /** Color aproximado de la miel, para el swatch. */
  colorMiel: string;
  /** Cómo se ve y a qué sabe, en una frase. */
  perfil: string;
  /** Notas de cata. */
  notas: string[];
  cristalizacion: string;
  foto: string;
  /** Autoría y licencia cuando la foto proviene de una fuente externa. */
  creditoFoto?: {
    autor: string;
    licencia: string;
    url: string;
  };
};

export type PasoProceso = {
  id: string;
  titulo: string;
  descripcion: string;
  /** Detalle que aporta credibilidad: temperaturas, tiempos, controles. */
  detalle: string;
  foto: string;
};

export type PreguntaFrecuente = {
  pregunta: string;
  respuesta: string;
};

export type Foto = {
  src: string;
  alt: string;
  /** Alto relativo para el masonry; evita saltos de layout. */
  ratio: "vertical" | "cuadrado" | "horizontal";
};

/* -------------------------------------------------------------------------- */
/*                                  Carrito                                   */
/* -------------------------------------------------------------------------- */

export type ModoCompra = "minorista" | "mayorista";

/**
 * Una línea del carrito. Guarda una copia del nombre, la presentación y el
 * precio para que el mensaje de WhatsApp se pueda construir sin volver al
 * catálogo. `reconciliarCarrito` refresca esa copia al hidratar desde
 * localStorage, así un catálogo actualizado no deja datos viejos dando vueltas.
 */
export type ItemCarrito = {
  /** `${productoId}::${presentacionId}` — identifica la línea de forma única. */
  clave: string;
  productoId: string;
  presentacionId: string;
  nombre: string;
  presentacion: string;
  precio: number | null;
  cantidad: number;
};

export type EstadoCarrito = {
  items: ItemCarrito[];
  modo: ModoCompra;
};
