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

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Vitest.

Sin backend ni base de datos: es un sitio estático. El pedido no se guarda en
ningún lado, se convierte en un mensaje de WhatsApp.

## Cómo está organizado

```
src/
  app/                    layout, página, sitemap, robots, imagen de Open Graph
  components/
    sections/             las secciones de la página, en orden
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

## Lógica del pedido

**La lógica de negocio está separada de la interfaz.** El armado del mensaje de
WhatsApp (`lib/whatsapp.ts`) y el carrito (`lib/cartReducer.ts`) usan funciones
puras. Los tests cubren los casos molestos (carrito vacío, doble click, `localStorage`
bloqueado, pedidos tan largos que WhatsApp los cortaría, precios sin cargar).

## Fotos

Las imágenes de `public/fotos/` son provisorias. Para reemplazarlas, pisá cada
archivo con la foto real respetando el nombre — no hay que tocar código.

Si alguna vez necesitás regenerarlas:

```bash
node scripts/generar-placeholders.mjs
```
