import { CONTACTO, INSTAGRAM_URL, POLINIZACION, SITIO, VENTA } from "@/data/site";
import { PRODUCTOS } from "@/data/products";
import { FAQ } from "@/data/faq";
import { formatearPresentacion } from "@/lib/format";

/**
 * JSON-LD para Google.
 *
 * `LocalBusiness` ayuda a los buscadores a interpretar el negocio en búsquedas
 * locales tipo "miel en Frías". `Product` describe el catálogo, `Service` el
 * servicio de polinización y `FAQPage` hace explícitas las preguntas
 * frecuentes.
 *
 * Los productos con precio minorista publicado incluyen su oferta estructurada.
 * Los que todavía se coordinan por WhatsApp no declaran un importe inventado.
 */
export function DatosEstructurados() {
  const grafo = [
    sitioWeb(),
    paginaInicio(),
    negocio(),
    catalogo(),
    ...PRODUCTOS.map(producto),
    servicioPolinizacion(),
    preguntas(),
  ];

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

function paginaInicio() {
  return {
    "@type": ["WebPage", "CollectionPage"],
    "@id": `${SITIO.url}/#pagina-inicio`,
    url: SITIO.url,
    name: `Miel en ${SITIO.localidad} | Miel pura del monte | ${SITIO.nombre}`,
    description: SITIO.descripcion,
    inLanguage: "es-AR",
    isPartOf: { "@id": `${SITIO.url}/#sitio-web` },
    about: { "@id": `${SITIO.url}/#negocio` },
    mainEntity: { "@id": `${SITIO.url}/#catalogo` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITIO.url}/fotos/apiario/apiario-propio.jpg`,
    },
  };
}

function negocio() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITIO.url}/#negocio`,
    name: SITIO.nombre,
    alternateName: `${SITIO.nombre} · ${SITIO.lema}`,
    description: SITIO.descripcion,
    url: SITIO.url,
    telephone: `+${CONTACTO.whatsapp.numero}`,
    email: CONTACTO.email,
    image: [
      `${SITIO.url}/fotos/apiario/apiario-propio.jpg`,
      `${SITIO.url}/brand/og-miel-del-sol.png?v=1`,
    ],
    logo: {
      "@type": "ImageObject",
      url: `${SITIO.url}/brand/logo-miel-del-sol.svg`,
      width: 371,
      height: 308,
    },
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
    makesOffer: { "@id": `${SITIO.url}/#servicio-polinizacion` },
    currenciesAccepted: "ARS",
    paymentAccepted: VENTA.pagos,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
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

function catalogo() {
  return {
    "@type": "ItemList",
    "@id": `${SITIO.url}/#catalogo`,
    name: `Mieles y productos de la colmena de ${SITIO.nombre}`,
    numberOfItems: PRODUCTOS.length,
    itemListElement: PRODUCTOS.map((productoDelCatalogo, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      item: { "@id": `${SITIO.url}/#producto-${productoDelCatalogo.id}` },
    })),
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
    mainEntityOfPage: { "@id": `${SITIO.url}/#pagina-inicio` },
    ...(p.floracion
      ? {
          additionalProperty: {
            "@type": "PropertyValue",
            name: "Floración",
            value: p.floracion,
          },
        }
      : {}),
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
              url: `${SITIO.url}/#productos`,
              seller: { "@id": `${SITIO.url}/#negocio` },
            })),
        }
      : {}),
  };
}

/**
 * Servicio de polinización.
 *
 * Sin `offers`: no hay precio definido y declarar uno falso en un formato que
 * Google lee como verdad es peor que no declarar nada. `areaServed` se queda
 * en la provincia porque es lo único confirmado.
 */
function servicioPolinizacion() {
  return {
    "@type": "Service",
    "@id": `${SITIO.url}/#servicio-polinizacion`,
    name: "Servicio de polinización con colmenas",
    serviceType: "Polinización de cultivos",
    description:
      "Traslado de colmenas a campos en floración para el servicio de polinización. " +
      POLINIZACION.puntos.join(" "),
    provider: { "@id": `${SITIO.url}/#negocio` },
    areaServed: [
      { "@type": "State", name: SITIO.provincia },
      { "@type": "Country", name: SITIO.pais },
    ],
    url: `${SITIO.url}/#polinizacion`,
    image: `${SITIO.url}/fotos/polinizacion/colmenas-en-el-lote.jpg`,
    mainEntityOfPage: { "@id": `${SITIO.url}/#pagina-inicio` },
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
