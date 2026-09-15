"use client";

import { PRODUCTOS } from "@/data/products";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { ProductoCard } from "@/components/sections/ProductoCard";

export function Productos() {
  return (
    <Section id="productos" tono="claro">
      <EncabezadoSeccion ojo="De nuestras colmenas" titulo="Miel multifloral y mucho más"
        bajada="Miel multifloral, miel con nueces, miel con frutos secos, miel en panal, polen, cera y propóleo. Elegí tu presentación y armá el pedido." />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTOS.map(producto => <ProductoCard key={producto.id} producto={producto} />)}
      </div>
      <p className="mt-6 text-sm text-cacao-suave">Precios minoristas vigentes. Para pedidos mayoristas, consultanos por WhatsApp. Agregar productos no confirma una compra.</p>
    </Section>
  );
}
