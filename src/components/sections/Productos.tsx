"use client";

import { useMemo, useState } from "react";
import { PRODUCTOS } from "@/data/products";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { ProductoCard } from "@/components/sections/ProductoCard";
import type { CategoriaProducto } from "@/lib/tipos";

type Filtro = "todos" | CategoriaProducto;

const FILTROS: { id: Filtro; etiqueta: string }[] = [
  { id: "todos", etiqueta: "Todos" },
  { id: "miel", etiqueta: "Mieles" },
  { id: "derivado", etiqueta: "Derivados de la colmena" },
];

export function Productos() {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const visibles = useMemo(
    () => (filtro === "todos" ? PRODUCTOS : PRODUCTOS.filter((p) => p.categoria === filtro)),
    [filtro],
  );

  return (
    <Section id="productos" tono="claro">
      <EncabezadoSeccion
        ojo="Nuestros productos"
        titulo="Todo lo que sale de la colmena"
        bajada={
          <>
            Mieles por floración, y todo lo demás que da la colmena: polen, propóleo, cera
            y miel en panal. Elegí lo que quieras y armá tu pedido; lo cerramos por
            WhatsApp.
          </>
        }
      />

      <div
        role="radiogroup"
        aria-label="Filtrar productos por categoría"
        className="mt-10 flex flex-wrap justify-center gap-2"
      >
        {FILTROS.map((opcion) => {
          const activo = filtro === opcion.id;
          return (
            <button
              key={opcion.id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => setFiltro(opcion.id)}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
                activo
                  ? "border-cacao bg-cacao text-crema"
                  : "border-cacao/22 text-cacao-suave hover:border-cacao/50 hover:text-cacao"
              }`}
            >
              {opcion.etiqueta}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>

      <p className="mt-10 text-center text-fluid-sm text-cacao-tenue">
        Los precios se confirman al cerrar el pedido por WhatsApp, según disponibilidad de
        temporada y cantidad.
      </p>
    </Section>
  );
}
