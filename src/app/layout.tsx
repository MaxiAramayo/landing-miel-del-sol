import type { Metadata, Viewport } from "next";
import { Bitter, Public_Sans } from "next/font/google";
import { SITIO } from "@/data/site";
import { AbejasAmbiente } from "@/components/ambient/AbejasAmbiente";
import { CartProvider } from "@/components/cart/CartProvider";
import { BarraPedidoMovil, CartSheet } from "@/components/cart/CartSheet";
import { BotonWhatsApp } from "@/components/layout/BotonWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DatosEstructurados } from "@/components/seo/DatosEstructurados";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: `Miel en ${SITIO.localidad} | Miel pura del monte | ${SITIO.nombre}`,
    template: `%s · ${SITIO.nombre}`,
  },
  description:
    `Comprá miel pura en ${SITIO.localidad}, ${SITIO.provincia}: miel de algarrobo, mistol, tusca, chañar y del monte. Pedidos por WhatsApp.`,
  applicationName: SITIO.nombre,
  referrer: "origin-when-cross-origin",
  keywords: [
    `miel en ${SITIO.localidad}`,
    `miel de ${SITIO.localidad}`,
    `comprar miel en ${SITIO.localidad}`,
    `miel pura ${SITIO.localidad}`,
    `venta de miel ${SITIO.provincia}`,
    `productores de miel ${SITIO.localidad}`,
    "miel de algarrobo",
    "miel de mistol",
    "miel de tusca",
    "miel de chañar",
    "miel del monte santiagueño",
    "miel pura de abeja",
    "propóleo",
    "polen de abeja",
    "miel en panal",
    "apicultura Santiago del Estero",
  ],
  authors: [{ name: SITIO.nombre }],
  creator: SITIO.nombre,
  publisher: SITIO.nombre,
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITIO.url,
    siteName: SITIO.nombre,
    title: `Miel en ${SITIO.localidad} | Miel pura del monte | ${SITIO.nombre}`,
    description: `Miel pura de abeja producida en ${SITIO.localidad}, ${SITIO.provincia}. Conocé las floraciones y pedí por WhatsApp.`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITIO.nombre} · ${SITIO.bajada}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Miel en ${SITIO.localidad} | Miel pura del monte | ${SITIO.nombre}`,
    description: `Miel pura de abeja producida en ${SITIO.localidad}, ${SITIO.provincia}. Pedidos por WhatsApp.`,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#1c150e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${publicSans.variable} ${bitter.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-sm focus:bg-oro focus:px-5 focus:py-3 focus:font-semibold focus:text-noche"
        >
          Saltar al contenido
        </a>
        <CartProvider>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <AbejasAmbiente />
          <CartSheet />
          <BarraPedidoMovil />
          <BotonWhatsApp />
        </CartProvider>
        <DatosEstructurados />
      </body>
    </html>
  );
}
