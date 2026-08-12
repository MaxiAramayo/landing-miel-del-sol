"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { GALERIA } from "@/data/galeria";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

const PROPORCIONES = {
  vertical: "aspect-3/4",
  cuadrado: "aspect-square",
  horizontal: "aspect-4/3",
} as const;

export function Galeria() {
  const [abierta, setAbierta] = useState<number | null>(null);

  const cerrar = useCallback(() => setAbierta(null), []);

  const mover = useCallback((paso: number) => {
    setAbierta((actual) => {
      if (actual === null) return null;
      // Recorrido circular: desde la última, "siguiente" vuelve a la primera.
      return (actual + paso + GALERIA.length) % GALERIA.length;
    });
  }, []);

  useEffect(() => {
    if (abierta === null) return;

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };

    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alTeclear);

    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [abierta, cerrar, mover]);

  const foto = abierta === null ? null : GALERIA[abierta];

  return (
    <Section id="galeria" tono="hondo">
      <EncabezadoSeccion
        ojo="El apiario"
        titulo="Así se ve la temporada"
        bajada="Fotos del campo, de las colmenas y del trabajo de cada cosecha."
      />

      <div className="mt-12 columns-2 gap-2 md:columns-3 lg:columns-4 [&>*]:mb-2">
        {GALERIA.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setAbierta(i)}
            className="group relative block w-full overflow-hidden border border-cacao/10"
            aria-label={`Ampliar foto: ${item.alt}`}
          >
            <div className={`relative w-full ${PROPORCIONES[item.ratio]}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 46vw, 30vw"
                className="object-cover transition-transform duration-700 ease-suave group-hover:scale-[1.025]"
              />
            </div>
            <span className="absolute inset-0 bg-noche/0 transition-colors duration-300 group-hover:bg-noche/25" />
          </button>
        ))}
      </div>

      {foto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={foto.alt}
          className="fixed inset-0 z-70 flex items-center justify-center bg-noche/94 p-4"
          onClick={cerrar}
        >
          <figure
            className="relative max-h-full w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-4/3 w-full">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-crema/70">
              {foto.alt}
            </figcaption>
          </figure>

          <BotonLightbox
            posicion="left-3 sm:left-6"
            etiqueta="Foto anterior"
            onClick={(e) => {
              e.stopPropagation();
              mover(-1);
            }}
          >
            ‹
          </BotonLightbox>
          <BotonLightbox
            posicion="right-3 sm:right-6"
            etiqueta="Foto siguiente"
            onClick={(e) => {
              e.stopPropagation();
              mover(1);
            }}
          >
            ›
          </BotonLightbox>

          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar la galería"
            className="absolute right-3 top-3 flex size-12 items-center justify-center rounded-sm border border-crema/25 bg-noche/40 text-2xl text-crema transition-colors hover:border-crema sm:right-6 sm:top-6"
          >
            ×
          </button>
        </div>
      )}
    </Section>
  );
}

function BotonLightbox({
  posicion,
  etiqueta,
  onClick,
  children,
}: {
  posicion: string;
  etiqueta: string;
  onClick: (e: React.MouseEvent) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      className={`absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-sm border border-crema/25 bg-noche/40 text-3xl leading-none text-crema transition-colors hover:border-crema ${posicion}`}
    >
      {children}
    </button>
  );
}
