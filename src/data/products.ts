import type { Producto } from "@/lib/tipos";

/**
 * Catálogo completo. Fuente única de verdad para la grilla, el carrito,
 * el mensaje de WhatsApp y el JSON-LD de productos.
 *
 * ⚠️ PRECIOS — todos los `precio` están en `null` a propósito: la lista real
 * todavía no está definida. Con `null`, el sitio muestra "Consultar" y el
 * carrito arma el pedido por cantidades, sin inventar importes. Al cargar un
 * número (en pesos, sin centavos) ese producto pasa solo a mostrar precio y a
 * sumar al total. Se puede hacer de a uno.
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
    nombre: "Miel del monte",
    categoria: "miel",
    floracion: "monte",
    resumen: "Multifloral de las especies nativas del Chaco seco. La más versátil.",
    descripcion:
      "Nuestra miel multifloral reúne todo lo que floreció en el monte durante la temporada. " +
      "Cambia de cosecha en cosecha según cómo vino el año, y por eso nunca hay dos partidas idénticas. " +
      "Es la más equilibrada para el uso diario: va bien en el mate cocido, en tostadas y para cocinar.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null },
      { id: "500", cantidad: 500, unidad: "g", precio: null, destacada: true },
      { id: "1000", cantidad: 1000, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-monte-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "100% miel pura de abeja, sin agregados",
      "Decantada y filtrada en frío, nunca pasteurizada",
      "Lote y vencimiento impresos en cada frasco",
    ],
    destacado: true,
  },
  {
    id: "miel-algarrobo",
    nombre: "Miel de algarrobo",
    categoria: "miel",
    floracion: "algarrobo",
    resumen: "Ámbar clara y de dulzor redondo. La miel emblema del monte santiagueño.",
    descripcion:
      "Cosechada de la floración del algarrobo blanco y negro, entre octubre y noviembre. " +
      "Es una miel de dulzor parejo, con aroma cálido a madera dulce y un final a vainilla suave. " +
      "Si nunca probaste una miel monofloral del monte, empezá por esta.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null },
      { id: "500", cantidad: 500, unidad: "g", precio: null, destacada: true },
      { id: "1000", cantidad: 1000, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-algarrobo-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Monofloral de Prosopis alba y Prosopis nigra",
      "Cosecha de primavera, entre octubre y noviembre",
      "Cristaliza fina y cremosa: es señal de miel pura",
    ],
    destacado: true,
  },
  {
    id: "miel-mistol",
    nombre: "Miel de mistol",
    categoria: "miel",
    floracion: "mistol",
    resumen: "Ámbar oscura e intensa, con carácter. Para quien busca sabor fuerte.",
    descripcion:
      "La más intensa de nuestras mieles. Oscura, densa, con notas frutales maduras y un dejo " +
      "balsámico que la vuelve inconfundible. Se lleva bien con quesos estacionados y con panificados de masa madre.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null },
      { id: "500", cantidad: 500, unidad: "g", precio: null, destacada: true },
      { id: "1000", cantidad: 1000, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-mistol-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Monofloral de Ziziphus mistol",
      "Se mantiene líquida más tiempo que el resto",
      "Producción acotada: depende de cómo venga la floración",
    ],
  },
  {
    id: "miel-tusca",
    nombre: "Miel de tusca",
    categoria: "miel",
    floracion: "tusca",
    resumen: "La primera cosecha del año. Muy perfumada y de dulzor limpio.",
    descripcion:
      "Sale de la floración más temprana del monte, entre septiembre y octubre. " +
      "Es una miel clara, con un perfume floral marcado que se siente apenas se abre el frasco.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null },
      { id: "500", cantidad: 500, unidad: "g", precio: null, destacada: true },
      { id: "1000", cantidad: 1000, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-tusca-catalogo.jpg",
    disponibilidad: "por-temporada",
    caracteristicas: [
      "Monofloral de Vachellia aroma",
      "Primera cosecha de la temporada",
      "Cantidad limitada por lo corto de la floración",
    ],
  },
  {
    id: "miel-chanar",
    nombre: "Miel de chañar",
    categoria: "miel",
    floracion: "chanar",
    resumen: "Clara y delicada, de las más suaves que da el monte.",
    descripcion:
      "De la floración del chañar, entre septiembre y octubre. Es la más suave de nuestras mieles: " +
      "clara, de textura liviana y sabor amable, ideal para quienes encuentran otras mieles demasiado intensas.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null },
      { id: "500", cantidad: 500, unidad: "g", precio: null, destacada: true },
    ],
    foto: "/fotos/productos/miel-chanar-catalogo.jpg",
    disponibilidad: "por-temporada",
    caracteristicas: [
      "Monofloral de Geoffroea decorticans",
      "Producción muy acotada",
      "La más suave de nuestra línea",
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
    presentaciones: [
      { id: "150", cantidad: 150, unidad: "g", precio: null, destacada: true },
      { id: "250", cantidad: 250, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/polen-catalogo.jpg",
    disponibilidad: "por-temporada",
    caracteristicas: [
      "Secado a baja temperatura, sin aditivos",
      "Multicolor: cada tono es una flor distinta del monte",
      "Conservar en frasco cerrado, en lugar fresco y seco",
    ],
  },
  {
    id: "miel-con-polen",
    nombre: "Miel con polen",
    categoria: "derivado",
    resumen: "Nuestra miel multifloral con granos de polen incorporados.",
    descripcion:
      "Miel del monte con polen de nuestras propias colmenas, mezclado en frío para que los granos queden enteros. " +
      "Combina la textura de la miel con el crocante del polen.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null, destacada: true },
      { id: "500", cantidad: 500, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-con-polen-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Mezclada en frío para no dañar el polen",
      "Miel y polen, nada más",
      "Ambos ingredientes de nuestras colmenas",
    ],
  },
  {
    id: "miel-con-nueces",
    nombre: "Miel con nueces",
    categoria: "derivado",
    resumen: "Miel del monte con nueces enteras en el frasco.",
    descripcion:
      "Nueces enteras sumergidas en nuestra miel multifloral. La miel toma de a poco el aroma de la nuez y " +
      "la nuez se ablanda apenas. Es el producto que más se elige para regalar.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null, destacada: true },
      { id: "500", cantidad: 500, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-con-nueces-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Nueces enteras, no en trozos",
      "Sin conservantes ni jarabes agregados",
      "Contiene frutos secos: atención en caso de alergia",
    ],
    destacado: true,
  },
  {
    id: "miel-con-frutos-secos",
    nombre: "Miel con frutos secos",
    categoria: "derivado",
    resumen: "Mix de almendras, castañas de cajú y maní sobre miel del monte.",
    descripcion:
      "Una mezcla de frutos secos seleccionados dentro de nuestra miel multifloral. " +
      "Más variado que la versión con nueces, y con más textura en cada cucharada.",
    presentaciones: [
      { id: "250", cantidad: 250, unidad: "g", precio: null, destacada: true },
      { id: "500", cantidad: 500, unidad: "g", precio: null },
    ],
    foto: "/fotos/productos/miel-con-frutos-secos-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Mix de almendras, castañas de cajú y maní",
      "Sin conservantes ni jarabes agregados",
      "Contiene frutos secos y maní: atención en caso de alergia",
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
    resumen: "Cera filtrada en barra, para velas, cosmética artesanal o encerado.",
    descripcion:
      "La cera de los opérculos que sacamos al desopercular los cuadros, derretida y filtrada. " +
      "Queda en barras listas para trabajar: velas, cosmética artesanal, encerado de madera o de hilo.",
    presentaciones: [
      { id: "100", cantidad: 100, unidad: "g", precio: null, destacada: true },
    ],
    foto: "/fotos/productos/cera-catalogo.jpg",
    disponibilidad: "disponible",
    caracteristicas: [
      "Cera de opérculo, derretida y filtrada",
      "Sin mezclas con parafina ni ceras vegetales",
      "Uso artesanal, no alimenticio",
    ],
  },
] as const;

export function buscarProducto(id: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.id === id);
}

export const PRODUCTOS_DESTACADOS = PRODUCTOS.filter((p) => p.destacado);

/** Tamaños que se pueden explorar en el visor 3D, en gramos. */
export const TAMANOS_3D = [250, 500, 1000] as const;
export type Tamano3D = (typeof TAMANOS_3D)[number];
