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

  // Confirmación efímera sin interrumpir la selección ni abrir el panel.
  const [confirmado, setConfirmado] = useState(false);
  useEffect(() => {
    if (!confirmado) return;
    const t = setTimeout(() => setConfirmado(false), 3000);
    return () => clearTimeout(t);
  }, [confirmado]);

  const presentacion =
    producto.presentaciones.find((v) => v.id === presentacionId) ??
    producto.presentaciones[0];

  const agotado = producto.disponibilidad === "agotado";
  const insignia = ETIQUETA_DISPONIBILIDAD[producto.disponibilidad];

  return (
    <article id={producto.id} className="producto-card group flex scroll-mt-28 flex-col overflow-hidden rounded-sm border border-cacao/20 bg-crema-suave">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={producto.foto}
          alt={producto.nombre}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className={`producto-foto object-cover transition-transform duration-500 ease-suave ${
            agotado ? "grayscale" : ""
          }`}
        />
        {insignia && (
          <span className="absolute left-0 top-0 bg-monte px-3 py-2 text-[0.66rem] font-bold uppercase tracking-wider text-oro">
            {insignia}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-medium leading-tight">
          {producto.nombre}
        </h3>
        <p className="mt-2 text-fluid-sm leading-relaxed text-cacao-suave">
          {producto.resumen}
        </p>

        <details className="mt-3">
          <summary className="w-fit py-2 text-sm font-semibold underline decoration-cacao/30 underline-offset-4">Ver detalles</summary>
          <p className="mt-2 text-sm leading-relaxed text-cacao-suave">{producto.descripcion}</p>
          <ul className="mt-4 space-y-1.5">
            {producto.caracteristicas.map((caracteristica) => (
              <li
                key={caracteristica}
                className="flex gap-2 border-t border-cacao/10 pt-1.5 text-xs leading-snug text-cacao-tenue"
              >
                <span aria-hidden="true" className="mt-1.5 h-px w-3 shrink-0 bg-oro-tenue" />
                {caracteristica}
              </li>
            ))}
          </ul>
          {producto.fotoSecundaria && (
            <figure className="relative mt-4 aspect-[4/5] max-w-xs overflow-hidden rounded-sm border border-cacao/15 bg-crema">
              <Image
                src={producto.fotoSecundaria.src}
                alt={producto.fotoSecundaria.alt}
                fill
                sizes="(max-width: 640px) 72vw, 16rem"
                className="object-cover"
              />
            </figure>
          )}
        </details>

        <div className="mt-5 flex-1" />

        {producto.presentaciones.length > 1 && (
          <div
            role="group"
            aria-label={`Presentación de ${producto.nombre}`}
            className="flex flex-wrap gap-2"
          >
            {producto.presentaciones.map((opcion) => {
              const activa = opcion.id === presentacionId;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  aria-pressed={activa}
                  onClick={() => setPresentacionId(opcion.id)}
                  className={`min-h-11 rounded-sm border px-3.5 text-xs font-bold transition-colors ${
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
            <p className="font-display text-xl font-medium">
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
        <div className="mt-3 min-h-6 text-xs text-cacao-suave" role="status">
          {confirmado && <span>Agregado. Podés seguir eligiendo o abrir tu pedido.</span>}
        </div>
      </div>
    </article>
  );
}
