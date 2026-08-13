import { createElement } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type Variante = "oro" | "whatsapp" | "contorno" | "contorno-claro" | "sutil";
type Tamano = "sm" | "md" | "lg";

/**
 * `min-h-11` (44 px) en todas las variantes: es el mínimo táctil recomendado.
 * Casi todo el tráfico va a ser mobile, así que ningún botón puede quedar
 * por debajo, ni siquiera el chico.
 */
const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border font-bold uppercase tracking-[0.08em] " +
  "transition-[transform,background-color,color,border-color] duration-200 ease-suave " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

const VARIANTES: Record<Variante, string> = {
  oro: "border-oro bg-oro text-noche hover:border-oro-claro hover:bg-oro-claro",
  whatsapp: "border-whatsapp bg-whatsapp text-crema-suave hover:border-whatsapp-hondo hover:bg-whatsapp-hondo",
  contorno: "border-cacao/35 text-cacao hover:border-cacao hover:bg-cacao hover:text-crema",
  "contorno-claro": "border-crema/45 text-crema hover:border-crema hover:bg-crema hover:text-monte",
  sutil: "border-cacao/10 bg-cacao/8 text-cacao hover:bg-cacao/14",
};

const TAMANOS: Record<Tamano, string> = {
  sm: "px-4 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-4 text-sm",
};

type BotonProps<T extends ElementType> = {
  as?: T;
  variante?: Variante;
  tamano?: Tamano;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Boton<T extends ElementType = "button">({
  as,
  variante = "oro",
  tamano = "md",
  className,
  children,
  ...props
}: BotonProps<T>) {
  const clases = `${BASE} ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className ?? ""}`;

  // Se usa `createElement` en lugar de `<Componente>` porque, con una etiqueta
  // JSX de tipo `ElementType`, TypeScript intersecta las props de toda la unión
  // de elementos posibles y `children` termina resolviendo a `never` (hay
  // elementos como <br> que no aceptan hijos). Las props del llamador siguen
  // tipadas por `BotonProps<T>`, así que no se pierde seguridad.
  return createElement(as ?? "button", { className: clases, ...props }, children);
}

export function IconoWhatsApp({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24a8.18 8.18 0 0 1 5.82 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23z" />
    </svg>
  );
}
