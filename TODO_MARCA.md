# Qué falta para publicar

El sitio está terminado y funciona. Lo que sigue son los datos y archivos que
sólo vos podés aportar. Están ordenados por urgencia: los **bloqueantes** hay
que resolverlos sí o sí antes de que la web sea pública, el resto se puede ir
completando después.

---

## ✅ Ya cargados

- **WhatsApp**: `(3854) 43-6338` → en el código va como `5493854436338`.
  Los botones de toda la web ya apuntan ahí.
- **Instagram**: `@mieldelsol`.

---

## 🔴 Bloqueantes

### 1. Dominio real

📄 `src/data/site.ts` → `SITIO.url`

Sigue en `https://www.mieldelsol.com.ar`, que es provisorio. Se usa para tres
cosas: la URL canónica que le declaramos a Google, el `sitemap.xml` y la vista
previa cuando alguien comparte el link por WhatsApp.

**Se puede desarrollar y mirar el sitio sin esto**, pero no publicarlo: si sale
a producción con un dominio que no es el suyo, Google indexa direcciones que no
existen y la vista previa al compartir queda rota.

Cuando lo tengas, cambiá esa única línea.

### 2. Correo

📄 `src/data/site.ts` → `CONTACTO.email`

`hola@mieldelsol.com.ar` está sin confirmar y probablemente dependa del dominio.
Si por ahora no hay casilla propia, decime y lo saco de la sección de contacto y
del footer en lugar de mostrar una dirección que rebota.

---

## 🟡 Importante

### 4. El logo

📄 `src/components/ui/Logo.tsx`

Ahora mismo el logo es una **reconstrucción en SVG** que hice mirando el tuyo:
misma composición (sol, abeja, laureles), pero la tipografía manuscrita de "Miel
del Sol" no se puede reproducir sin el archivo de fuente.

Para poner el verdadero: dejá el archivo en `public/brand/logo.svg` y en el
header (`src/components/layout/Header.tsx`) y el hero
(`src/components/sections/Hero.tsx`) reemplazá `<Logo />` por un
`<Image src="/brand/logo.svg" … />`. Sólo esos dos lugares y el footer lo usan.

**Preferible SVG antes que PNG**: escala sin pixelarse y pesa mucho menos.

### 5. Las fotos

📁 `public/fotos/`

Hay **37 imágenes provisorias** generadas por código, todas con el cartel "FOTO
PENDIENTE". Para reemplazarlas: **pisá cada archivo con la foto real,
respetando el nombre**. No hay que tocar nada de código.

Los nombres dicen qué va en cada lugar. Las que más se notan:

| Archivo | Qué debería mostrar |
|---|---|
| `productos/*.jpg` | Cada producto del catálogo, fondo neutro, cuadrada |
| `proceso/01…08-*.jpg` | Los 8 pasos, en orden, horizontales |
| `floraciones/*.jpg` | Cada especie en flor, verticales |
| `apiario/*.jpg` | Colmenas, cuadros, el campo — para la galería |
| `frasco-fallback.jpg` | Un frasco lindo: se muestra si el celular no soporta 3D |

Los textos `alt` de la galería (`src/data/galeria.ts`) describen la foto ideal
para cada slot; te sirven de guía al elegirlas.

### 6. Precios

📄 `src/data/products.ts`

Todos los productos tienen `precio: null`, así que la web muestra **"Consultar"**
y el carrito arma el pedido por cantidades. Es una decisión deliberada: preferí
eso a inventar importes que después te obliguen a desdecirte.

Cuando tengas la lista, cambiá `null` por el número en pesos, sin centavos ni
puntos:

```ts
{ id: "500", cantidad: 500, unidad: "g", precio: 8500, destacada: true },
```

**Se puede hacer de a uno.** Cada producto con precio pasa solo a mostrarlo y a
sumar al total; los que sigan en `null` se muestran como "Consultar" y el
mensaje de WhatsApp los marca "a confirmar". No hace falta cargarlos todos
juntos.

### 7. RENAPA

📄 `src/data/site.ts` → `CONTACTO.renapa`

Dice "En trámite". Si ya tenés el número, ponelo: aparece en el footer y en la
sección de contacto, y es de las cosas que más confianza generan en alimentos.

---

## 🟢 Para revisar con calma

### 8. Las floraciones

📄 `src/data/floraciones.ts`

Escribí las fichas con la flora melífera típica del Chaco seco santiagueño
—algarrobo, mistol, tusca, chañar, quebracho blanco— con sus meses y perfiles
de cata. **Es un borrador informado, no un relevamiento de tu campo.**

Revisá sobre todo:

- Si esas son realmente tus floraciones (¿te falta alguna? ¿sobra alguna?).
- Los meses: los puse según la temporada típica de la región.
- Las notas de cata: eso sólo lo sabés vos, que la probás.

### 9. El proceso

📄 `src/data/proceso.ts`

Los 8 pasos describen una extracción en frío estándar. Ajustá tiempos, equipos
y controles a lo que realmente hacen en la sala. El paso de maduración, por
ejemplo, dice "entre tres y siete días": corregilo si en tu caso es otro.

### 10. Preguntas frecuentes

📄 `src/data/faq.ts`

Revisá sobre todo **envíos** y **formas de pago**, que dependen de cómo
trabajen. Puse "efectivo y transferencia".

### 11. Condiciones mayoristas

📄 `src/data/site.ts` → `MAYORISTA`

El mínimo está en 12 unidades y el descuento dice "a convenir según volumen".
El mínimo no es sólo texto: **el carrito bloquea el envío del pedido mayorista
hasta alcanzarlo**, así que si cambiás el número cambiás el comportamiento.

---

## Sobre la etiqueta que me mostraste

Dos cosas que conviene resolver antes de mandar a imprimir:

1. **El arte dice "Peso neto 300 g" y "Porciones por envase: 15"**, pero los
   tamaños que elegiste son 250 / 500 / 1000 g. Ninguno coincide. Cada tamaño
   necesita su propio arte: cambia el peso neto, cambian las porciones por
   envase, y cambia la altura física de la etiqueta.

2. **Los datos de contacto del arte son de relleno**: `+54 9 385 123 4567`,
   `RENAPA N° XXXXXX`, `www.mieldelsol.com.ar`, `hola@mieldelsol.com.ar`.
   Los reales, ya confirmados, son **(3854) 43-6338** y **@mieldelsol**. Ojo con
   el código de área: el arte dice 385 (capital) y Frías es 3854.

En la web esto no te bloquea: la etiqueta del frasco 3D **se dibuja por código**
y toma el peso correcto de cada tamaño automáticamente. Si más adelante querés
usar los artes reales como textura, se cargan desde `public/brand/`.

---

## Una advertencia sobre los textos

Ningún texto del sitio le atribuye a la miel, al polen o al propóleo
propiedades curativas, preventivas ni terapéuticas. Eso es a propósito por dos
razones: no es honesto afirmarlo sin respaldo, y el **Código Alimentario
Argentino no permite ese tipo de declaraciones en alimentos**.

Describimos composición, origen y proceso —que es lo que realmente diferencia a
tu miel— y no efectos sobre la salud. Si sumás textos propios, conviene
mantener el mismo criterio.
