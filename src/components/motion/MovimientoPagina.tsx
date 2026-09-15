"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Mejora progresiva: el HTML nunca depende de GSAP para ser visible. */
export function MovimientoPagina({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const contenedor = raiz.current;
    if (!contenedor) return;
    const medios = gsap.matchMedia();
    const aplicarParallax = (desplazamiento: number, suavizado: number) => {
      contenedor.querySelectorAll<HTMLElement>("[data-parallax]").forEach((marco) => {
        const capa = marco.querySelector("[data-parallax-capa]");
        if (!capa) return;

        gsap.fromTo(capa, { yPercent: -desplazamiento }, {
          yPercent: desplazamiento, ease: "none", scrollTrigger: {
            trigger: marco, start: "clamp(top bottom)", end: "clamp(bottom top)",
            scrub: suavizado, invalidateOnRefresh: true,
          },
        });
      });
    };
    medios.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { duration: 0.7, ease: "power3.out" } })
        .from(contenedor.querySelectorAll("[data-hero-entrada]"), { y: 28, stagger: 0.09, clearProps: "transform" }, 0)
        .from(contenedor.querySelector("[data-hero-imagen]"), { scale: 1.045, duration: 1.1, clearProps: "transform" }, 0);
      contenedor.querySelectorAll<HTMLElement>("[data-reveal]").forEach((bloque) => {
        gsap.from(bloque, {
          y: 24, duration: 0.65, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: bloque, start: "top 92%", once: true },
        });
      });
      contenedor.querySelectorAll<HTMLElement>("[data-proceso-paso]").forEach((paso) => {
        ScrollTrigger.create({ trigger: paso, start: "top 60%", end: "bottom 60%", toggleClass: "paso-activo" });
      });
      const recorrido = contenedor.querySelector("[data-proceso-recorrido]");
      if (recorrido) gsap.fromTo(contenedor.querySelector("[data-proceso-progreso]"),
        { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: {
          trigger: recorrido, start: "top 60%", end: "bottom 60%", scrub: true,
        } });
    });
    medios.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      aplicarParallax(5, 0.5);
    });
    medios.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      aplicarParallax(9, 0.45);
    });
    // Filtros, galería y acordeones cambian la altura de la página.
    let cuadro = 0;
    const observador = new ResizeObserver(() => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observador.observe(contenedor);
    return () => { observador.disconnect(); cancelAnimationFrame(cuadro); medios.revert(); };
  }, { scope: raiz });
  return <div ref={raiz}>{children}</div>;
}
