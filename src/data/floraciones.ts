import type { Floracion, IndiceMes } from "@/lib/tipos";

/**
 * Floraciones del monte santiagueño (Chaco seco).
 *
 * ⚠️ BORRADOR PARA CORREGIR — especies, meses y perfiles reflejan la flora
 * melífera típica de la región de Frías, no un relevamiento del apiario.
 * Ajustar meses y notas de cata con lo que realmente da el campo.
 */
export const FLORACIONES: readonly Floracion[] = [
  {
    id: "tusca",
    nombre: "Tusca",
    especie: "Vachellia aroma",
    meses: [8, 9],
    colorMiel: "#E7B54B",
    perfil:
      "La primera floración de la temporada. Miel ámbar clara, muy perfumada, de dulzor floral y directo.",
    notas: ["Floral intenso", "Dulce limpio", "Final corto"],
    cristalizacion: "Cristaliza en grano fino a los 4-6 meses.",
    foto: "/fotos/floraciones/tusca-real.jpg",
    creditoFoto: {
      autor: "Dick Culbert",
      licencia: "CC BY 2.0",
      url: "https://commons.wikimedia.org/wiki/File:Vachellia_aroma_(8635304188).jpg",
    },
  },
  {
    id: "chanar",
    nombre: "Chañar",
    especie: "Geoffroea decorticans",
    meses: [8, 9],
    colorMiel: "#E0A83C",
    perfil:
      "Miel clara y suave, de las más delicadas del monte. Muy buscada en la zona por su sabor amable.",
    notas: ["Suave", "Notas dulces a fruta madura", "Poco persistente"],
    cristalizacion: "Cristalización media, entre 5 y 8 meses.",
    foto: "/fotos/floraciones/chanar-real.jpg",
    creditoFoto: {
      autor: "Arianza1",
      licencia: "CC BY-SA 3.0",
      url: "https://tropical.theferns.info/image.php?id=Geoffroea+decorticans",
    },
  },
  {
    id: "algarrobo",
    nombre: "Algarrobo",
    especie: "Prosopis alba y Prosopis nigra",
    meses: [9, 10],
    colorMiel: "#D79A2B",
    perfil:
      "La miel emblema del monte santiagueño. Ámbar clara, de dulzor redondo y aroma cálido a madera dulce.",
    notas: ["Vainilla suave", "Caramelo claro", "Amaderado gentil"],
    cristalizacion: "Cristaliza fina y cremosa entre los 4 y 8 meses.",
    foto: "/fotos/floraciones/algarrobo-real.jpg",
    creditoFoto: {
      autor: "Krzysztof Ziarnek, Kenraiz",
      licencia: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Prosopis_alba_kz01.jpg",
    },
  },
  {
    id: "mistol",
    nombre: "Mistol",
    especie: "Ziziphus mistol",
    meses: [9, 10, 11],
    colorMiel: "#A9631A",
    perfil:
      "La más intensa de todas. Ámbar oscura, densa, con carácter y un dejo balsámico que no pasa desapercibido.",
    notas: ["Frutal maduro", "Amaderado", "Toque balsámico"],
    cristalizacion: "Cristalización lenta, suele mantenerse líquida más de un año.",
    foto: "/fotos/floraciones/mistol-real.jpg",
    creditoFoto: {
      autor: "fchieffo",
      licencia: "CC BY 4.0",
      url: "https://www.inaturalist.org/observations/341597452",
    },
  },
  {
    id: "quebracho-blanco",
    nombre: "Quebracho blanco",
    especie: "Aspidosperma quebracho-blanco",
    meses: [10, 11, 0],
    colorMiel: "#B87519",
    perfil:
      "Floración de pleno verano. Miel ámbar de sabor firme y persistente, con un amargor final apenas insinuado.",
    notas: ["Intenso", "Levemente amargo al final", "Persistente"],
    cristalizacion: "Cristalización lenta, de grano grueso.",
    foto: "/fotos/floraciones/quebracho-real.jpg",
    creditoFoto: {
      autor: "Andrés González",
      licencia: "CC BY-SA 3.0",
      url: "https://commons.wikimedia.org/wiki/File:Aspidosperma_quebracho_blanco.jpg",
    },
  },
  {
    id: "monte",
    nombre: "Multifloral del monte",
    especie: "Mezcla de floraciones nativas",
    meses: [8, 9, 10, 11, 0, 1, 2],
    colorMiel: "#C8811A",
    perfil:
      "El monte entero en un frasco. Cambia de cosecha en cosecha según qué floreció más ese año, y esa es la gracia.",
    notas: ["Complejo", "Distinto en cada cosecha", "Equilibrado"],
    cristalizacion: "Variable según la cosecha, en general entre 5 y 10 meses.",
    foto: "/fotos/floraciones/monte-real.jpg",
  },
] as const;

/** Orden de los meses en el calendario visual: la temporada apícola, no el año calendario. */
export const MESES_TEMPORADA: readonly { indice: IndiceMes; corto: string; largo: string }[] = [
  { indice: 8, corto: "Sep", largo: "Septiembre" },
  { indice: 9, corto: "Oct", largo: "Octubre" },
  { indice: 10, corto: "Nov", largo: "Noviembre" },
  { indice: 11, corto: "Dic", largo: "Diciembre" },
  { indice: 0, corto: "Ene", largo: "Enero" },
  { indice: 1, corto: "Feb", largo: "Febrero" },
  { indice: 2, corto: "Mar", largo: "Marzo" },
] as const;

export function buscarFloracion(id: string): Floracion | undefined {
  return FLORACIONES.find((f) => f.id === id);
}
