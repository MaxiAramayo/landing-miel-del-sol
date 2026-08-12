/**
 * Constantes de marca y contacto.
 *
 * ⚠️ TODO MARCA — los valores marcados con `PENDIENTE` salieron de la etiqueta
 * de diseño y son datos de relleno. Están todos juntos acá a propósito: cambiar
 * este archivo alcanza para dejar el sitio listo para publicar.
 * Ver TODO_MARCA.md en la raíz del repo.
 */

export const SITIO = {
  nombre: "Miel del Sol",
  lema: "Dulzura Friense",
  bajada: "Miel pura de abeja del monte santiagueño",
  descripcion:
    "Miel del Sol es un emprendimiento apícola familiar de Frías, Santiago del Estero. " +
    "Producimos miel pura de abeja de las floraciones del monte —algarrobo, mistol, tusca y chañar— " +
    "y derivados de la colmena: polen, propóleo, miel en panal y mieles con frutos secos.",

  localidad: "Frías",
  provincia: "Santiago del Estero",
  pais: "Argentina",
  /** Coordenadas aproximadas de Frías, para el JSON-LD y el mapa. */
  coordenadas: { lat: -28.6386, lng: -65.1461 },

  /** PENDIENTE: dominio real. Se usa para canonical, sitemap y Open Graph. */
  url: "https://www.mieldelsol.com.ar",
} as const;

export const CONTACTO = {
  whatsapp: {
    /**
     * Número real: (3854) 43-6338, de Frías.
     *
     * Se arma como 54 + 9 + código de área sin el 0 + número sin el 15.
     * El 9 corresponde a las líneas móviles; si alguna vez se pasa el WhatsApp
     * a una línea fija hay que sacarlo (quedaría 543854436338).
     */
    numero: "5493854436338",
    display: "+54 9 3854 43-6338",
  },
  instagram: "mieldelsol",
  /** PENDIENTE: confirmar casilla. */
  email: "hola@mieldelsol.com.ar",
  /** PENDIENTE: número de registro nacional de productores apícolas. */
  renapa: "En trámite",
  horarios: "Lunes a sábado, de 9 a 20 h",
} as const;

export const INSTAGRAM_URL = `https://instagram.com/${CONTACTO.instagram}`;

/** Condiciones de venta mayorista, usadas por el carrito y la sección Mayorista. */
export const MAYORISTA = {
  /** Unidades mínimas para que un pedido cuente como mayorista. */
  minimoUnidades: 12,
  /** PENDIENTE: confirmar el descuento real. */
  descuentoTexto: "a convenir según volumen",
  condiciones: [
    "Pedido mínimo de 12 unidades, combinables entre productos.",
    "Etiquetado propio disponible desde 100 unidades.",
    "Entrega sin cargo en Frías y alrededores; al resto del país, por transporte a coordinar.",
    "Producto sujeto a disponibilidad de temporada.",
  ],
} as const;

/**
 * Frases cortas de confianza para la franja del hero.
 * Todas verificables: nada de afirmaciones terapéuticas ni de propiedades de salud.
 */
export const SELLOS = [
  { titulo: "100% natural", detalle: "Sin aditivos ni agregados" },
  { titulo: "Cosecha propia", detalle: "De nuestras colmenas al frasco" },
  { titulo: "Del monte", detalle: "Floraciones nativas del Chaco seco" },
  { titulo: "Trazable", detalle: "Lote y vencimiento en cada frasco" },
] as const;

export const NAVEGACION = [
  { href: "#nosotros", etiqueta: "Nosotros" },
  { href: "#floraciones", etiqueta: "Floraciones" },
  { href: "#productos", etiqueta: "Productos" },
  { href: "#proceso", etiqueta: "Proceso" },
  { href: "#mayorista", etiqueta: "Mayorista" },
  { href: "#contacto", etiqueta: "Contacto" },
] as const;
