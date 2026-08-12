import Image from "next/image";

/**
 * Respaldo del visor: una foto del frasco.
 *
 * Se usa cuando no hay WebGL disponible o cuando la escena falla. La idea es que
 * nadie se quede mirando un hueco: el producto se ve igual, sólo que quieto.
 */
export function JarFallback({ motivo }: { motivo?: "sin-webgl" | "error" }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-carbon">
      <Image
        src="/fotos/frasco-fallback.jpg"
        alt="Frasco de miel pura de Miel del Sol"
        fill
        sizes="(max-width: 1024px) 92vw, 46vw"
        className="object-cover opacity-95"
        priority={false}
      />
      {motivo && (
        <p className="absolute inset-x-0 bottom-0 bg-noche/80 px-4 py-2.5 text-center text-xs text-crema/70">
          {motivo === "sin-webgl"
            ? "Tu navegador no admite la vista 3D. Te mostramos la foto del producto."
            : "No pudimos cargar la vista 3D. Te mostramos la foto del producto."}
        </p>
      )}
    </div>
  );
}
