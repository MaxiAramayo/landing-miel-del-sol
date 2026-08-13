"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Tamano3D } from "@/data/products";
import {
  PERFILES,
  alturaTotal,
  generarPerfilFrasco,
  generarPerfilMiel,
  metricasEtiqueta,
  metricasTapa,
  type Punto2D,
} from "@/components/jar3d/jarProfile";
import { dibujarEtiqueta } from "@/components/jar3d/labelTexture";

const SEGMENTOS = 72;
/** Alto del escalón dorado del borde de la tapa (unidades de escena). */
const ESCALON_TAPA = 0.014;

export function JarModel({
  tamano,
  girando,
  calidad,
}: {
  tamano: Tamano3D;
  girando: boolean;
  calidad: "alta" | "baja";
}) {
  const grupo = useRef<THREE.Group>(null);
  const relojOla = useRef(0);
  const perfil = PERFILES[tamano];

  const geometriaVidrio = useMemo(() => lathe(generarPerfilFrasco(perfil)), [perfil]);
  const puntosMiel = useMemo(() => generarPerfilMiel(perfil, 0.94), [perfil]);
  const geometriaMiel = useMemo(() => lathe(puntosMiel), [puntosMiel]);
  // Metadatos del oleaje: una sola pasada por vértice al construir la
  // geometría; después el frame sólo suma un seno. Ver `aplicarOla` abajo.
  const olaMiel = useMemo(() => prepararOla(geometriaMiel, puntosMiel), [geometriaMiel, puntosMiel]);

  const tapa = metricasTapa(perfil);
  const etiqueta = metricasEtiqueta(perfil);

  const texturaEtiqueta = useMemo(() => {
    const circunferencia = 2 * Math.PI * etiqueta.radio;
    const canvas = dibujarEtiqueta({
      gramos: perfil.gramos,
      relacionAspecto: circunferencia / etiqueta.altura,
    });
    const textura = new THREE.CanvasTexture(canvas);
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.anisotropy = calidad === "alta" ? 8 : 2;
    return textura;
    // La etiqueta sólo depende del tamaño del frasco, no de cada render.
  }, [perfil.gramos, etiqueta.radio, etiqueta.altura, calidad]);

  // Las geometrías y la textura se crean a mano, así que hay que liberarlas
  // a mano: three.js no las recolecta solo y cambiar de tamaño varias veces
  // filtraría memoria de GPU.
  useEffect(() => {
    return () => {
      geometriaVidrio.dispose();
      geometriaMiel.dispose();
      texturaEtiqueta.dispose();
    };
  }, [geometriaVidrio, geometriaMiel, texturaEtiqueta]);

  useFrame((_, delta) => {
    if (!girando) return;
    if (grupo.current) grupo.current.rotation.y += delta * 0.28;
    // La miel "respira" sólo cuando el frasco está activo. Así `girando`
    // apaga también este oleaje — y con `prefers-reduced-motion`, que ya
    // fuerza `girando=false` desde `VisorFrasco`, la escena queda quieta.
    if (olaMiel) {
      relojOla.current += delta;
      aplicarOla(geometriaMiel, olaMiel, relojOla.current);
    }
  });

  // Apoyamos el frasco sobre el origen y lo centramos verticalmente, para que
  // los tres tamaños queden bien encuadrados sin mover la cámara.
  const alto = alturaTotal(perfil);
  const desplazamientoY = -alto / 2;

  return (
    <group ref={grupo}>
      <group position={[0, desplazamientoY, 0]}>
        {/* Miel.
            No usa `transmission` a propósito: three.js excluye los materiales
            transmisivos del render de fondo que alimenta la refracción del
            vidrio, así que una miel transmisiva sería invisible a través del
            frasco. Un material físico con `clearcoat` da el brillo ámbar y deja
            que el oleaje atrape los reflejos: el movimiento se nota por el
            filete de luz que trepa y baja en el borde superior del líquido. */}
        <mesh geometry={geometriaMiel} castShadow>
          <meshPhysicalMaterial
            color="#c89d2a"
            emissive="#7a5a1f"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.05}
            clearcoat={0.8}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Etiqueta envolvente */}
        <mesh position={[0, etiqueta.centroY, 0]} rotation={[0, Math.PI, 0]}>
          <cylinderGeometry
            args={[etiqueta.radio, etiqueta.radio, etiqueta.altura, SEGMENTOS, 1, true]}
          />
          {/* La misma textura como mapa de emisión: los dorados de la etiqueta
              conservan presencia aunque la cara quede en sombra, que es lo que
              pasa con una tinta metalizada real bajo luz rasante. */}
          <meshStandardMaterial
            map={texturaEtiqueta}
            emissiveMap={texturaEtiqueta}
            emissive="#fef7e9"
            emissiveIntensity={0.28}
            roughness={0.55}
            metalness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Vidrio. Va después de la miel y la etiqueta para que el orden de
            transparencia sea el correcto. */}
        <mesh geometry={geometriaVidrio}>
          <meshPhysicalMaterial
            transmission={1}
            thickness={perfil.espesor * 8}
            roughness={0.06}
            ior={1.52}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.8}
            color="#fef7e9"
            attenuationColor="#f3e6cf"
            attenuationDistance={4}
            side={THREE.DoubleSide}
            transparent
          />
        </mesh>

        {/* Tapa dorada: chapa metalizada con el borde escalonado típico del
            twist-off. El cuerpo es oro mate; la banda inferior, más oscura y
            áspera, insinúa el moleteado donde se aferra; el aro superior, más
            claro y pulido, es el escalón que asoma por encima del cuello. */}
        <group position={[0, tapa.centroY, 0]}>
          <mesh>
            <cylinderGeometry args={[tapa.radio, tapa.radio, tapa.altura, SEGMENTOS]} />
            <meshStandardMaterial
              color="#c89d2a"
              roughness={0.3}
              metalness={0.95}
              envMapIntensity={1.3}
            />
          </mesh>
          {/* Banda moleteada inferior */}
          <mesh position={[0, -tapa.altura * 0.3, 0]}>
            <cylinderGeometry
              args={[tapa.radio * 1.008, tapa.radio * 1.008, tapa.altura * 0.34, SEGMENTOS]}
            />
            <meshStandardMaterial color="#7a5a1f" roughness={0.5} metalness={0.9} />
          </mesh>
          {/* Escalón del borde superior: aro abierto, más ancho y más claro.
              El cilindro principal lo tapa por dentro, así que sólo asoma el
              filete del escalón por fuera y por arriba. */}
          <mesh position={[0, tapa.altura / 2 + ESCALON_TAPA / 2, 0]}>
            <cylinderGeometry
              args={[tapa.radio * 1.02, tapa.radio * 1.02, ESCALON_TAPA, SEGMENTOS, 1, true]}
            />
            <meshStandardMaterial
              color="#c89d2a"
              roughness={0.22}
              metalness={1}
              envMapIntensity={1.4}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function lathe(puntos: { x: number; y: number }[]): THREE.LatheGeometry {
  const vectores = puntos.map((p) => new THREE.Vector2(p.x, p.y));
  const geometria = new THREE.LatheGeometry(vectores, SEGMENTOS);
  geometria.computeVertexNormals();
  return geometria;
}

/* -------------------------------------------------------------------------- */
/* Oleaje de la miel                                                          */
/* -------------------------------------------------------------------------- */

/**
 * La miel es una geometría de revolución chica (~360 vértices). En vez de un
 * shader a medida, movemos los vértices superiores en la CPU: un seno que
 * viaja alrededor del eje, ponderado para que el fondo quede quieto y la onda
 * crezca hacia el borde del líquido. El costo por cuadro es despreciable frente
 * al pase de refracción del vidrio, y nos ahorramos uniforms y shaders extra.
 *
 * `reposo` guarda las Y originales: cada cuadro partimos de ahí, así no
 * acumulamos error de redondeo al ir sumando y restando.
 */
type OlaMiel = {
  reposo: Float32Array;
  fase: Float32Array;
  peso: Float32Array;
  amplitud: number;
};

function prepararOla(geometria: THREE.BufferGeometry, puntos: Punto2D[]): OlaMiel | null {
  const posicion = geometria.getAttribute("position");
  if (!(posicion instanceof THREE.BufferAttribute)) return null;

  const nivel = Math.max(...puntos.map((p) => p.y));
  const base = Math.min(...puntos.map((p) => p.y));
  const radio = Math.max(...puntos.map((p) => p.x)) || 1;
  // 2% del radio: se lee como un filete de luz que trepa y baja, sin tocar el
  // hombro del vidrio.
  const amplitud = radio * 0.02;
  const rango = nivel - base || 1;

  const n = posicion.count;
  const reposo = new Float32Array(posicion.array as Float32Array);
  const fase = new Float32Array(n);
  const peso = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const x = posicion.getX(i);
    const y = posicion.getY(i);
    const z = posicion.getZ(i);
    // Dos ondas alrededor de la circunferencia.
    fase[i] = Math.atan2(z, x) * 2;
    // La onda arranca en el tercio superior del líquido y crece hacia el borde.
    const h = (y - base) / rango;
    const fraccionRadial = Math.min(1, Math.hypot(x, z) / radio);
    peso[i] = suavizar((h - 0.45) / 0.55) * (0.3 + 0.7 * fraccionRadial);
  }

  return { reposo, fase, peso, amplitud };
}

function aplicarOla(geometria: THREE.BufferGeometry, ola: OlaMiel, tiempo: number) {
  const posicion = geometria.getAttribute("position") as THREE.BufferAttribute;
  const { reposo, fase, peso, amplitud } = ola;
  for (let i = 0; i < posicion.count; i++) {
    posicion.setY(i, reposo[i * 3 + 1] + amplitud * peso[i] * Math.sin(fase[i] + tiempo * 1.3));
  }
  posicion.needsUpdate = true;
  // Las normales cambian con la onda: sin recomputar, el brillo del clearcoat
  // no acompañaría el movimiento y el oleaje se notaría menos.
  geometria.computeVertexNormals();
}

function suavizar(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}
