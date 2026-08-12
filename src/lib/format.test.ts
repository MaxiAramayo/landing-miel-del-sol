import { describe, expect, it } from "vitest";
import {
  formatearPrecio,
  formatearPrecioOpcional,
  formatearPresentacion,
  pluralizar,
} from "@/lib/format";

describe("formatearPrecio", () => {
  it("agrupa los miles con punto, como se escribe en Argentina", () => {
    expect(formatearPrecio(12000)).toBe("$12.000");
    expect(formatearPrecio(1250000)).toBe("$1.250.000");
  });

  it("no muestra centavos", () => {
    expect(formatearPrecio(9999.49)).toBe("$9.999");
    expect(formatearPrecio(9999.5)).toBe("$10.000");
  });

  it("maneja el cero sin romperse", () => {
    expect(formatearPrecio(0)).toBe("$0");
  });

  it("degrada a 'Consultar' ante un número inválido en vez de mostrar $NaN", () => {
    expect(formatearPrecio(Number.NaN)).toBe("Consultar");
    expect(formatearPrecio(Number.POSITIVE_INFINITY)).toBe("Consultar");
  });
});

describe("formatearPrecioOpcional", () => {
  it("traduce null a 'Consultar'", () => {
    expect(formatearPrecioOpcional(null)).toBe("Consultar");
  });

  it("formatea normalmente cuando hay precio", () => {
    expect(formatearPrecioOpcional(8500)).toBe("$8.500");
  });
});

describe("formatearPresentacion", () => {
  it("muestra gramos por debajo del kilo", () => {
    expect(formatearPresentacion(250, "g")).toBe("250 g");
    expect(formatearPresentacion(500, "g")).toBe("500 g");
    expect(formatearPresentacion(999, "g")).toBe("999 g");
  });

  it("pasa a kilos desde los 1000 g, porque '1000 g' se lee mal en una etiqueta", () => {
    expect(formatearPresentacion(1000, "g")).toBe("1 kg");
    expect(formatearPresentacion(1500, "g")).toBe("1,5 kg");
  });

  it("respeta mililitros sin convertir", () => {
    expect(formatearPresentacion(30, "ml")).toBe("30 ml");
  });

  it("pluraliza las unidades sueltas", () => {
    expect(formatearPresentacion(1, "u")).toBe("1 unidad");
    expect(formatearPresentacion(3, "u")).toBe("3 unidades");
  });
});

describe("pluralizar", () => {
  it("usa el singular sólo en el uno", () => {
    expect(pluralizar(1, "unidad", "unidades")).toBe("unidad");
    expect(pluralizar(0, "unidad", "unidades")).toBe("unidades");
    expect(pluralizar(2, "unidad", "unidades")).toBe("unidades");
  });
});
