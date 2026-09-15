import type { PreguntaFrecuente } from "@/lib/tipos";

/**
 * ⚠️ BORRADOR PARA CORREGIR — sobre todo envíos, formas de pago y plazos,
 * que dependen de cómo trabajen ustedes.
 *
 * Nota de contenido: ninguna respuesta atribuye propiedades curativas o
 * terapéuticas a la miel ni a los derivados. Si alguien pregunta por eso, la
 * respuesta correcta es derivarlo a un profesional de la salud, no afirmarlo acá.
 */
export const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Dónde puedo comprar miel en Frías?",
    respuesta:
      "Podés comprar nuestra miel multifloral directamente por WhatsApp. Preparamos pedidos minoristas y mayoristas y hacemos entregas en Frías y alrededores. Escribinos para consultar presentaciones y precios antes de confirmar.",
  },
  {
    pregunta: "Se me cristalizó la miel, ¿se echó a perder?",
    respuesta:
      "No, todo lo contrario: que cristalice es señal de que la miel es pura y no fue sobrecalentada. Todas las mieles cristalizan tarde o temprano, unas más rápido que otras según la floración. Si la querés líquida de nuevo, poné el frasco a baño maría con agua tibia, nunca hirviendo, y revolvé de a poco. Evitá el microondas.",
  },
  {
    pregunta: "¿Cuánto dura la miel?",
    respuesta:
      "Cada frasco lleva impresa su fecha de vencimiento. Conservada cerrada, en lugar fresco y seco y lejos de la luz directa, la miel se mantiene en muy buenas condiciones durante todo ese período. Usá siempre cuchara seca: el agua es lo único que realmente la puede arruinar.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "Sí. En Frías hacemos delivery. Al resto del país enviamos mediante couriers. Escribinos por WhatsApp con tu localidad y te pasamos las opciones y el costo antes de que confirmes nada.",
  },
  {
    pregunta: "¿Venden por mayor?",
    respuesta:
      "Sí, desde 12 unidades combinables entre productos. Trabajamos con dietéticas, almacenes, ferias y regalería empresarial. Desde 100 unidades también hacemos etiquetado propio. Escribinos y armamos una propuesta según el volumen.",
  },
  {
    pregunta: "¿Qué significa que la miel sea multifloral?",
    respuesta:
      "Significa que reúne el néctar de distintas flores que visitan las abejas. Toda nuestra miel es multifloral: no vendemos variedades separadas por especie. El color y el sabor pueden cambiar entre cosechas.",
  },
  {
    pregunta: "¿La miel es cruda?",
    respuesta:
      "Toda nuestra miel se extrae en frío y no se pasteuriza. Filtramos sólo con malla gruesa para sacar restos de cera. Si buscás el producto en su forma más directa, la miel en panal ni siquiera pasa por el extractor.",
  },
  {
    pregunta: "¿Se puede visitar el apiario?",
    respuesta:
      "Coordinando antes, sí. Recibimos visitas durante la temporada, con equipo de protección incluido. Escribinos por WhatsApp y vemos fechas.",
  },
  {
    pregunta: "¿Qué formas de pago aceptan?",
    respuesta:
      "Aceptamos efectivo, transferencia, Mercado Pago, débito y crédito. Para pedidos mayoristas coordinamos las condiciones al momento de armar el pedido.",
  },
] as const;
