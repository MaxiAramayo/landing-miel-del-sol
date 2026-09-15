import type { Producto } from "@/lib/tipos";

/**
 * Catálogo completo. Fuente única de verdad para la grilla, el carrito,
 * el mensaje de WhatsApp y el JSON-LD de productos.
 *
 * PRECIOS — los importes publicados son minoristas y corresponden a la lista
 * vigente. Los productos sin un importe definido quedan como "Consultar".
 * Las condiciones y los precios mayoristas se coordinan por WhatsApp.
 *
 * ⚠️ TEXTOS — descripciones en borrador, para corregir con la realidad del campo.
 *
 * ⚠️ REGLA DE CONTENIDO: nada de afirmaciones terapéuticas o de salud
 * ("cura", "previene", "fortalece las defensas"). Además de no ser honesto sin
 * respaldo, el Código Alimentario Argentino no permite ese tipo de claims en
 * alimentos. Describimos composición y proceso, no efectos.
 */
export const PRODUCTOS: readonly Producto[] = [
  /* ------------------------------- Mieles -------------------------------- */
  {
    id: "miel-monte",
    nombre: "Miel multifloral",
    categoria: "miel",
    floracion: "monte",
    resumen: "Miel oscura del monte santiagueño. Muchas flores, una sola miel.",
    descripcion:
      "Nuestra miel multifloral reúne todo lo que floreció en el monte durante la temporada. " +
      "Cambia de cosecha en cosecha según cómo vino el año, y por eso nunca hay dos partidas idénticas. " +
      "Es la más equilibrada para el uso diario: va bien en el mate cocido, en tostadas y para cocinar.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: 5000 },
      { id: "500", cantidad: 500, unidad: "g", precio: 7000, destacada: true },
      { id: "1000", cantidad: 1000, unidad: "g", precio: 11000 },
    ],
    foto: "/fotos/editorial/catalogo-miel-oscura.webp",
    disponibilidad: "disponible",
    caracteristicas: [
      "100% miel pura de abeja, sin agregados",
      "Decantada y filtrada en frío, nunca pasteurizada",
      "Envasada en frascos de vidrio con tapa y precinto",
    ],
    destacado: true,
  },
  {
    id: "miel-con-nueces",
    nombre: "Miel con nueces",
    categoria: "miel",
    resumen: "Miel multifloral con nueces, en frasco de 500 g.",
    descripcion:
      "Miel multifloral del monte con nueces, lista para disfrutar en el desayuno, una picada o como un regalo distinto.",
    presentaciones: [{ id: "500", cantidad: 500, unidad: "g", precio: 10000, destacada: true }],
    foto: "/fotos/productos/miel-nueces-frontal.webp",
    fotoSecundaria: {
      src: "/fotos/productos/miel-nueces-lateral.webp",
      alt: "Frasco de Miel del Sol con nueces visto de costado, mostrando las nueces dentro de la miel",
    },
    disponibilidad: "disponible",
    caracteristicas: [
      "Miel multifloral de nuestra cosecha",
      "Con nueces",
      "Presentación de 500 g",
    ],
  },
  {
    id: "miel-con-frutos-secos",
    nombre: "Miel con frutos secos",
    categoria: "miel",
    resumen: "Miel multifloral con frutos secos, en frasco de 500 g.",
    descripcion:
      "Miel multifloral del monte combinada con frutos secos, en una presentación artesanal para compartir o regalar.",
    presentaciones: [{ id: "500", cantidad: 500, unidad: "g", precio: 12000, destacada: true }],
    foto: "/fotos/productos/miel-frutos-secos.webp",
    disponibilidad: "disponible",
    caracteristicas: [
      "Miel multifloral de nuestra cosecha",
      "Con frutos secos",
      "Presentación de 500 g",
    ],
  },

  /* ------------------------------ Derivados ------------------------------ */
  {
    id: "miel-en-panal",
    nombre: "Miel en panal",
    categoria: "derivado",
    resumen: "Miel cruda dentro de su panal original. Sin extraer, sin filtrar, sin calentar.",
    descripcion:
      "Un trozo de panal tal como lo construyeron las abejas, con la miel adentro y los opérculos de cera intactos. " +
      "No pasa por la centrífuga ni por ningún filtro: es el producto en su estado más directo, con la cera y el polen " +
      "que naturalmente lo acompañan. Se come todo, cera incluida.",
    presentaciones: [
      { id: "400", cantidad: 400, unidad: "g", precio: null, destacada: true },
    ],
    foto: "/fotos/productos/miel-en-panal-catalogo.jpg",
    disponibilidad: "por-temporada",
    caracteristicas: [
      "Cruda: nunca se calienta ni se filtra",
      "Conserva la cera de opérculo y el polen del panal",
      "Se consume entero, panal incluido",
    ],
    destacado: true,
  },
  {
    id: "polen",
    nombre: "Polen de abeja",
    categoria: "derivado",
    resumen: "Granos de polen recolectados por las abejas y secados a baja temperatura.",
    descripcion:
      "El polen que las abejas juntan de las flores del monte, recolectado en la piquera y secado a baja " +
      "temperatura para conservar color y aroma. Son granitos de distintos colores, uno por cada flor visitada. " +
      "Se usa sobre yogur, frutas o licuados.",
    presentaciones: [{ id: "100", cantidad: 100, unidad: "g", precio: null, destacada: true }],
    foto: "/fotos/productos/polen-real.webp",
    disponibilidad: "por-temporada",
    caracteristicas: [
      "Secado a baja temperatura, sin aditivos",
      "Multicolor: cada tono es una flor distinta del monte",
      "Conservar en frasco cerrado, en lugar fresco y seco",
    ],
  },
  {
    id: "propoleo",
    nombre: "Propóleo en gotas",
    categoria: "derivado",
    resumen: "Extracto de propóleo de nuestras colmenas, en gotero.",
    descripcion:
      "Propóleo recolectado de nuestras propias colmenas y preparado como extracto en solución hidroalcohólica. " +
      "Viene en frasco gotero de vidrio ámbar, que lo protege de la luz.",
    presentaciones: [
      { id: "30", cantidad: 30, unidad: "ml", precio: null, destacada: true },
    ],
    foto: "/fotos/productos/propoleo-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Propóleo de nuestras colmenas",
      "Extracto en solución hidroalcohólica",
      "Frasco gotero de vidrio ámbar",
    ],
  },
  {
    id: "cera",
    nombre: "Cera de abeja",
    categoria: "derivado",
    resumen: "Cera pura en pieza moldeada con relieve de abeja, para uso artesanal.",
    descripcion:
      "La cera de los opérculos que sacamos al desopercular los cuadros, derretida y filtrada. " +
      "La presentamos en una pieza circular moldeada con relieve de abeja, lista para velas, cosmética artesanal o encerado.",
    presentaciones: [
      { id: "100", cantidad: 100, unidad: "g", precio: 3000, destacada: true },
    ],
    foto: "/fotos/productos/cera-molde-abeja.webp",
    disponibilidad: "disponible",
    caracteristicas: [
      "Cera de opérculo, derretida y filtrada",
      "Pieza circular con relieve de abeja",
      "Sin mezclas con parafina ni ceras vegetales",
      "Uso artesanal, no alimenticio",
    ],
  },
] as const;

export function buscarProducto(id: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.id === id);
}

export const PRODUCTOS_DESTACADOS = PRODUCTOS.filter((p) => p.destacado);
