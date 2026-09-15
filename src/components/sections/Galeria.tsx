"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  const [verTodas, setVerTodas] = useState(false);
  const dialogo = useRef<HTMLDivElement>(null);
  const estaAbierta = abierta !== null;

  const cerrar = useCallback(() => setAbierta(null), []);

  const mover = useCallback((paso: number) => {
    setAbierta((actual) => {
      if (actual === null) return null;
      // Recorrido circular: desde la última, "siguiente" vuelve a la primera.
      return (actual + paso + GALERIA.length) % GALERIA.length;
    });
  }, []);

  useEffect(() => {
    if (!estaAbierta) return;

    const focoAnterior = document.activeElement;
    dialogo.current?.querySelector<HTMLButtonElement>('button[aria-label="Cerrar la galería"]')?.focus();

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "Tab") {
        const botones = dialogo.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!botones?.length) return;
        const primero = botones[0];
        const ultimo = botones[botones.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      }
    };

    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alTeclear);

    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", alTeclear);
      if (focoAnterior instanceof HTMLElement) focoAnterior.focus({ preventScroll: true });
    };
  }, [estaAbierta, cerrar, mover]);

  const foto = abierta === null ? null : GALERIA[abierta];

  return (
    <Section id="galeria" tono="hondo">
      <EncabezadoSeccion
        ojo="El apiario"
        titulo="Así se ve la temporada"
        bajada="Nuestra gente, el monte y la cosecha. Un recorrido por el lugar donde empieza cada frasco."
      />

      <p className="mt-6 text-xs text-cacao-suave">Fotos de nuestro apiario · Tocá una imagen para verla completa</p>
      <div className={verTodas ? "mt-5 columns-2 gap-5 md:columns-3 [&>*]:mb-6" : "mt-5 grid grid-cols-2 items-start gap-5 md:grid-cols-3 md:gap-7"}>
        {(verTodas ? GALERIA : GALERIA.slice(0, 6)).map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setAbierta(i)}
            className={`group relative block w-full break-inside-avoid text-left ${!verTodas && i === 0 ? "col-span-full" : ""}`}
            aria-label={`Ampliar foto: ${item.alt}`}
          >
            <div className={`relative w-full overflow-hidden bg-cacao/5 ${!verTodas && i === 0 ? "aspect-[3/2] md:aspect-[2/1]" : PROPORCIONES[item.ratio]}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={!verTodas && i === 0 ? "92vw" : "(max-width: 767px) 44vw, 30vw"}
                className={`object-cover transition-transform duration-300 ease-suave group-hover:scale-[1.025] motion-reduce:transform-none ${!verTodas && i === 0 ? "object-top" : ""}`}
              />
            </div>
            <span className={`mt-3 flex items-start justify-between gap-3 border-t border-cacao/20 pt-2 ${!verTodas ? "font-display text-base" : "text-xs leading-relaxed text-cacao-suave"}`}>{!verTodas ? item.titulo ?? item.alt : item.alt}<span aria-hidden="true" className="font-sans text-sm text-cacao-suave">↗</span></span>
          </button>
        ))}
      </div>

      <button type="button" aria-expanded={verTodas} onClick={() => setVerTodas(!verTodas)}
        className="mt-8 min-h-11 rounded-sm border border-cacao/35 px-6 py-3 text-sm font-semibold transition-colors hover:bg-cacao hover:text-crema">
        {verTodas ? "Mostrar menos fotos" : `Explorar las ${GALERIA.length} fotos del apiario`} <span aria-hidden="true">{verTodas ? "−" : "+"}</span>
      </button>

      {foto && (
        <div
          ref={dialogo}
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
