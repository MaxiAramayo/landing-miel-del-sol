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
- **Logo oficial**: cargado en SVG para cabecera, pie, manifest y datos estructurados.
- **Fotos del apiario y de la cosecha**: 17 fotos reales cargadas de las tandas
  "Apiario 2 25-08" y "COSECHA FOTOS". A todas se les borraron los metadatos:
  las del celular traían el GPS del apiario.
- **Sección "Servicio de polinización"**: nueva, con 5 fotos del lote de colza.
  Entra después de Mayorista y suma link en el menú. Los textos dicen sólo lo
  que vale para cualquier servicio de polinización; las condiciones comerciales
  están pendientes (ver más abajo).
- **Limpieza**: se borraron 26 archivos que nadie usaba —23 placeholders y las 3
  fotos generadas por IA—. Hoy `public/fotos/` tiene 57 archivos y las 57 están
  referenciadas: ni uno de más, ni una referencia rota.
- **Peso de las imágenes**: 24 MB → 14 MB (43% menos) sin pérdida visible. Las
  fotos de celular estaban a 4032 px, que es resolución que nadie descarga.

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

### 5. Las fotos que faltan

📁 `public/fotos/`

De las 37 imágenes provisorias originales quedan **5 a la vista**, todas en la
sección Proceso. Son justo los pasos de la sala de extracción, y en la tanda de
fotos del 25-08 no hay ninguna de adentro de la sala: las fotos de cosecha
terminan cuando las alzas llegan a la puerta.

| Archivo | Qué debería mostrar |
|---|---|
| `proceso/04-desoperculado.jpg` | Sacando el opérculo con cuchillo u horquilla |
| `proceso/05-extraccion.jpg` | Los cuadros en la centrífuga |
| `proceso/06-decantacion.jpg` | La maduradora, el filtrado |
| `proceso/07-maduracion.jpg` | La miel en reposo antes de envasar |
| `proceso/08-envasado.jpg` | Llenando y etiquetando frascos |

**Con una jornada de fotos en la sala se cierra todo esto.** Horizontales,
que se vea la mano trabajando y no sólo la máquina.

Para reemplazarlas: **pisá cada archivo con la foto real, respetando el
nombre**. No hay que tocar nada de código.

También falta una que hoy está cubierta con un reemplazo aproximado:

- `mayorista.jpg` muestra al apicultor apilando alzas en la sala. Sirve, pero lo
  que esa sección pide de verdad es **una caja de frascos lista para despachar**.

Quedan además 23 archivos provisorios que **nadie usa** (`productos/*.jpg` sin
`-catalogo`, `floraciones/*.jpg` sin `-real`, `proceso/01` y `02`,
`apiario/atardecer-apiario`, `floracion-algarrobo` y `miel-cayendo`). No se ven
en el sitio; se pueden borrar sin que cambie nada.

### 5-bis. El catálogo son frascos que no existen

📁 `public/fotos/productos/*-catalogo.jpg`

Las 12 fotos del catálogo están **generadas por IA**, y no muestran tu producto:
son un frasco hexagonal con etiqueta negra y dorada. El tuyo es redondo, con
tapa dorada y etiqueta verde oscuro con letras durazno. Un cliente que compare
la web con el frasco que recibe ve dos productos distintos.

Es lo que más conviene resolver después de las fotos de la sala, porque el
catálogo es donde se decide la compra. Con una tanda de fotos de frasco sobre
fondo neutro se cierra: uno por producto, cuadradas.

Mientras tanto hay tres fotos reales de frasco ya cargadas que sirven de
referencia de cómo se ve de verdad: `apiario/frascos-terminados.jpg`,
`apiario/frascos-en-colmena.jpg` y `frasco-fallback.jpg`.

No las reemplacé yo con esas tres porque los 12 productos quedarían con la
misma foto, y de polen, propóleo, cera y miel en panal no hay ninguna.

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

### 8-bis. Las dos fotos de colza que quedan en el monte

Las fotos del campo de colza ahora tienen su lugar: la sección de polinización.
De las cuatro que estaban ilustrando el monte, dos se mudaron ahí
(`polinizacion/revision-en-el-lote.jpg` y `colmenas-y-cielo.jpg`) y salieron de
la galería del apiario, que bajó de 27 a 23 fotos y quedó siendo sólo monte.
El paso 2 del proceso, "Cosecha de alzas", también mostraba el lote de colza:
ahora muestra un alza cargada de abejas del monte.

**Quedan dos, y son las más visibles:**

| Dónde | Archivo | Qué dice el texto al lado |
|---|---|---|
| Hero | `apiario/apiario-propio.jpg` | "Miel pura del monte santiagueño" |
| Nosotros | `apiario/campo-colmenas-propio.jpg` | "entre el algarrobo y el mistol del Chaco seco" |

Las dejé porque cambiar la foto del hero es la decisión más visible del sitio y
es tuya. Si querés que sean del monte, son dos líneas:

- Hero (`src/components/sections/Hero.tsx`, línea 49) → `/fotos/apiario/apicultora-frascos.jpg`
- Nosotros (`src/components/sections/Nosotros.tsx`, línea 47) → `/fotos/apiario/trabajo-en-equipo.jpg`

Ojo: el hero también aparece en el JSON-LD como imagen principal del negocio
(`DatosEstructurados.tsx`), así que si se cambia, conviene cambiarlo ahí también.

### 8-ter. Lo que falta definir del servicio de polinización

📄 `src/data/site.ts` → `POLINIZACION`

Que el servicio existe ya está en la web. Lo que no está, porque sólo vos lo
sabés:

- **Colmenas por hectárea** y **precio** del servicio.
- **Qué cultivos** toman además de colza.
- **Hasta dónde llegan**: hoy el JSON-LD declara Santiago del Estero y el país,
  que es lo único que se podía afirmar.

Mientras siga así, la sección manda todo a WhatsApp, que es lo correcto: mejor
eso que publicar un número inventado. Cuando los tengas, se agregan como puntos
en `POLINIZACION.puntos`.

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

El visor 3D fue retirado a pedido del dueño. Las fotografías del producto deben
respetar el envase y la etiqueta reales; revisar el peso y los textos pequeños
antes de publicar imágenes publicitarias generadas.

---

## Una advertencia sobre los textos

Ningún texto del sitio le atribuye a la miel, al polen o al propóleo
propiedades curativas, preventivas ni terapéuticas. Eso es a propósito por dos
razones: no es honesto afirmarlo sin respaldo, y el **Código Alimentario
Argentino no permite ese tipo de declaraciones en alimentos**.

Describimos composición, origen y proceso —que es lo que realmente diferencia a
tu miel— y no efectos sobre la salud. Si sumás textos propios, conviene
mantener el mismo criterio.
