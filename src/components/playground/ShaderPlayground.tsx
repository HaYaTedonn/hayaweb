"use client";

import { useEffect, useRef, useState } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { cn } from "@/lib/cn";

const vertex = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uOctaves;
  uniform float uFrequency;
  uniform float uSpeed;
  uniform float uHue;
  uniform float uContrast;

  varying vec2 vUv;

  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
  vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
  vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
  float snoise(vec2 v){
    const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
    vec2 i=floor(v+dot(v,C.yy));
    vec2 x0=v-i+dot(i,C.xx);
    vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
    vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;
    i=mod289(i);
    vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
    vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
    m=m*m;m=m*m;
    vec3 x=2.*fract(p*C.www)-1.;
    vec3 h=abs(x)-.5;
    vec3 ox=floor(x+.5);
    vec3 a0=x-ox;
    m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
    vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
    return 130.*dot(m,g);
  }
  float fbm(vec2 p, int oct){
    float v=0.;float a=.5;
    for(int i=0;i<8;i++){
      if(i>=oct) break;
      v+=a*snoise(p);p*=2.02;a*=.5;
    }
    return v;
  }
  vec3 hsl2rgb(vec3 c){
    vec3 rgb=clamp(abs(mod(c.x*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
    return c.z+c.y*(rgb-.5)*(1.-abs(2.*c.z-1.));
  }

  void main(){
    vec2 uv=vUv;
    float aspect=uResolution.x/uResolution.y;
    vec2 p=vec2((uv.x-.5)*aspect,uv.y-.5);
    float t=uTime*uSpeed;
    int oct=int(uOctaves);
    float n1=fbm(p*uFrequency+vec2(t,t*.7),oct);
    float n2=fbm(p*uFrequency*1.8-vec2(t*.5,t*.9),oct);
    float n3=fbm(p*uFrequency*.5+vec2(-t*.3,t*.4),oct);
    float flow=n1*.5+n2*.3+n3*.2;
    flow=(flow-.5)*uContrast+.5;
    vec3 c=hsl2rgb(vec3(uHue+flow*.15,.45,.55+flow*.15));
    float vignette=1.-smoothstep(.5,1.3,length(p));
    c=mix(vec3(.05),c,vignette*.8+.2);
    gl_FragColor=vec4(c,1.);
  }
`;

type Params = {
  octaves: number;
  frequency: number;
  speed: number;
  hue: number;
  contrast: number;
};

const presets: { label: string; params: Params }[] = [
  { label: "Aurora", params: { octaves: 5, frequency: 1.4, speed: 0.06, hue: 0.55, contrast: 1.3 } },
  { label: "Lava", params: { octaves: 4, frequency: 2.0, speed: 0.1, hue: 0.04, contrast: 1.8 } },
  { label: "Ocean", params: { octaves: 6, frequency: 0.9, speed: 0.04, hue: 0.6, contrast: 1.2 } },
  { label: "Storm", params: { octaves: 7, frequency: 2.5, speed: 0.15, hue: 0.7, contrast: 2.2 } },
];

const initial: Params = presets[0].params;

export function ShaderPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const programRef = useRef<Program | null>(null);
  const [params, setParams] = useState<Params>(initial);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      alpha: false,
      antialias: false,
    });
    const gl = renderer.gl;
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
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [gl.canvas.width, gl.canvas.height] },
        uOctaves: { value: initial.octaves },
        uFrequency: { value: initial.frequency },
        uSpeed: { value: initial.speed },
        uHue: { value: initial.hue },
        uContrast: { value: initial.contrast },
      },
    });
    programRef.current = program;
    const mesh = new Mesh(gl, { geometry, program });

    let rafId = 0;
    const start = performance.now();
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      program.uniforms.uTime.value = (performance.now() - start) / 1000;
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
      renderer.render({ scene: mesh });
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setSize);
      if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
    };
  }, []);

  // Sync params to uniforms
  useEffect(() => {
    const program = programRef.current;
    if (!program) return;
    program.uniforms.uOctaves.value = params.octaves;
    program.uniforms.uFrequency.value = params.frequency;
    program.uniforms.uSpeed.value = params.speed;
    program.uniforms.uHue.value = params.hue;
    program.uniforms.uContrast.value = params.contrast;
  }, [params]);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">
        <div
          ref={containerRef}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-subtle bg-subtle"
        />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
          / Live shader — params update instantly
        </p>
      </div>

      <div className="lg:col-span-4 space-y-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Presets
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setParams(p.params)}
                className="rounded-sm border border-foreground/15 px-3 py-2 text-sm font-medium tracking-tight transition-colors hover:border-foreground hover:bg-foreground hover:text-inverse"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 border-t border-subtle pt-6">
          <Slider
            label="Octaves"
            min={1}
            max={8}
            step={1}
            value={params.octaves}
            display={params.octaves.toFixed(0)}
            onChange={(v) => setParams((p) => ({ ...p, octaves: v }))}
          />
          <Slider
            label="Frequency"
            min={0.3}
            max={3.5}
            step={0.05}
            value={params.frequency}
            display={params.frequency.toFixed(2)}
            onChange={(v) => setParams((p) => ({ ...p, frequency: v }))}
          />
          <Slider
            label="Speed"
            min={0}
            max={0.3}
            step={0.005}
            value={params.speed}
            display={params.speed.toFixed(3)}
            onChange={(v) => setParams((p) => ({ ...p, speed: v }))}
          />
          <Slider
            label="Hue"
            min={0}
            max={1}
            step={0.01}
            value={params.hue}
            display={params.hue.toFixed(2)}
            onChange={(v) => setParams((p) => ({ ...p, hue: v }))}
          />
          <Slider
            label="Contrast"
            min={0.5}
            max={3}
            step={0.05}
            value={params.contrast}
            display={params.contrast.toFixed(2)}
            onChange={(v) => setParams((p) => ({ ...p, contrast: v }))}
          />
        </div>

        <button
          type="button"
          onClick={() =>
            setParams({
              octaves: Math.floor(Math.random() * 7) + 2,
              frequency: 0.5 + Math.random() * 2.5,
              speed: Math.random() * 0.2,
              hue: Math.random(),
              contrast: 0.8 + Math.random() * 1.8,
            })
          }
          className="w-full rounded-sm bg-foreground px-5 py-3 text-sm font-medium text-inverse transition-opacity hover:opacity-90"
        >
          Randomize
        </button>
      </div>
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  display,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        <label htmlFor={`slider-${label}`}>{label}</label>
        <span className="text-foreground tabular-nums">{display}</span>
      </div>
      <input
        id={`slider-${label}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(
          "mt-2 h-1 w-full appearance-none rounded-full bg-subtle outline-none",
          "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:cursor-pointer",
          "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-foreground [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer",
        )}
      />
    </div>
  );
}
