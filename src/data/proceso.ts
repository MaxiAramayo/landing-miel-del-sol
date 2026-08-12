import type { PasoProceso } from "@/lib/tipos";

/**
 * El camino de la colmena al frasco.
 *
 * ⚠️ BORRADOR PARA CORREGIR — describe un proceso de extracción en frío estándar.
 * Ajustar tiempos, equipos y controles a lo que realmente hacen en la sala.
 */
export const PROCESO: readonly PasoProceso[] = [
  {
    id: "revision",
    titulo: "Revisión de colmenas",
    descripcion:
      "Durante toda la temporada recorremos el apiario para ver cómo viene cada colmena: si la reina está poniendo, si hay reservas, si la familia está sana.",
    detalle:
      "Trabajamos con humo suave y el mínimo tiempo de apertura posible. Una colmena abierta de más se enfría y se estresa, y eso se paga después en producción.",
    foto: "/fotos/apiario/revision-campo-generada.jpg",
  },
  {
    id: "cosecha",
    titulo: "Cosecha de alzas",
    descripcion:
      "Retiramos sólo los cuadros que están operculados, es decir, sellados con cera por las abejas. Ese sello es la señal de que la miel ya está en su punto.",
    detalle:
      "El opérculo indica que la miel bajó de 20% de humedad, que es el límite que fija el Código Alimentario Argentino. Un cuadro sin operculán se deja en la colmena y se espera.",
    foto: "/fotos/apiario/cuadro-revision-propio.jpg",
  },
  {
    id: "traslado",
    titulo: "Traslado a la sala",
    descripcion:
      "Las alzas van cerradas desde el apiario hasta la sala de extracción, sin exposición al polvo del camino ni a las abejas de otras colmenas.",
    detalle:
      "La sala se trabaja cerrada y con superficies de acero inoxidable. Todo lo que toca la miel se lava y se seca antes de arrancar la jornada.",
    foto: "/fotos/proceso/03-traslado.jpg",
  },
  {
    id: "desoperculado",
    titulo: "Desoperculado",
    descripcion:
      "Con un cuchillo o una horquilla sacamos la capa fina de cera que sella cada celda. Recién ahí la miel puede salir del panal.",
    detalle:
      "Esa cera de opérculo no se tira: se junta, se derrite y se filtra, y termina siendo nuestras barras de cera de abeja.",
    foto: "/fotos/proceso/04-desoperculado.jpg",
  },
  {
    id: "extraccion",
    titulo: "Extracción en centrífuga",
    descripcion:
      "Los cuadros van al extractor, que gira y saca la miel por fuerza centrífuga. El panal queda entero y vuelve a la colmena para que las abejas lo reutilicen.",
    detalle:
      "Es extracción en frío: no se calienta nada. El calor acelera la degradación de la miel y sube el HMF, un indicador que se usa justamente para detectar mieles sobrecalentadas.",
    foto: "/fotos/proceso/05-extraccion.jpg",
  },
  {
    id: "decantacion",
    titulo: "Decantación y filtrado",
    descripcion:
      "La miel pasa a la maduradora y descansa. Las partículas de cera y las burbujas de aire suben solas a la superficie, y de ahí se retiran.",
    detalle:
      "Filtramos con malla gruesa, sólo para sacar restos de cera. No hacemos ultrafiltrado: ese proceso deja la miel más brillante pero le saca el polen, que es lo que permite identificar de qué floración viene.",
    foto: "/fotos/proceso/06-decantacion.jpg",
  },
  {
    id: "maduracion",
    titulo: "Maduración",
    descripcion:
      "La miel se queda unos días en reposo antes de envasarse. Es un paso que no se puede apurar sin que se note en el frasco.",
    detalle:
      "Entre tres y siete días según la floración y la temperatura ambiente. Cuanto más densa la miel, más lento sube la espuma.",
    foto: "/fotos/proceso/07-maduracion.jpg",
  },
  {
    id: "envasado",
    titulo: "Envasado y loteado",
    descripcion:
      "Envasamos en frascos de vidrio, con tapa a rosca y precinto de garantía. Cada frasco sale con su número de lote y su fecha de vencimiento.",
    detalle:
      "El lote permite rastrear un frasco hasta la cosecha y el apiario del que salió. Si alguna vez hay una consulta sobre un frasco puntual, con ese número sabemos exactamente de dónde vino.",
    foto: "/fotos/proceso/08-envasado.jpg",
  },
] as const;
