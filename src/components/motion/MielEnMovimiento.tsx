"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LADO_FOTOGRAMA = 400;
const COLUMNAS_SECUENCIA = 5;
const TOTAL_FOTOGRAMAS = 25;

function escucharPreferencia(notificar: () => void): () => void {
  const medio = window.matchMedia("(prefers-reduced-motion: reduce)");
  medio.addEventListener("change", notificar);
  return () => medio.removeEventListener("change", notificar);
}
const leerPreferencia = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const preferenciaServidor = () => true;

/** Veinticinco poses consecutivas: el mielero se eleva mientras el hilo se estira. */
export function MielEnMovimiento() {
  const marco = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [listo, setListo] = useState(false);
  const [error, setError] = useState(false);
  const reducido = useSyncExternalStore(escucharPreferencia, leerPreferencia, preferenciaServidor);

  useGSAP(() => {
    if (reducido || !marco.current) return;
    const contexto = lienzo.current?.getContext("2d");
    if (!contexto) {
      setError(true);
      return;
    }
    const secuencia = new window.Image();
    let cancelado = false;
    let cargada = false;
    let solicitada = false;

    function dibujarFrame(indice: number, opacidad: number): void {
      if (!contexto) return;
      contexto.globalAlpha = opacidad;
      contexto.drawImage(secuencia,
        (indice % COLUMNAS_SECUENCIA) * LADO_FOTOGRAMA,
        Math.floor(indice / COLUMNAS_SECUENCIA) * LADO_FOTOGRAMA,
        LADO_FOTOGRAMA, LADO_FOTOGRAMA, 0, 0, LADO_FOTOGRAMA, LADO_FOTOGRAMA);
    }

    function dibujar(progreso: number): void {
      if (cancelado || !cargada) return;
      const posicion = Math.max(0, Math.min(1, progreso)) * (TOTAL_FOTOGRAMAS - 1);
      const actual = Math.floor(posicion);
      dibujarFrame(actual, 1);
      dibujarFrame(Math.min(actual + 1, TOTAL_FOTOGRAMAS - 1), posicion - actual);
    }

    const recorrido = ScrollTrigger.create({
      trigger: marco.current,
      start: "clamp(top 85%)",
      end: "clamp(bottom 20%)",
      onUpdate: (estado) => dibujar(estado.progress),
      onRefresh: (estado) => dibujar(estado.progress),
    });

    secuencia.onload = () => {
      if (cancelado) return;
      cargada = true;
      dibujar(recorrido.progress);
      setError(false);
      setListo(true);
    };
    secuencia.onerror = () => {
      if (!cancelado) setError(true);
    };
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting || solicitada) return;
      solicitada = true;
      secuencia.src = "/fotos/editorial/miel-secuencia-v3.webp";
      observador.disconnect();
    }, { rootMargin: "300px" });
    observador.observe(marco.current);

    return () => {
      cancelado = true;
      observador.disconnect();
      recorrido.kill();
      secuencia.onload = null;
      secuencia.onerror = null;
    };
  }, { scope: marco, dependencies: [reducido], revertOnUpdate: true });

  return (
    <figure ref={marco}>
      <div className="foto-editorial relative mx-auto aspect-square w-full max-w-lg overflow-hidden bg-monte">
        <Image src="/fotos/editorial/miel-secuencia-poster-v3.webp" alt="Miel oscura cayendo de un mielero de madera sobre un cuenco de cerámica" fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" />
        <canvas ref={lienzo} width={LADO_FOTOGRAMA} height={LADO_FOTOGRAMA} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-200 motion-reduce:transition-none ${listo && !reducido ? "opacity-100" : "opacity-0"}`} />
      </div>
      <p role="status" className="mt-2 text-xs text-crema/80">{error ? "No se pudo cargar la secuencia. La foto sigue disponible; podés recargar la página para volver a intentarlo." : ""}</p>
    </figure>
  );
}
