import { CONTACTO, INSTAGRAM_URL, SITIO } from "@/data/site";
import { PRODUCTOS } from "@/data/products";
import { FAQ } from "@/data/faq";
import { formatearPresentacion } from "@/lib/format";

/**
 * JSON-LD para Google.
 *
 * `LocalBusiness` ayuda a los buscadores a interpretar el negocio en búsquedas
 * locales tipo "miel en Frías". `Product` describe el catálogo y `FAQPage`
 * hace explícitas las preguntas frecuentes.
 *
 * Nota sobre precios: mientras el catálogo no tenga importes, los productos no
 * publican una oferta estructurada. Publicar `price: 0` sería declarar un dato
 * falso en un formato que Google lee como verdad.
 */
export function DatosEstructurados() {
  const grafo = [sitioWeb(), negocio(), ...PRODUCTOS.map(producto), preguntas()];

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

function sitioWeb() {
  return {
    "@type": "WebSite",
    "@id": `${SITIO.url}/#sitio-web`,
    name: SITIO.nombre,
    url: SITIO.url,
    inLanguage: "es-AR",
    publisher: { "@id": `${SITIO.url}/#negocio` },
  };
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
    logo: `${SITIO.url}/brand/miel-del-sol.png`,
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
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${CONTACTO.whatsapp.numero}`,
      contactType: "sales",
      availableLanguage: "Spanish",
    },
  };
}

function producto(p: (typeof PRODUCTOS)[number]) {
  return {
    "@type": "Product",
    "@id": `${SITIO.url}/#producto-${p.id}`,
    name: p.nombre,
    description: p.descripcion,
    image: `${SITIO.url}${p.foto}`,
    url: `${SITIO.url}/#productos`,
    sku: p.id,
    category: p.categoria === "miel" ? "Miel" : "Derivados de la colmena",
    brand: { "@type": "Brand", name: SITIO.nombre },
    ...(p.presentaciones.some((presentacion) => presentacion.precio !== null)
      ? {
          offers: p.presentaciones
            .filter((presentacion) => presentacion.precio !== null)
            .map((presentacion) => ({
              "@type": "Offer",
              name: `${p.nombre} ${formatearPresentacion(
                presentacion.cantidad,
                presentacion.unidad,
              )}`,
              priceCurrency: "ARS",
              price: presentacion.precio,
              availability:
                p.disponibilidad === "agotado"
                  ? "https://schema.org/OutOfStock"
                  : p.disponibilidad === "por-temporada"
                    ? "https://schema.org/LimitedAvailability"
                    : "https://schema.org/InStock",
              seller: { "@id": `${SITIO.url}/#negocio` },
            })),
        }
      : {}),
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
