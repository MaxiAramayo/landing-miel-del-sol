# Miel del Sol — landing

Sitio de Miel del Sol, emprendimiento apícola de Frías, Santiago del Estero.
Una sola página: qué hacen, de qué floraciones es cada miel, cómo la producen,
el catálogo completo y un pedido que se cierra por WhatsApp.

> **Antes de publicar leé [TODO_MARCA.md](TODO_MARCA.md)**: ahí está lo que
> falta completar (número de WhatsApp real, fotos, logo, precios).

## Arrancar

```bash
pnpm install
```

```bash
pnpm dev
```

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo en http://localhost:3000 |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build |
| `pnpm test` | Tests unitarios (Vitest) |
| `pnpm typecheck` | Chequeo de tipos |
| `pnpm lint` | ESLint |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 ·
React Three Fiber para el frasco 3D · Vitest.

Sin backend ni base de datos: es un sitio estático. El pedido no se guarda en
ningún lado, se convierte en un mensaje de WhatsApp.

## Cómo está organizado

```
src/
  app/                    layout, página, sitemap, robots, imagen de Open Graph
  components/
    sections/             las secciones de la página, en orden
    jar3d/                el visor 3D del frasco
    cart/                 carrito y panel de pedido
    layout/               header, footer, botón flotante de WhatsApp
    ui/                   botones, secciones, logo
  data/                   ← todo el contenido editable vive acá
  lib/                    lógica pura: carrito, mensaje de WhatsApp, formato
scripts/
  generar-placeholders.mjs  genera las fotos provisorias
```

**Para cambiar textos, productos o precios no hace falta tocar componentes:**
está todo en `src/data/`. Cada archivo tiene comentarios explicando qué es
borrador y qué está confirmado.

## Dos decisiones que conviene conocer

**La lógica de negocio está separada de la interfaz.** El armado del mensaje de
WhatsApp (`lib/whatsapp.ts`), el carrito (`lib/cartReducer.ts`) y la geometría
del frasco (`components/jar3d/jarProfile.ts`) son funciones puras, sin React ni
WebGL. Por eso se pueden testear de verdad: los 84 tests corren en menos de un
segundo y cubren los casos molestos (carrito vacío, doble click, `localStorage`
bloqueado, pedidos tan largos que WhatsApp los cortaría, precios sin cargar).

**El frasco 3D se genera por código, no es un modelo importado.** El perfil del
frasco se describe con números en `jarProfile.ts` y three.js lo revoluciona. No
hay ningún `.glb` que descargar ni que nadie pueda editar. Los tres tamaños son
proporciones distintas —el de 1 kg es más esbelto que el de 250 g, como en la
góndola— y cada uno entra su contenido nominal con algo de aire, lo cual está
verificado en los tests.

El visor no entra en el bundle inicial: three.js se descarga recién cuando la
sección se acerca a la pantalla, y el `<canvas>` se desmonta al alejarse. Si el
navegador no soporta WebGL, se muestra una foto en su lugar.

## Fotos

Las imágenes de `public/fotos/` son provisorias. Para reemplazarlas, pisá cada
archivo con la foto real respetando el nombre — no hay que tocar código.

Si alguna vez necesitás regenerarlas:

```bash
node scripts/generar-placeholders.mjs
```
