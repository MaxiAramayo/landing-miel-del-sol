"use client";

import { Suspense, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { ACESFilmicToneMapping, BackSide, CanvasTexture, SRGBColorSpace } from "three";
import type { Tamano3D } from "@/data/products";
import { JarModel } from "@/components/jar3d/JarModel";

/**
 * Escena del frasco.
 *
 * Este módulo se carga con `next/dynamic` desde `VisorFrasco`, así que todo el
 * peso de three.js queda fuera del bundle inicial y sólo baja cuando el visitante
 * llega a la sección.
 */
export function JarViewer({
  tamano,
  girando,
  calidad,
}: {
  tamano: Tamano3D;
  girando: boolean;
  calidad: "alta" | "baja";
}) {
  return (
    <Canvas
      // El dpr tiene techo: en un teléfono con pantalla 3x, renderizar a
      // resolución nativa con refracción activada tira los cuadros al piso
      // sin diferencia visible.
      dpr={calidad === "alta" ? [1, 1.75] : [1, 1.2]}
      // La distancia se fija para que entre el frasco más alto (1 kg) con
      // margen. Los tres tamaños comparten cámara a propósito: así el de 250 g
      // se ve realmente más chico que el de 1 kg, que es el punto de poder
      // compararlos.
      camera={{ position: [0, 0.05, 3.35], fov: 32 }}
      gl={{ antialias: calidad === "alta", alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.45;
        // El pase de refracción se renderiza a media resolución en equipos
        // modestos: es donde se va la mayor parte del costo del vidrio.
        gl.transmissionResolutionScale = calidad === "alta" ? 1 : 0.5;
      }}
    >
      <color attach="background" args={["#0b0908"]} />
      <CupulaEstudio />

      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={3.2} color="#fff2d8" />
      <directionalLight position={[-4, 2, -3]} intensity={1.6} color="#e8c86a" />
      {/* Luz baja y cálida detrás de la miel: es la que le da el brillo de
          ámbar encendido, en vez de un marrón apagado. */}
      <pointLight position={[0, -0.9, -1.4]} intensity={3.5} color="#ff9e1b" distance={5} />
      <pointLight position={[0, -1.4, 1.6]} intensity={2} color="#d98e17" distance={6} />

      <Suspense fallback={null}>
        <JarModel tamano={tamano} girando={girando} calidad={calidad} />

        {/*
          Entorno armado con lightformers en lugar de un preset de drei.
          Los presets descargan un HDRI de 1-2 MB desde un CDN externo: sería
          una dependencia de red ajena y un golpe fuerte en datos móviles.
          Estos paneles se generan localmente y dan los reflejos alargados que
          hacen leer el vidrio como vidrio.
        */}
        <Environment resolution={calidad === "alta" ? 256 : 128} frames={1}>
          <color attach="background" args={["#0a0908"]} />
          <Lightformer
            form="rect"
            intensity={5}
            position={[0, 3, 2]}
            scale={[8, 3, 1]}
            rotation={[-Math.PI / 2.6, 0, 0]}
            color="#fff6e4"
          />
          <Lightformer
            form="rect"
            intensity={3.2}
            position={[-3, 0.5, 1]}
            scale={[1.2, 5, 1]}
            rotation={[0, Math.PI / 2.4, 0]}
            color="#e8c86a"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[3, 0.5, 1]}
            scale={[1.2, 5, 1]}
            rotation={[0, -Math.PI / 2.4, 0]}
            color="#ffd89b"
          />
          <Lightformer
            form="circle"
            intensity={2}
            position={[0, -2.5, 1]}
            scale={[4, 4, 1]}
            rotation={[Math.PI / 2, 0, 0]}
            color="#a85d06"
          />
        </Environment>
      </Suspense>

      <OrbitControlsConfigurado />
    </Canvas>
  );
}

/**
 * Cúpula de estudio: una esfera que envuelve la escena, pintada por dentro con
 * un degradado cálido tipo horizonte.
 *
 * No es decoración. Un material con `transmission` deja ver lo que tiene detrás,
 * así que contra un negro plano el frasco refracta negro y se vuelve
 * literalmente invisible: quedan flotando la tapa y la etiqueta. La cúpula le da
 * al vidrio algo que refractar y recorta la silueta, igual que un fondo
 * iluminado en una foto de producto.
 *
 * Es una esfera y no un plano porque el azimut de la órbita es libre: un telón
 * plano quedaría de canto al girar 90° y el frasco volvería a desaparecer.
 */
function CupulaEstudio() {
  const textura = useMemo(() => {
    // Angosta a propósito: el degradado sólo varía en vertical, así que no hay
    // razón para gastar 512 columnas idénticas de memoria de GPU.
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // La v de la esfera va de 0 abajo a 1 arriba, y el canvas dibuja de arriba
    // hacia abajo: por eso el cielo va primero.
    const degradado = ctx.createLinearGradient(0, 0, 0, 512);
    degradado.addColorStop(0, "#090807");
    degradado.addColorStop(0.4, "#171008");
    degradado.addColorStop(0.55, "#4a3211");
    degradado.addColorStop(0.68, "#1a1209");
    degradado.addColorStop(1, "#070605");
    ctx.fillStyle = degradado;
    ctx.fillRect(0, 0, 8, 512);

    const textura = new CanvasTexture(canvas);
    textura.colorSpace = SRGBColorSpace;
    return textura;
  }, []);

  useEffect(() => () => textura?.dispose(), [textura]);

  if (!textura) return null;

  return (
    // `BackSide` para verla desde adentro, y `meshBasicMaterial` porque la
    // cúpula no debe recibir las luces: tiene que verse tal cual está pintada.
    <mesh>
      <sphereGeometry args={[9, 32, 24]} />
      <meshBasicMaterial map={textura} side={BackSide} toneMapped={false} />
    </mesh>
  );
}

function OrbitControlsConfigurado() {
  return (
    <OrbitControls
      makeDefault
      enablePan={false}
      enableZoom={false}
      // Se puede girar el frasco, pero no mirarlo desde abajo ni desde arriba:
      // fuera de ese rango la escena deja de tener sentido.
      minPolarAngle={Math.PI / 3.4}
      maxPolarAngle={Math.PI / 1.8}
      rotateSpeed={0.65}
      // Sin inercia, arrastrar en un touch se siente rígido.
      enableDamping
      dampingFactor={0.08}
    />
  );
}
