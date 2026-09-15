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
    "Producimos miel multifloral del monte santiagueño " +
    "y productos de la colmena: polen, propóleo, cera y miel en panal. " +
    "También damos servicio de polinización con traslado de colmenas a campos en floración.",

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

/** Información comercial visible al armar un pedido. */
export const VENTA = {
  pagos: ["Efectivo", "Transferencia", "Mercado Pago", "Débito y crédito"],
  entregas: ["Delivery en Frías", "Envíos al resto del país mediante couriers"],
} as const;

/** Condiciones de venta mayorista, usadas por el carrito y la sección Mayorista. */
export const MAYORISTA = {
  /** Unidades mínimas para que un pedido cuente como mayorista. */
  minimoUnidades: 12,
  /** PENDIENTE: confirmar el descuento real. */
  descuentoTexto: "a convenir según volumen",
  condiciones: [
    "Pedido mínimo de 12 unidades, combinables entre productos.",
    "Etiquetado propio disponible desde 100 unidades.",
    "Delivery en Frías; al resto del país, envíos mediante couriers a coordinar.",
    "Producto sujeto a disponibilidad de temporada.",
  ],
} as const;

/**
 * Servicio de polinización: traslado de colmenas a campos en floración.
 *
 * ⚠️ PENDIENTE — que el servicio existe lo confirmó Maxi; las condiciones
 * comerciales no. Falta definir colmenas por hectárea, precio, qué cultivos
 * toman y hasta dónde llegan. Los puntos de abajo son a propósito los únicos
 * que valen para cualquier servicio de polinización: todo número se acuerda
 * por WhatsApp, que es mejor que publicar una cifra inventada.
 */
export const POLINIZACION = {
  /** Único cultivo del que hay fotos propias, así que es el único que se nombra. */
  cultivoDocumentado: "colza",
  puntos: [
    "Llevamos las colmenas al lote y las retiramos cuando termina la floración.",
    "La cantidad de colmenas se define según la superficie y el cultivo.",
    "Las fechas se coordinan con anticipación: la ventana de floración no espera.",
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
  { titulo: "Entrega", detalle: "Delivery en Frías · couriers al país" },
] as const;

export const NAVEGACION = [
  { href: "#productos", etiqueta: "Productos" },
  { href: "#nosotros", etiqueta: "Nosotros" },
  { href: "#floraciones", etiqueta: "Floraciones" },
  { href: "#proceso", etiqueta: "Proceso" },
  { href: "#mayorista", etiqueta: "Mayorista" },
  { href: "#polinizacion", etiqueta: "Polinización" },
  { href: "#contacto", etiqueta: "Contacto" },
] as const;
