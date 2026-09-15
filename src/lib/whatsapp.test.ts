import { describe, expect, it } from "vitest";
import {
  LIMITE_MENSAJE_CODIFICADO,
  construirEnlaceWhatsApp,
  enlaceConsulta,
  normalizarNumeroWhatsApp,
  prepararPedido,
} from "@/lib/whatsapp";
import type { EstadoCarrito, ItemCarrito } from "@/lib/tipos";

const CONFIG = { numero: "5493854112233", minimoMayorista: 12 };

function item(over: Partial<ItemCarrito> = {}): ItemCarrito {
  return {
    clave: "miel-monte::500",
    productoId: "miel-monte",
    presentacionId: "500",
    nombre: "Miel del monte",
    presentacion: "500 g",
    precio: 8000,
    cantidad: 1,
    ...over,
  };
}

function carrito(items: ItemCarrito[], modo: EstadoCarrito["modo"] = "minorista"): EstadoCarrito {
  return { items, modo };
}

describe("normalizarNumeroWhatsApp", () => {
  it("deja sólo dígitos: wa.me rechaza +, espacios y guiones", () => {
    expect(normalizarNumeroWhatsApp("+54 9 3854 11-2233")).toBe("5493854112233");
    expect(normalizarNumeroWhatsApp("(3854) 11-2233")).toBe("3854112233");
  });

  it("devuelve cadena vacía si no hay ningún dígito", () => {
    expect(normalizarNumeroWhatsApp("sin números")).toBe("");
  });
});

describe("construirEnlaceWhatsApp", () => {
  it("arma una URL wa.me con el texto codificado", () => {
    const enlace = construirEnlaceWhatsApp("+54 9 3854 11-2233", "Hola, ¿cómo va?");
    expect(enlace.startsWith("https://wa.me/5493854112233?text=")).toBe(true);
    expect(enlace).not.toContain(" ");
  });

  it("codifica saltos de línea y acentos para que el mensaje llegue entero", () => {
    const enlace = construirEnlaceWhatsApp("549385", "línea 1\nlínea 2");
    expect(enlace).toContain("%0A");
    expect(enlace).toContain("l%C3%ADnea");
  });

  it("no deja escapar caracteres que romperían la query string", () => {
    const enlace = construirEnlaceWhatsApp("549385", "a&b=c?d#e");
    const query = enlace.split("?text=")[1];
    expect(query).not.toContain("&");
    expect(query).not.toContain("#");
    expect(decodeURIComponent(query)).toBe("a&b=c?d#e");
  });
});

describe("prepararPedido · bloqueos", () => {
  it("bloquea el envío con el carrito vacío", () => {
    const pedido = prepararPedido(carrito([]), CONFIG);
    expect(pedido.puedeEnviar).toBe(false);
    expect(pedido.motivoBloqueo).toBe("carrito-vacio");
  });

  it("bloquea un pedido mayorista por debajo del mínimo e informa cuánto falta", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 5 })], "mayorista"), CONFIG);
    expect(pedido.puedeEnviar).toBe(false);
    expect(pedido.motivoBloqueo).toBe("minimo-mayorista");
    expect(pedido.faltanUnidades).toBe(7);
  });

  it("habilita el envío al alcanzar justo el mínimo mayorista", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 12 })], "mayorista"), CONFIG);
    expect(pedido.puedeEnviar).toBe(true);
    expect(pedido.cumpleMinimo).toBe(true);
    expect(pedido.faltanUnidades).toBe(0);
  });

  it("no aplica mínimo en modo minorista", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 1 })], "minorista"), CONFIG);
    expect(pedido.puedeEnviar).toBe(true);
    expect(pedido.faltanUnidades).toBe(0);
  });
});

describe("prepararPedido · texto", () => {
  it("lista cada producto con presentación, cantidad e importe", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 2 })]), CONFIG);
    expect(pedido.texto).toContain("• Miel del monte — 500 g × 2 — $16.000");
  });

  it("marca 'a confirmar' las líneas sin precio en vez de mostrar $0", () => {
    const pedido = prepararPedido(carrito([item({ precio: null, cantidad: 2 })]), CONFIG);
    expect(pedido.texto).toContain("a confirmar");
    expect(pedido.texto).not.toContain("$0");
  });

  it("cuando ningún producto tiene precio, no inventa un total", () => {
    const pedido = prepararPedido(
      carrito([item({ precio: null, cantidad: 2 }), item({ clave: "x", precio: null })]),
      CONFIG,
    );
    expect(pedido.texto).toContain("*Total: 3 unidades* (precios a confirmar)");
    expect(pedido.texto).not.toContain("$0");
  });

  it("suma lo conocido y avisa aparte lo pendiente en un pedido mixto", () => {
    const pedido = prepararPedido(
      carrito([item({ cantidad: 2 }), item({ clave: "x", precio: null, cantidad: 1 })]),
      CONFIG,
    );
    expect(pedido.texto).toContain("*Total: 3 unidades — $16.000* (+ 1 ítem a confirmar)");
  });

  it("distingue el pedido mayorista del minorista en el texto", () => {
    expect(prepararPedido(carrito([item()]), CONFIG).texto).toContain("*minorista*");
    const pedidoMayorista = prepararPedido(carrito([item({ cantidad: 12 })], "mayorista"), CONFIG);
    expect(pedidoMayorista.texto).toContain("*por mayor*");
    expect(pedidoMayorista.texto).toContain("precio mayorista a confirmar");
    expect(pedidoMayorista.texto).not.toContain("$96.000");
  });

  it("singulariza correctamente una sola unidad", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 1 })]), CONFIG);
    expect(pedido.texto).toContain("1 unidad ");
    expect(pedido.texto).not.toContain("1 unidades");
  });
});

describe("prepararPedido · límite de longitud", () => {
  const carritoLargo = carrito(
    Array.from({ length: 40 }, (_, i) =>
      item({ clave: `producto-${i}::500`, nombre: `Miel de floración número ${i}`, cantidad: 3 }),
    ),
  );

  it("no resume un pedido normal", () => {
    const pedido = prepararPedido(carrito([item({ cantidad: 2 })]), CONFIG);
    expect(pedido.resumido).toBe(false);
  });

  it("resume un pedido demasiado largo antes de que WhatsApp lo corte solo", () => {
    const pedido = prepararPedido(carritoLargo, CONFIG);
    expect(pedido.resumido).toBe(true);
    expect(pedido.texto).toContain("40 productos distintos");
    expect(pedido.texto).toContain("120 unidades");
  });

  it("el mensaje codificado nunca supera el límite, ni en el peor caso", () => {
    const pedido = prepararPedido(carritoLargo, CONFIG);
    expect(encodeURIComponent(pedido.texto).length).toBeLessThanOrEqual(
      LIMITE_MENSAJE_CODIFICADO,
    );
  });

  it("sigue siendo enviable aunque se haya resumido", () => {
    expect(prepararPedido(carritoLargo, CONFIG).puedeEnviar).toBe(true);
  });
});

describe("prepararPedido · totales y enlace", () => {
  it("expone los totales que la UI necesita", () => {
    const pedido = prepararPedido(
      carrito([item({ cantidad: 2 }), item({ clave: "x", precio: null, cantidad: 4 })]),
      CONFIG,
    );
    expect(pedido).toMatchObject({
      lineas: 2,
      unidades: 6,
      totalConocido: 16000,
      lineasSinPrecio: 1,
    });
  });

  it("el enlace apunta al número configurado y trae el mismo texto", () => {
    const pedido = prepararPedido(carrito([item()]), CONFIG);
    expect(pedido.enlace.startsWith("https://wa.me/5493854112233?text=")).toBe(true);
    expect(decodeURIComponent(pedido.enlace.split("?text=")[1])).toBe(pedido.texto);
  });
});

describe("enlaceConsulta", () => {
  it("arma un enlace sin pedido para las consultas sueltas", () => {
    expect(enlaceConsulta()).toContain("https://wa.me/");
  });

  it("acepta un mensaje propio por sección", () => {
    const enlace = enlaceConsulta("Consulta por venta mayorista");
    expect(decodeURIComponent(enlace.split("?text=")[1])).toBe("Consulta por venta mayorista");
  });
});
