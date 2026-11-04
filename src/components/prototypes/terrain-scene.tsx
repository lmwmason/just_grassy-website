"use client";

import { Canvas, useThree } from "@react-three/fiber";
import {
  CameraControls,
  ContactShadows,
  Environment,
  Lightformer,
  Line,
  RoundedBox,
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  sample,
  WIDTH,
  DEPTH,
  HEIGHT_SCALE,
  terrainHeight,
} from "./terrain-sample";

function makeTerrain() {
  const { cols, rows, heights } = sample;
  const surface = new THREE.PlaneGeometry(WIDTH, DEPTH, cols - 1, rows - 1);
  surface.rotateX(-Math.PI / 2);
  const points = surface.attributes.position;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++)
      points.setY(j * cols + i, 0.5 + heights[j * cols + i] * HEIGHT_SCALE);
  surface.computeVertexNormals();
  const edges: number[] = [];
  const side: number[] = [];
  function skirt(a: number, b: number) {
    const ax = points.getX(a),
      az = points.getZ(a),
      ay = points.getY(a);
    const bx = points.getX(b),
      bz = points.getZ(b),
      by = points.getY(b);
    side.push(
      ax,
      ay,
      az,
      ax,
      -0.15,
      az,
      bx,
      by,
      bz,
      bx,
      by,
      bz,
      ax,
      -0.15,
      az,
      bx,
      -0.15,
      bz,
    );
  }
  for (let i = 0; i < cols - 1; i++) {
    skirt(i, i + 1);
    skirt((rows - 1) * cols + i + 1, (rows - 1) * cols + i);
  }
  for (let j = 0; j < rows - 1; j++) {
    skirt((j + 1) * cols, j * cols);
    skirt(j * cols + cols - 1, (j + 1) * cols + cols - 1);
  }
  const walls = new THREE.BufferGeometry();
  walls.setAttribute("position", new THREE.Float32BufferAttribute(side, 3));
  walls.computeVertexNormals();
  // Isolines from the actual sampled height field, every 2 cm.
  for (let level = -0.06; level <= 0.14; level += 0.02) {
    for (let j = 0; j < rows - 1; j++)
      for (let i = 0; i < cols - 1; i++) {
        const corners = [
          j * cols + i,
          j * cols + i + 1,
          (j + 1) * cols + i + 1,
          (j + 1) * cols + i,
        ];
        const crosses: number[][] = [];
        for (let k = 0; k < 4; k++) {
          const a = corners[k],
            b = corners[(k + 1) % 4];
          if (heights[a] < level === heights[b] < level) continue;
          const t = (level - heights[a]) / (heights[b] - heights[a]);
          crosses.push([
            THREE.MathUtils.lerp(points.getX(a), points.getX(b), t),
            0.508 + level * HEIGHT_SCALE,
            THREE.MathUtils.lerp(points.getZ(a), points.getZ(b), t),
          ]);
        }
        for (let k = 0; k + 1 < crosses.length; k += 2)
          edges.push(...crosses[k], ...crosses[k + 1]);
      }
  }
  const contours = new THREE.BufferGeometry();
  contours.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
  return { surface, walls, contours };
}

function Specimen() {
  const geometry = useMemo(makeTerrain, []);
  useEffect(
    () => () => {
      Object.values(geometry).forEach((g) => g.dispose());
    },
    [geometry],
  );
  return (
    <group>
      <mesh geometry={geometry.surface} receiveShadow castShadow>
        <meshStandardMaterial color="#90958a" roughness={0.88} />
      </mesh>
      <mesh geometry={geometry.walls} receiveShadow castShadow>
        <meshStandardMaterial
          color="#666d62"
          roughness={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments geometry={geometry.contours}>
        <lineBasicMaterial color="#dce0d0" transparent opacity={0.58} />
      </lineSegments>
      <RoundedBox
        args={[14.35, 0.25, 3.85]}
        radius={0.06}
        smoothness={3}
        position={[0, -0.29, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial color="#454d44" roughness={0.7} />
      </RoundedBox>
    </group>
  );
}

function Aircraft({ x }: { x: number }) {
  const arms: [number, number][] = [
    [-0.48, -0.48],
    [0.48, -0.48],
    [-0.48, 0.48],
    [0.48, 0.48],
  ];
  return (
    <group position={[x, 2.05, 0]}>
      <RoundedBox
        args={[0.38, 0.16, 0.65]}
        radius={0.07}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial
          color="#25382e"
          metalness={0.65}
          roughness={0.32}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.25, 0.12, 0.42]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.13, 0]}
        castShadow
      >
        <meshStandardMaterial color="#b0b9ab" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      {arms.map(([a, b], i) => (
        <group key={i}>
          <Line
            points={[
              [0, 0, 0],
              [a, 0, b],
            ]}
            lineWidth={7}
            color="#263b30"
          />
          <mesh position={[a, 0.04, b]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.13, 20]} />
            <meshStandardMaterial
              color="#9da99a"
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[a, 0.12, b]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.34, 0.008, 5, 48]} />
            <meshStandardMaterial color="#384f3f" />
          </mesh>
          <mesh position={[a, 0.12, b]} rotation={[0, i * 0.8, 0]} castShadow>
            <boxGeometry args={[0.65, 0.012, 0.04]} />
            <meshStandardMaterial
              color="#2e4337"
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.18, 0.16]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#202d25" metalness={0.4} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Camera({ progress }: { progress: number }) {
  const control = useRef<CameraControls>(null);
  const { size, camera, invalidate } = useThree();
  useEffect(() => {
    const c = control.current;
    if (!c) return;
    if (camera instanceof THREE.OrthographicCamera) {
      camera.zoom = size.width / 18;
      camera.updateProjectionMatrix();
    }
    // Scroll moves from an oblique overview into a legible terrain section.
    void c.setLookAt(
      10 * (1 - progress),
      10 - progress * 6.5,
      13 + progress * 5,
      0,
      0.4,
      0,
      false,
    );
    invalidate();
  }, [progress, size.width, camera, invalidate]);
  return <CameraControls ref={control} makeDefault enabled={false} />;
}

function ResizeWatch({ onReady }: { onReady: () => void }) {
  const first = useRef(onReady);
  useEffect(() => {
    first.current();
  }, []);
  return null;
}

export default function TerrainScene({
  station,
  progress,
  onReady,
  onUnavailable,
}: {
  station: number;
  progress: number;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const x = ((station - 8) / 24 - 0.5) * WIDTH;
  const surface = 0.5 + terrainHeight(station) * HEIGHT_SCALE;
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      shadows
      orthographic
      camera={{ position: [10, 10, 13], zoom: 60, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onUnavailable();
        });
      }}
      fallback={null}
    >
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[-6, 12, 6]}
        intensity={3.3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-normalBias={0.035}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[8, 4, -6]} intensity={1.3} color="#edf0db" />
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#ffffff"
          scale={[12, 8, 1]}
          position={[0, 6, 4]}
          rotation-x={-Math.PI / 4}
        />
        <Lightformer
          form="rect"
          intensity={2}
          scale={[5, 8, 1]}
          position={[-8, 3, 0]}
          rotation-y={Math.PI / 2}
        />
      </Environment>
      <Specimen />
      <Aircraft x={x} />
      <Line
        points={[
          [-7, 2.05, 0],
          [7, 2.05, 0],
        ]}
        color="#3b5443"
        lineWidth={1}
        dashed
        dashSize={0.08}
        gapSize={0.08}
      />
      <Line
        points={[
          [x, 1.8, 0],
          [x, surface + 0.03, 0],
        ]}
        color="#263d30"
        lineWidth={1}
      />
      <mesh position={[x, surface + 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.11, 0.15, 32]} />
        <meshBasicMaterial color="#e5eac7" side={THREE.DoubleSide} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.44, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <shadowMaterial transparent opacity={0.18} />
      </mesh>
      <ContactShadows
        key="terrain-shadow"
        position={[0, -0.43, 0]}
        opacity={0.32}
        scale={24}
        blur={2.8}
        far={3}
        resolution={256}
        frames={1}
      />
      <Camera progress={progress} />
      <ResizeWatch onReady={onReady} />
    </Canvas>
  );
}
