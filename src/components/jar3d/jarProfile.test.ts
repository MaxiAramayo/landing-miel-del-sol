import { describe, expect, it } from "vitest";
import { TAMANOS_3D, type Tamano3D } from "@/data/products";
import {
  DENSIDAD_MIEL,
  PERFILES,
  alturaTotal,
  capacidadAproximadaMl,
  generarPerfilFrasco,
  generarPerfilMiel,
  metricasEtiqueta,
  metricasTapa,
} from "@/components/jar3d/jarProfile";

const TAMANOS = TAMANOS_3D as readonly Tamano3D[];

describe("PERFILES", () => {
  it("define un perfil para cada tamaño ofrecido", () => {
    for (const tamano of TAMANOS) {
      expect(PERFILES[tamano]).toBeDefined();
      expect(PERFILES[tamano].gramos).toBe(tamano);
    }
  });

  it("crece de forma monótona: más contenido, frasco más grande", () => {
    const ordenados = TAMANOS.map((t) => PERFILES[t]);
    for (let i = 1; i < ordenados.length; i++) {
      expect(ordenados[i].radioCuerpo).toBeGreaterThan(ordenados[i - 1].radioCuerpo);
      expect(alturaTotal(ordenados[i])).toBeGreaterThan(alturaTotal(ordenados[i - 1]));
    }
  });

  it("no es el mismo frasco escalado: el grande es proporcionalmente más esbelto", () => {
    const esbeltez = (t: Tamano3D) => alturaTotal(PERFILES[t]) / (PERFILES[t].radioCuerpo * 2);
    expect(esbeltez(1000)).toBeGreaterThan(esbeltez(250));
  });

  it("cada frasco entra su contenido nominal, con algo de aire y nada más", () => {
    for (const tamano of TAMANOS) {
      const gramosQueEntran = capacidadAproximadaMl(PERFILES[tamano]) * DENSIDAD_MIEL;
      // Tiene que entrar el contenido declarado...
      expect(gramosQueEntran).toBeGreaterThanOrEqual(tamano);
      // ...pero un frasco que entra 50% de más se vería medio vacío.
      expect(gramosQueEntran).toBeLessThan(tamano * 1.5);
    }
  });

  it("el vidrio tiene espesor y no supera el radio del cuello", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      expect(p.espesor).toBeGreaterThan(0);
      expect(p.espesor).toBeLessThan(p.radioCuello / 2);
    }
  });
});

describe("generarPerfilFrasco", () => {
  it("empieza y termina sobre el eje, para que el sólido quede cerrado", () => {
    for (const tamano of TAMANOS) {
      const perfil = generarPerfilFrasco(PERFILES[tamano]);
      expect(perfil[0].x).toBe(0);
      expect(perfil[perfil.length - 1].x).toBe(0);
    }
  });

  it("ningún radio es negativo", () => {
    for (const tamano of TAMANOS) {
      for (const punto of generarPerfilFrasco(PERFILES[tamano])) {
        expect(punto.x).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("nunca sobrepasa el radio del cuerpo", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      for (const punto of generarPerfilFrasco(p)) {
        expect(punto.x).toBeLessThanOrEqual(p.radioCuerpo + 1e-9);
      }
    }
  });

  it("se mantiene dentro de la altura declarada", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      for (const punto of generarPerfilFrasco(p)) {
        expect(punto.y).toBeGreaterThanOrEqual(-1e-9);
        expect(punto.y).toBeLessThanOrEqual(alturaTotal(p) + 1e-9);
      }
    }
  });

  it("sube por fuera hasta la boca y después baja por dentro", () => {
    const perfil = generarPerfilFrasco(PERFILES[500]);
    const alturas = perfil.map((p) => p.y);
    const indiceBoca = alturas.indexOf(Math.max(...alturas));

    // Tramo externo: nunca desciende.
    for (let i = 1; i <= indiceBoca; i++) {
      expect(alturas[i]).toBeGreaterThanOrEqual(alturas[i - 1] - 1e-9);
    }
    // Tramo interno: nunca asciende.
    for (let i = indiceBoca + 1; i < alturas.length; i++) {
      expect(alturas[i]).toBeLessThanOrEqual(alturas[i - 1] + 1e-9);
    }
  });

  it("genera suficientes puntos para que el hombro se vea curvo y no facetado", () => {
    const perfil = generarPerfilFrasco(PERFILES[500]);
    expect(perfil.length).toBeGreaterThan(30);
    expect(perfil.length).toBeLessThan(120);
  });

  it("no repite puntos consecutivos, que producirían normales degeneradas", () => {
    for (const tamano of TAMANOS) {
      const perfil = generarPerfilFrasco(PERFILES[tamano]);
      for (let i = 1; i < perfil.length; i++) {
        const dx = perfil[i].x - perfil[i - 1].x;
        const dy = perfil[i].y - perfil[i - 1].y;
        expect(Math.hypot(dx, dy)).toBeGreaterThan(1e-6);
      }
    }
  });
});

describe("generarPerfilMiel", () => {
  it("queda dentro del vidrio, nunca lo atraviesa", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      const radioInterno = p.radioCuerpo - p.espesor;
      for (const punto of generarPerfilMiel(p)) {
        expect(punto.x).toBeLessThan(radioInterno);
      }
    }
  });

  it("no llega al hombro: un frasco lleno hasta el cuello se ve envasado de más", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      const nivel = Math.max(...generarPerfilMiel(p).map((q) => q.y));
      expect(nivel).toBeLessThan(p.alturaCuerpo);
    }
  });

  it("apoya sobre el fondo del vidrio, no sobre el suelo", () => {
    const p = PERFILES[500];
    const base = Math.min(...generarPerfilMiel(p).map((q) => q.y));
    expect(base).toBeGreaterThanOrEqual(p.espesor);
  });

  it("más llenado sube el nivel", () => {
    const p = PERFILES[500];
    const nivel = (ll: number) => Math.max(...generarPerfilMiel(p, ll).map((q) => q.y));
    expect(nivel(0.9)).toBeGreaterThan(nivel(0.5));
  });

  it("acota un llenado fuera de rango en vez de desbordar el frasco", () => {
    const p = PERFILES[500];
    const desbordado = Math.max(...generarPerfilMiel(p, 5).map((q) => q.y));
    expect(desbordado).toBeLessThan(p.alturaCuerpo);

    const negativo = Math.min(...generarPerfilMiel(p, -3).map((q) => q.y));
    expect(negativo).toBeGreaterThanOrEqual(p.espesor);
  });

  it("cae en el llenado por defecto ante un valor no numérico", () => {
    const p = PERFILES[500];
    const nivel = (perfil: { y: number }[]) => Math.max(...perfil.map((q) => q.y));
    expect(nivel(generarPerfilMiel(p, Number.NaN))).toBeCloseTo(
      nivel(generarPerfilMiel(p)),
      6,
    );
  });
});

describe("metricasTapa", () => {
  it("la tapa es más ancha que la boca, para poder enroscarse", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      expect(metricasTapa(p).radio).toBeGreaterThan(p.radioCuello);
    }
  });

  it("la tapa no sobresale más que el cuerpo del frasco", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      expect(metricasTapa(p).radio).toBeLessThan(p.radioCuerpo);
    }
  });

  it("se apoya en el cuello, no flota ni se hunde en el hombro", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      const { centroY, altura } = metricasTapa(p);
      const base = centroY - altura / 2;
      expect(base).toBeGreaterThan(p.alturaCuerpo + p.alturaHombro - 0.05);
      expect(centroY + altura / 2).toBeGreaterThan(alturaTotal(p));
    }
  });
});

describe("metricasEtiqueta", () => {
  it("va por fuera del vidrio para evitar z-fighting", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      expect(metricasEtiqueta(p).radio).toBeGreaterThan(p.radioCuerpo);
    }
  });

  it("entra entera en la pared recta, sin montarse sobre el hombro", () => {
    for (const tamano of TAMANOS) {
      const p = PERFILES[tamano];
      const { altura, centroY } = metricasEtiqueta(p);
      expect(centroY - altura / 2).toBeGreaterThanOrEqual(p.espesor);
      expect(centroY + altura / 2).toBeLessThanOrEqual(p.alturaCuerpo);
    }
  });
});
