"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCarrito } from "@/components/cart/CartProvider";
import { Boton } from "@/components/ui/Boton";
import { formatearPrecioOpcional, formatearPresentacion } from "@/lib/format";
import type { Disponibilidad, Producto } from "@/lib/tipos";

const ETIQUETA_DISPONIBILIDAD: Record<Disponibilidad, string | null> = {
  disponible: null,
  "por-temporada": "Por temporada",
  agotado: "Sin stock",
};

export function ProductoCard({ producto }: { producto: Producto }) {
  const { agregar } = useCarrito();

  // Arranca en la presentación destacada, que es la que más se vende.
  const [presentacionId, setPresentacionId] = useState(
    () =>
      producto.presentaciones.find((v) => v.destacada)?.id ?? producto.presentaciones[0].id,
  );

  // Confirmación efímera: el botón cambia a "Agregado" un instante, para
  // dar feedback aunque el panel se abra encima. Se apaga solo.
  const [confirmado, setConfirmado] = useState(false);
  useEffect(() => {
    if (!confirmado) return;
    const t = setTimeout(() => setConfirmado(false), 1400);
    return () => clearTimeout(t);
  }, [confirmado]);

  const presentacion =
    producto.presentaciones.find((v) => v.id === presentacionId) ??
    producto.presentaciones[0];

  const agotado = producto.disponibilidad === "agotado";
  const insignia = ETIQUETA_DISPONIBILIDAD[producto.disponibilidad];

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-crema-suave shadow-panal transition-shadow duration-300 hover:shadow-panal-alto">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={producto.foto}
          alt={producto.nombre}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className={`object-cover transition-transform duration-500 ease-suave group-hover:scale-105 ${
            agotado ? "grayscale" : ""
          }`}
        />
        {insignia && (
          <span className="absolute left-3 top-3 rounded-full bg-noche/85 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-oro">
            {insignia}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-tight">
          {producto.nombre}
        </h3>
        <p className="mt-2 text-fluid-sm leading-relaxed text-cacao-suave">
          {producto.resumen}
        </p>

        <ul className="mt-4 space-y-1.5">
          {producto.caracteristicas.map((caracteristica) => (
            <li
              key={caracteristica}
              className="flex gap-2 text-xs leading-snug text-cacao-tenue"
            >
              <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-oro" />
              {caracteristica}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex-1" />

        {producto.presentaciones.length > 1 && (
          <div
            role="radiogroup"
            aria-label={`Presentación de ${producto.nombre}`}
            className="flex flex-wrap gap-2"
          >
            {producto.presentaciones.map((opcion) => {
              const activa = opcion.id === presentacionId;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  role="radio"
                  aria-checked={activa}
                  onClick={() => setPresentacionId(opcion.id)}
                  className={`min-h-9 rounded-full border px-3.5 text-sm font-medium transition-colors ${
                    activa
                      ? "border-cacao bg-cacao text-crema"
                      : "border-cacao/25 text-cacao-suave hover:border-cacao/55"
                  }`}
                >
                  {formatearPresentacion(opcion.cantidad, opcion.unidad)}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-cacao-tenue">
              {formatearPresentacion(presentacion.cantidad, presentacion.unidad)}
            </p>
            <p className="font-display text-xl font-semibold">
              {formatearPrecioOpcional(presentacion.precio)}
            </p>
          </div>

          <Boton
            variante={agotado ? "sutil" : "oro"}
            tamano="sm"
            disabled={agotado}
            onClick={() => {
              agregar(producto, presentacion);
              setConfirmado(true);
            }}
            aria-label={`Agregar ${producto.nombre} de ${formatearPresentacion(
              presentacion.cantidad,
              presentacion.unidad,
            )} al pedido`}
          >
            {agotado ? "Sin stock" : confirmado ? "Agregado ✓" : "Agregar"}
          </Boton>
        </div>
      </div>
    </article>
  );
}
