"use client";

import { useEffect, useState } from "react";
import { NAVEGACION } from "@/data/site";
import { useCarrito } from "@/components/cart/CartProvider";
import { Logo } from "@/components/ui/Logo";
import { pluralizar } from "@/lib/format";

export function Header() {
  const [desplazado, setDesplazado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { totales, abrirPanel } = useCarrito();

  // El header arranca sobre la fotografía y toma cuerpo al dejar el hero.
  useEffect(() => {
    const alScrollear = () => setDesplazado(window.scrollY > 24);
    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  // Cerrar el menú con Escape, como cualquier overlay.
  useEffect(() => {
    if (!menuAbierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuAbierto(false);
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [menuAbierto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ease-suave ${
        desplazado || menuAbierto
          ? "border-crema/15 bg-monte/96 backdrop-blur-md"
          : "border-transparent bg-monte/78 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none"
      }`}
    >
      <div className="contenedor flex h-20 items-center justify-between gap-4 py-3">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-oro"
          aria-label="Miel del Sol, ir al inicio"
        >
          <Logo className="w-8 shrink-0" titulo="" />
          <span className="font-display text-lg font-medium leading-none text-crema">
            Miel del Sol
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAVEGACION.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="py-2 text-xs font-bold uppercase tracking-[0.08em] text-crema/78 transition-colors hover:text-oro"
                >
                  {item.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={abrirPanel}
            className="relative flex min-h-11 items-center gap-2 rounded-sm border border-oro px-4 text-xs font-bold uppercase tracking-[0.08em] text-oro transition-colors hover:bg-oro hover:text-noche"
            aria-label={
              totales.unidades > 0
                ? `Abrir pedido, ${totales.unidades} ${pluralizar(totales.unidades, "unidad", "unidades")}`
                : "Abrir pedido, vacío"
            }
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M6 7h12l-1 12.5a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 7Zm3 0V5.6A3 3 0 0 1 12 2.7a3 3 0 0 1 3 2.9V7"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="hidden sm:inline">Pedido</span>
            {totales.unidades > 0 && (
              <span className="ml-1 border-l border-current/30 pl-2 text-[0.68rem] font-bold">
                {totales.unidades > 99 ? "99+" : totales.unidades}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            className="flex size-11 items-center justify-center rounded-sm border border-crema/25 text-crema transition-colors hover:border-crema lg:hidden"
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
              <path
                d={menuAbierto ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!menuAbierto}
        className="border-t border-crema/15 bg-monte/98 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Principal móvil" className="contenedor py-3">
          <ul className="flex flex-col">
            {NAVEGACION.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuAbierto(false)}
                  className="flex min-h-12 items-center border-b border-crema/8 text-crema/85 transition-colors hover:text-oro"
                >
                  {item.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
