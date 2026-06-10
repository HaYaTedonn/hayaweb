"use client";

import { Mesh, Program, Renderer, Triangle } from "ogl";
import { useEffect, useRef } from "react";

/**
 * Hero shader — domain-warped fBm with mouse-velocity smear,
 * ripple, gradient-ridge caustics, subtle chromatic aberration,
 * animated film grain, and vignette. Light/dark aware.
 *
 * Single-pass, ~60fps on M1 / iPhone 14 at DPR 1.5.
 */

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
  uniform vec2  uResolution;
  uniform vec2  uMouse;        // smoothed cursor, 0..1
  uniform vec2  uMouseVel;     // smoothed velocity, signed
  uniform float uMotion;       // 0 = reduced motion, 1 = full
  uniform float uDark;         // 0 = light, 1 = dark
  uniform float uHover;        // 0..1 — gentle global intensity boost
  uniform float uQuality;      // 1.0 desktop, 0.6 low-end (octave/effects scalar)

  varying vec2 vUv;

  // ---------- Simplex noise (Ashima) ----------
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(
      0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
      0.0
    );
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  // Domain-warped fbm — marbled / ink-in-water aesthetic.
  // q and r recursively perturb the sample position.
  float warped(vec2 p, float t) {
    vec2 q = vec2(
      fbm4(p + vec2(0.00, 0.00) + 0.10 * t),
      fbm4(p + vec2(5.20, 1.30) + 0.08 * t)
    );
    vec2 r = vec2(
      fbm4(p + 3.6 * q + vec2(1.7, 9.2) - 0.13 * t),
      fbm4(p + 3.6 * q + vec2(8.3, 2.8) + 0.11 * t)
    );
    return fbm5(p + 3.6 * r);
  }

  // ACES filmic tone curve — keeps highlights from blowing out.
  vec3 aces(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  // Hash for animated grain.
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = uTime * 0.045 * uMotion;

    // --- Mouse interaction ---
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
    vec2 toMouse = p - m;
    float md = length(toMouse);

    // Soft radial ripple around cursor — phase animated.
    float falloff = exp(-md * md * 5.5);
    float ripple = sin(md * 14.0 - uTime * 1.4) * falloff * 0.026 * uMotion;
    p += normalize(toMouse + 1e-4) * ripple;

    // Velocity-driven smear — gentle motion blur replacement.
    p += uMouseVel * 0.18 * uMotion;

    // --- Main field: domain warping ---
    float field = warped(p * 1.3, t);

    // Slow secondary layer for depth.
    float slow = fbm4(p * 0.55 + vec2(-t * 0.18, t * 0.22));

    // Gradient-ridge highlight (caustic feel).
    float eps = 0.011;
    float gx = warped((p + vec2(eps, 0.0)) * 1.3, t) - field;
    float gy = warped((p + vec2(0.0, eps)) * 1.3, t) - field;
    float ridge = smoothstep(0.005, 0.055, length(vec2(gx, gy)));

    // Combined flow value used for color blending.
    float flow = smoothstep(-0.55, 0.55, field * 0.7 + slow * 0.3);

    // --- Palettes ---
    // Light: warm ivory → cool stone — restrained, paper-like.
    vec3 lA = vec3(0.987, 0.980, 0.971); // warm ivory hi
    vec3 lB = vec3(0.928, 0.918, 0.900); // warm dust
    vec3 lC = vec3(0.880, 0.892, 0.908); // cool stone
    vec3 lD = vec3(0.812, 0.812, 0.808); // mid neutral
    vec3 lVig  = vec3(0.972, 0.965, 0.954);
    vec3 lHi   = vec3(1.000, 0.997, 0.988);

    // Dark: deep neutral with cool blue-gray and warm umber accents.
    vec3 dA = vec3(0.052, 0.054, 0.060);
    vec3 dB = vec3(0.082, 0.078, 0.072);
    vec3 dC = vec3(0.070, 0.080, 0.098);
    vec3 dD = vec3(0.128, 0.115, 0.090);
    vec3 dVig  = vec3(0.026, 0.027, 0.031);
    vec3 dHi   = vec3(0.230, 0.232, 0.245);

    vec3 cA = mix(lA, dA, uDark);
    vec3 cB = mix(lB, dB, uDark);
    vec3 cC = mix(lC, dC, uDark);
    vec3 cD = mix(lD, dD, uDark);
    vec3 cVig = mix(lVig, dVig, uDark);
    vec3 cHi  = mix(lHi,  dHi,  uDark);

    vec3 c1 = mix(cA, cB, flow);
    vec3 c2 = mix(cC, cD, slow * 0.5 + 0.5);
    vec3 color = mix(c1, c2, field * 0.45 + 0.4);

    // Caustic highlight along the gradient ridge.
    color = mix(color, cHi, ridge * 0.12);

    // Soft mouse halo — pulls highlight subtly toward cursor.
    color = mix(color, cHi, falloff * 0.06 * uHover);

    // Vignette.
    float vignette = 1.0 - smoothstep(0.42, 1.30, length(p));
    color = mix(cVig, color, vignette * 0.78 + 0.22);

    // Subtle per-channel offset for a hint of chromatic depth.
    float ca = (0.008 + falloff * 0.020) * uQuality;
    color.r += ca * (snoise(p * 5.0 + uTime * 0.25) * 0.5);
    color.b -= ca * (snoise(p * 5.0 - uTime * 0.25) * 0.5);

    // Animated film grain — finer in light, slightly coarser in dark.
    float grainAmp = mix(0.014, 0.022, uDark);
    float g = hash21(uv * uResolution * 0.5 + uTime * 7.0);
    color -= (g - 0.5) * grainAmp;

    // Filmic tone curve — keeps the highlight side gentle.
    color = aces(color * 1.02);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function HeroShader() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The shader (4–5 octave domain-warped fBm) is the heaviest thing on the
    // page. Defer its whole setup until the browser is idle so it never
    // competes with the hero headline for first paint / LCP. Everything below
    // runs inside init(); the effect's own cleanup tears down whichever stage
    // we reached.
    let cancelled = false;
    let teardown: (() => void) | null = null;

    const init = () => {
      if (cancelled || !container) return;

      // Heuristic: small viewports imply mobile — dial back resolution + rate.
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      // Lower DPR on mobile: fragment cost scales with pixel count, and the
      // field is soft enough that 1.25× reads as crisp.
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      const quality = isMobile ? 0.6 : 1.0;
      // Cap mobile to ~36fps — the motion is slow, so the extra frames are
      // imperceptible but roughly halve GPU + compositor work (battery, INP).
      const minFrameMs = isMobile ? 1000 / 36 : 0;

      const renderer = new Renderer({
        dpr,
        alpha: false,
        antialias: false,
        premultipliedAlpha: false,
      });
      const gl = renderer.gl;
      container.appendChild(gl.canvas);
      // Fade the canvas up once its first frame is on screen — avoids a hard
      // pop and any flash before the deferred init runs.
      gl.canvas.style.opacity = "0";
      gl.canvas.style.transition = "opacity 900ms cubic-bezier(0.22,1,0.36,1)";

      const isDark = () => (document.documentElement.dataset.theme === "dark" ? 1 : 0);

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
          uMouse: { value: [0.5, 0.5] },
          uMouseVel: { value: [0, 0] },
          uMotion: { value: prefersReducedMotion ? 0 : 1 },
          uDark: { value: isDark() },
          uHover: { value: 0 },
          uQuality: { value: quality },
        },
      });

      let targetDark = isDark();
      let currentDark = targetDark;
      const themeObserver = new MutationObserver(() => {
        targetDark = isDark();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      const mesh = new Mesh(gl, { geometry, program });

      // Pointer state: target, smoothed, previous-smoothed for velocity.
      const target = { x: 0.5, y: 0.5 };
      const smooth = { x: 0.5, y: 0.5 };
      const prevSmooth = { x: 0.5, y: 0.5 };
      const vel = { x: 0, y: 0 };
      let targetHover = 0;
      let currentHover = 0;
      let lastInputAt = 0;

      const updateTarget = (clientX: number, clientY: number) => {
        const rect = container.getBoundingClientRect();
        target.x = (clientX - rect.left) / rect.width;
        target.y = 1 - (clientY - rect.top) / rect.height;
        targetHover = 1;
        lastInputAt = performance.now();
      };

      const onPointerMove = (e: PointerEvent) => {
        updateTarget(e.clientX, e.clientY);
      };
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches.length === 0) return;
        const t = e.touches[0];
        updateTarget(t.clientX, t.clientY);
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });

      let rafId = 0;
      const start = performance.now();
      let isVisible = true;
      // Pause entirely when the hero scrolls off OR the tab is backgrounded.
      let pageVisible = !document.hidden;
      let lastFrame = 0;
      let firstFramePainted = false;
      const onVisibility = () => {
        pageVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisible = entry.isIntersecting;
          }
        },
        { threshold: 0 },
      );
      observer.observe(container);

      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (!isVisible || !pageVisible) return;

        const now = performance.now();
        // Frame-rate cap (mobile). Skip the frame but keep the loop alive.
        if (minFrameMs && now - lastFrame < minFrameMs) return;
        lastFrame = now;
        const elapsed = (now - start) / 1000;

        // Smooth cursor + derive velocity (signed, in normalized units).
        prevSmooth.x = smooth.x;
        prevSmooth.y = smooth.y;
        smooth.x += (target.x - smooth.x) * 0.07;
        smooth.y += (target.y - smooth.y) * 0.07;
        // Damped velocity — only carries recent motion energy.
        vel.x = vel.x * 0.85 + (smooth.x - prevSmooth.x) * 0.55;
        vel.y = vel.y * 0.85 + (smooth.y - prevSmooth.y) * 0.55;

        // Decay hover after 1.6s of no input — feels like the field "settles".
        if (now - lastInputAt > 1600) targetHover = 0;
        currentHover += (targetHover - currentHover) * 0.05;

        currentDark += (targetDark - currentDark) * 0.06;

        program.uniforms.uTime.value = elapsed;
        program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
        program.uniforms.uMouse.value = [smooth.x, smooth.y];
        program.uniforms.uMouseVel.value = [vel.x, vel.y];
        program.uniforms.uDark.value = currentDark;
        program.uniforms.uHover.value = currentHover;

        renderer.render({ scene: mesh });

        if (!firstFramePainted) {
          firstFramePainted = true;
          gl.canvas.style.opacity = "1";
        }
      };
      tick();

      teardown = () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        themeObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("resize", setSize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("touchmove", onTouchMove);
        if (gl.canvas.parentNode) {
          gl.canvas.parentNode.removeChild(gl.canvas);
        }
      };
    };

    // Schedule the deferred init.
    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (typeof ric === "function") {
      idleId = ric(init, { timeout: 400 });
    } else {
      timeoutId = window.setTimeout(init, 140);
    }

    return () => {
      cancelled = true;
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleId !== undefined && typeof cic === "function") cic(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      teardown?.();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true" />
  );
}
