"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const INK = "#0D1017";
const FOG_COLOR = "#E7EAF1";
const DUST_COLOR = "#8590AC";

const CYAN = new THREE.Color("#00C6C0");
const INDIGO = new THREE.Color("#3D50FF");
const VIOLET = new THREE.Color("#7C4DFF");

const NODE_COUNT = 52;
const EDGE_DISTANCE = 1.75;
const FLOOR_Y = -3.2;

/**
 * Nodes sit on a shell, so mean spacing grows as 1/sqrt(count). Halving the
 * count on mobile without widening the threshold leaves the lattice with almost
 * no edges — scaling keeps each node's neighbour count roughly constant.
 */
function edgeDistanceFor(nodeCount) {
  return EDGE_DISTANCE * Math.sqrt(NODE_COUNT / nodeCount);
}

/**
 * The identity gradient mapped to vertical position:
 * cyan at the bottom → indigo through the middle → violet at the top.
 */
function gradientAt(t, target = new THREE.Color()) {
  const k = THREE.MathUtils.clamp(t, 0, 1);
  return k < 0.5
    ? target.copy(CYAN).lerp(INDIGO, k * 2)
    : target.copy(INDIGO).lerp(VIOLET, (k - 0.5) * 2);
}

/** Deterministic 0..1 hash — same lattice every mount, no hydration surprises. */
function hash01(n) {
  return Math.abs(Math.sin(n) * 43758.5453) % 1;
}

/**
 * Nodes sit on a rough, vertically flattened sphere. A Fibonacci distribution
 * keeps them evenly spread; the per-node radius jitter stops it reading as a
 * perfect ball. Roughly half are ink so the accent colour stays a highlight.
 */
function buildLattice(nodeCount) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;

    const r = 2.5 + hash01(i * 12.9898) * 1.3; // 2.5 .. 3.8

    const position = new THREE.Vector3(
      Math.cos(theta) * ring * r,
      y * r * 0.78, // flattened vertically
      Math.sin(theta) * ring * r
    );

    const accent = i % 2 === 0;
    nodes.push({
      position,
      accent,
      size: accent ? 0.058 : 0.042,
      color: accent ? null : INK, // accent colour resolved once bounds are known
    });
  }

  // Vertical bounds drive the gradient so it spans the actual lattice.
  let minY = Infinity;
  let maxY = -Infinity;
  for (const n of nodes) {
    minY = Math.min(minY, n.position.y);
    maxY = Math.max(maxY, n.position.y);
  }
  const span = maxY - minY || 1;

  for (const n of nodes) {
    n.t = (n.position.y - minY) / span;
    if (n.accent) n.color = `#${gradientAt(n.t).getHexString()}`;
  }

  // Edges: every pair closer than the threshold, vertex-coloured at each end.
  const positions = [];
  const colors = [];
  const c = new THREE.Color();
  const maxEdge = edgeDistanceFor(nodeCount);

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      if (a.position.distanceTo(b.position) > maxEdge) continue;

      positions.push(a.position.x, a.position.y, a.position.z);
      positions.push(b.position.x, b.position.y, b.position.z);

      gradientAt(a.t, c);
      colors.push(c.r, c.g, c.b);
      gradientAt(b.t, c);
      colors.push(c.r, c.g, c.b);
    }
  }

  const edgeGeometry = new THREE.BufferGeometry();
  edgeGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  edgeGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  return { nodes, edgeGeometry, edgeCount: positions.length / 6 };
}

function buildDust(particleCount) {
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = hash01(i * 78.233) * 14 - 7;
    positions[i * 3 + 1] = hash01(i * 12.9898) * 10 - 5;
    positions[i * 3 + 2] = hash01(i * 39.425) * 14 - 7;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

function Scene({ pointer, nodeCount, particleCount, reduced, cameraZ }) {
  const lattice = useRef(null);
  const core = useRef(null);
  const octa = useRef(null);
  const dust = useRef(null);
  const smoothed = useRef({ x: 0, y: 0 });

  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);

  const { nodes, edgeGeometry } = useMemo(
    () => buildLattice(nodeCount),
    [nodeCount]
  );
  const dustGeometry = useMemo(
    () => buildDust(particleCount),
    [particleCount]
  );

  // Geometries built by hand are disposed by hand.
  useEffect(() => () => edgeGeometry.dispose(), [edgeGeometry]);
  useEffect(() => () => dustGeometry.dispose(), [dustGeometry]);

  useEffect(() => {
    camera.lookAt(0, 0, 0);
    invalidate(); // guarantees one paint when frameloop is "demand"
  }, [camera, invalidate]);

  // Driving a Three.js scene means mutating refs and the camera every frame —
  // that is how react-three-fiber works, and it happens outside React's render
  // cycle. The React Compiler's immutability rules do not model that.
  /* eslint-disable react-hooks/immutability */
  useFrame((state) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;

    // Inertial pointer follow — the lag is the point.
    smoothed.current.x += (pointer.current.x - smoothed.current.x) * 0.05;
    smoothed.current.y += (pointer.current.y - smoothed.current.y) * 0.05;
    const { x: px, y: py } = smoothed.current;

    if (lattice.current) {
      lattice.current.rotation.y = t * 0.08 + px * 0.5;
      lattice.current.rotation.x = py * 0.26;
    }
    if (core.current) {
      core.current.scale.setScalar(0.95 + Math.sin(t * 0.85) * 0.03);
      core.current.rotation.y = t * 0.14;
    }
    if (octa.current) {
      octa.current.rotation.y = -t * 0.46;
      octa.current.rotation.x = t * 0.24;
    }
    if (dust.current) {
      dust.current.rotation.y = t * 0.02;
    }

    camera.position.x += (px * 0.65 - camera.position.x) * 0.05;
    camera.position.y += (0.4 + py * 0.35 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  /* eslint-enable react-hooks/immutability */

  return (
    <>
      {/* Fog rides the camera distance: 7/22 at the default z=9. */}
      <fog attach="fog" args={[FOG_COLOR, cameraZ - 2, cameraZ + 13]} />

      <group ref={lattice}>
        {nodes.map((n, i) => (
          <mesh key={i} position={n.position} scale={n.size}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color={n.color} />
          </mesh>
        ))}

        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial vertexColors transparent opacity={0.55} />
        </lineSegments>

        {/* Core: breathing indigo icosahedron around a counter-spinning octahedron */}
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[1.45, 0]} />
            <meshBasicMaterial color="#3D50FF" wireframe transparent opacity={0.7} />
          </mesh>
          <mesh ref={octa}>
            <octahedronGeometry args={[0.72, 0]} />
            <meshBasicMaterial color="#00C6C0" wireframe transparent opacity={0.85} />
          </mesh>
        </group>
      </group>

      <gridHelper
        args={[40, 40, "#AEB6C6", "#C6CCD8"]}
        position={[0, FLOOR_Y, 0]}
        material-transparent
        material-opacity={0.35}
      />

      <points ref={dust} geometry={dustGeometry}>
        <pointsMaterial
          color={DUST_COLOR}
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </points>
    </>
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function Hero3D() {
  const pointer = useRef({ x: 0, y: 0 });
  const [env, setEnv] = useState(null);

  useEffect(() => {
    // Capability and media-query probing can only happen on the client, so the
    // first render is deliberately a no-op and state is set once after mount.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (!hasWebGL()) {
      setEnv({ supported: false });
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const sync = () =>
      setEnv({
        supported: true,
        reduced: motionQuery.matches,
        mobile: mobileQuery.matches,
      });

    sync();
    motionQuery.addEventListener("change", sync);
    mobileQuery.addEventListener("change", sync);
    return () => {
      motionQuery.removeEventListener("change", sync);
      mobileQuery.removeEventListener("change", sync);
    };
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Pointer + touch drive the parallax. Listening on the window keeps tracking
  // alive over the overlay content, which is pointer-events-none anyway.
  useEffect(() => {
    if (!env?.supported || env.reduced) return;

    const set = (clientX, clientY) => {
      pointer.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((clientY / window.innerHeight) * 2 - 1);
    };
    const onPointerMove = (e) => set(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (touch) set(touch.clientX, touch.clientY);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [env?.supported, env?.reduced]);

  // Before measurement, and on machines without WebGL, the section's CSS
  // gradient stands in on its own.
  if (!env?.supported) return null;

  const nodeCount = env.mobile ? NODE_COUNT / 2 : NODE_COUNT;
  const particleCount = env.mobile ? 190 : 380;
  const maxDpr = env.mobile ? 1.5 : 2;
  // fov is vertical, so a narrow viewport crops the structure horizontally.
  // Pulling back keeps the whole lattice in frame and off the headline.
  const cameraZ = env.mobile ? 12.5 : 9;

  return (
    <Canvas
      flat
      frameloop={env.reduced ? "demand" : "always"}
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0.4, cameraZ], fov: 50, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Scene
        pointer={pointer}
        nodeCount={nodeCount}
        particleCount={particleCount}
        reduced={env.reduced}
        cameraZ={cameraZ}
      />
    </Canvas>
  );
}
