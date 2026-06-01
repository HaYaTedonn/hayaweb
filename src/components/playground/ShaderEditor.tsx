"use client";

import { Mesh, Program, Renderer, Triangle } from "ogl";
import type { OGLRenderingContext } from "ogl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const vertex = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const defaultFragment = `precision highp float;

uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;

// Try editing me! Changes apply instantly.
void main() {
  vec2 uv = vUv;
  float t = uTime * 0.5;

  // Polar coordinates from center
  vec2 p = uv - 0.5;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Animated rings
  float wave = sin(r * 30.0 - t * 2.0) * 0.5 + 0.5;
  float spiral = sin(a * 8.0 + r * 20.0 - t) * 0.5 + 0.5;

  vec3 col = vec3(wave, spiral, 1.0 - r * 1.5);
  col = mix(col, vec3(0.95), smoothstep(0.45, 0.5, r));

  gl_FragColor = vec4(col, 1.0);
}`;

const presets: { label: string; code: string }[] = [
  { label: "Rings", code: defaultFragment },
  {
    label: "Plasma",
    code: `precision highp float;
uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;
void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float t = uTime * 0.5;
  float v = sin(uv.x * 10.0 + t)
          + sin(uv.y * 10.0 + t * 1.3)
          + sin((uv.x + uv.y) * 10.0 + t * 0.7)
          + sin(sqrt(uv.x * uv.x + uv.y * uv.y) * 10.0 + t);
  v *= 0.25;
  vec3 col = 0.5 + 0.5 * cos(6.283 * (vec3(0.0, 0.33, 0.67) + v));
  gl_FragColor = vec4(col, 1.0);
}`,
  },
  {
    label: "Voronoi",
    code: `precision highp float;
uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;
vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
void main() {
  vec2 uv = vUv * 6.0;
  vec2 i = floor(uv);
  vec2 f = fract(uv);
  float minDist = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 n = vec2(float(x), float(y));
      vec2 h = hash(i + n);
      h = 0.5 + 0.5 * sin(uTime + 6.283 * h);
      float d = length(n + h - f);
      minDist = min(minDist, d);
    }
  }
  vec3 col = vec3(minDist);
  gl_FragColor = vec4(col, 1.0);
}`,
  },
];

export function ShaderEditor() {
  const [code, setCode] = useState(defaultFragment);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const programRef = useRef<Program | null>(null);
  const glRef = useRef<OGLRenderingContext | null>(null);
  const meshRef = useRef<Mesh | null>(null);

  // Initialize renderer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      alpha: false,
      antialias: false,
    });
    const gl = renderer.gl;
    glRef.current = gl;
    container.appendChild(gl.canvas);

    const setSize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
    };
    setSize();
    window.addEventListener("resize", setSize);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment: defaultFragment,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [gl.canvas.width, gl.canvas.height] },
      },
    });
    programRef.current = program;
    const mesh = new Mesh(gl, { geometry, program });
    meshRef.current = mesh;

    let rafId = 0;
    const start = performance.now();
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!programRef.current) return;
      programRef.current.uniforms.uTime.value =
        (performance.now() - start) / 1000;
      programRef.current.uniforms.uResolution.value = [
        gl.canvas.width,
        gl.canvas.height,
      ];
      renderer.render({ scene: mesh });
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setSize);
      if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
    };
  }, []);

  // Recompile on code change (debounced)
  useEffect(() => {
    const handle = setTimeout(() => {
      compileShader(code);
    }, 300);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const compileShader = (fragment: string) => {
    const gl = glRef.current;
    const mesh = meshRef.current;
    if (!gl || !mesh) return;

    try {
      const newProgram = new Program(gl, {
        vertex,
        fragment,
        uniforms: {
          uTime: { value: programRef.current?.uniforms.uTime.value ?? 0 },
          uResolution: {
            value: [gl.canvas.width, gl.canvas.height],
          },
        },
      });
      // Replace mesh program
      mesh.program = newProgram;
      programRef.current = newProgram;
      setError(null);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            / Fragment shader (GLSL)
          </p>
          <div className="flex gap-1.5">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setCode(p.code)}
                className="rounded-md border border-foreground/10 px-2.5 py-1 text-xs font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-inverse"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className={cn(
              "block h-[420px] w-full resize-y rounded-sm border bg-subtle/30 p-4 font-mono text-[12px] leading-relaxed outline-none",
              "focus:border-foreground",
              error ? "border-red-500" : "border-subtle",
            )}
          />
          {error ? (
            <div className="absolute inset-x-3 bottom-3 max-h-32 overflow-y-auto rounded-md bg-red-500/10 px-3 py-2 font-mono text-[11px] leading-tight text-red-700 dark:text-red-300">
              {error}
            </div>
          ) : null}
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          Uniforms: uTime, uResolution · Varying: vUv
        </p>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          / Live preview
        </p>
        <div
          ref={containerRef}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-subtle bg-subtle"
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
          Recompiles 300ms after last keystroke
        </p>
      </div>
    </div>
  );
}
