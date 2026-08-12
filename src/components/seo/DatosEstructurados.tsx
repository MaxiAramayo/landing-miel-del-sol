import { CONTACTO, INSTAGRAM_URL, SITIO } from "@/data/site";
import { PRODUCTOS } from "@/data/products";
import { FAQ } from "@/data/faq";
import { formatearPresentacion } from "@/lib/format";

/**
 * JSON-LD para Google.
 *
 * `LocalBusiness` es lo que hace que el negocio pueda aparecer en búsquedas
 * locales tipo "miel en Frías" y en el panel de la derecha. `Product` describe
 * el catálogo, y `FAQPage` habilita el desplegable de preguntas en los
 * resultados.
 *
 * Nota sobre precios: mientras el catálogo no tenga importes, las ofertas
 * declaran sólo moneda y disponibilidad. Publicar `price: 0` sería declarar
 * un dato falso en un formato que Google lee como verdad.
 */
export function DatosEstructurados() {
  const grafo = [negocio(), ...PRODUCTOS.map(producto), preguntas()];

  return (
    <script
      type="application/ld+json"
      // El contenido es nuestro y se serializa desde objetos, no desde
      // entrada de usuario. Se escapa `<` por las dudas, que es el único
      // carácter capaz de cerrar el <script> antes de tiempo.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

function negocio() {
  return {
    "@type": ["LocalBusiness", "FoodEstablishment"],
    "@id": `${SITIO.url}/#negocio`,
    name: SITIO.nombre,
    alternateName: `${SITIO.nombre} · ${SITIO.lema}`,
    description: SITIO.descripcion,
    url: SITIO.url,
    telephone: `+${CONTACTO.whatsapp.numero}`,
    email: CONTACTO.email,
    image: `${SITIO.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITIO.localidad,
      addressRegion: SITIO.provincia,
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITIO.coordenadas.lat,
      longitude: SITIO.coordenadas.lng,
    },
    sameAs: [INSTAGRAM_URL],
    priceRange: "$$",
    areaServed: [
      { "@type": "City", name: SITIO.localidad },
      { "@type": "State", name: SITIO.provincia },
      { "@type": "Country", name: SITIO.pais },
    ],
    knowsLanguage: "es-AR",
  };
}

function producto(p: (typeof PRODUCTOS)[number]) {
  return {
    "@type": "Product",
    "@id": `${SITIO.url}/#producto-${p.id}`,
    name: p.nombre,
    description: p.descripcion,
    category: p.categoria === "miel" ? "Miel" : "Derivados de la colmena",
    brand: { "@type": "Brand", name: SITIO.nombre },
    offers: p.presentaciones.map((v) => ({
      "@type": "Offer",
      name: `${p.nombre} ${formatearPresentacion(v.cantidad, v.unidad)}`,
      priceCurrency: "ARS",
      ...(v.precio === null ? {} : { price: v.precio }),
      availability:
        p.disponibilidad === "agotado"
          ? "https://schema.org/OutOfStock"
          : p.disponibilidad === "por-temporada"
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
      seller: { "@id": `${SITIO.url}/#negocio` },
    })),
  };
}

function preguntas() {
  return {
    "@type": "FAQPage",
    "@id": `${SITIO.url}/#faq`,
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };
}
