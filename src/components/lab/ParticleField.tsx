"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const COUNT = 6000;

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aOffset;
  attribute float aSeed;

  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uSpread;
  uniform float uDark;

  varying float vDepth;
  varying float vSeed;

  void main() {
    vec3 pos = position;

    // Base orbital motion
    float t = uTime * 0.3;
    float angle = aSeed * 6.283 + t * 0.4;
    pos.x += sin(angle + aOffset.x) * uSpread * 0.04;
    pos.y += cos(angle * 1.3 + aOffset.y) * uSpread * 0.04;
    pos.z += sin(angle * 0.7 + aOffset.z) * uSpread * 0.04;

    // Mouse attraction / displacement
    vec3 mouseVec = uMouse - pos;
    float dist = length(mouseVec);
    float push = smoothstep(2.5, 0.0, dist) * 0.4;
    pos -= normalize(mouseVec + vec3(0.001)) * push;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * (200.0 / -mvPosition.z);

    vDepth = -mvPosition.z;
    vSeed = aSeed;
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uDark;
  varying float vDepth;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.0, dist);
    alpha *= 0.8;

    // Color based on depth and seed
    vec3 lightColor = mix(vec3(0.45, 0.42, 0.40), vec3(0.0, 0.0, 0.0), vSeed * 0.3 + 0.3);
    vec3 darkColor = mix(vec3(0.75, 0.78, 0.82), vec3(0.95, 0.92, 0.88), vSeed);
    vec3 color = mix(lightColor, darkColor, uDark);

    float depthFade = smoothstep(15.0, 3.0, vDepth);
    alpha *= depthFade * 0.5 + 0.5;

    gl_FragColor = vec4(color, alpha);
  }
`;

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { mouse, viewport } = useThree();
  const [dark, setDark] = useState(0);

  // Track theme
  useEffect(() => {
    const update = () => {
      setDark(
        document.documentElement.dataset.theme === "dark" ? 1 : 0,
      );
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const { positions, sizes, offsets, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const offsets = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      // Distribute in a thick disk / cloud
      const r = Math.pow(Math.random(), 0.5) * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.4;

      positions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.sin(phi) * 1.5;
      positions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);

      sizes[i] = 0.5 + Math.random() * 1.5;
      offsets[i * 3] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 1] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 2] = Math.random() * Math.PI * 2;
      seeds[i] = Math.random();
    }
    return { positions, sizes, offsets, seeds };
  }, []);

  const mouseVec = useRef(new THREE.Vector3());
  const targetMouse = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (!meshRef.current || !materialRef.current) return;

    // Update time
    materialRef.current.uniforms.uTime.value += delta;
    materialRef.current.uniforms.uDark.value +=
      (dark - materialRef.current.uniforms.uDark.value) * 0.06;

    // Slow rotation
    meshRef.current.rotation.y += delta * 0.04;
    meshRef.current.rotation.x = Math.sin(performance.now() * 0.0002) * 0.1;

    // Mouse projection into 3D space (approximate)
    targetMouse.current.set(
      (mouse.x * viewport.width) / 2,
      (mouse.y * viewport.height) / 2,
      0,
    );
    mouseVec.current.lerp(targetMouse.current, 0.08);
    materialRef.current.uniforms.uMouse.value.copy(mouseVec.current);
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3() },
      uSpread: { value: 1.0 },
      uDark: { value: dark },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={COUNT}
          array={sizes}
          itemSize={1}
          args={[sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          count={COUNT}
          array={offsets}
          itemSize={3}
          args={[offsets, 3]}
        />
        <bufferAttribute
          attach="attributes-aSeed"
          count={COUNT}
          array={seeds}
          itemSize={1}
          args={[seeds, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export function ParticleField() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-subtle bg-background">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true }}
        style={{ touchAction: "none" }}
      >
        <Particles />
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
        / Three.js + R3F — {COUNT.toLocaleString()} particles, mouse-reactive
      </p>
    </div>
  );
}
