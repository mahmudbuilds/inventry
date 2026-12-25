"use client";

import { useEffect, useRef } from "react";

interface DitherHalftoneBgProps {
  variant?: "hero" | "footer";
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_dpr;
  uniform vec2 u_pointer;
  uniform float u_pointerActive;
  uniform float u_variant;

  // Classic 2D simplex noise for organic liquid-silk folds
  vec3 permute(vec3 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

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
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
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

  float fbm2(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    v += a * snoise(p);
    p = rot * p * 1.92 + vec2(1.7, 9.2);
    a *= 0.5;
    v += a * snoise(p);
    return v;
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * snoise(p);
      p = rot * p * 1.92 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Recursive 8x8 Bayer ordered dithering value in [0, 1)
  float bayer2(vec2 a) {
    a = floor(a);
    return fract(dot(a, vec2(0.5, a.y * 0.75)));
  }

  float bayer4(vec2 a) {
    return bayer2(0.5 * a) * 0.25 + bayer2(a);
  }

  float bayer8(vec2 a) {
    return bayer4(0.5 * a) * 0.25 + bayer2(a);
  }

  float computeField(vec2 uv, float aspect, float t) {
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Fluid diagonal silk folds with 1-stage domain warp + 3-octave surface (7 noise taps vs 20)
    vec2 q = vec2(
      fbm2(p * 1.18 + vec2(t * 0.08, -t * 0.05)),
      fbm2(p * 1.18 + vec2(-t * 0.06 + 3.2, t * 0.07 + 1.4))
    );

    float n = fbm3(p * 1.32 + 1.25 * q + vec2(t * 0.04, -t * 0.03));
    float silk = smoothstep(-0.62, 0.76, n);

    // Architectural light composition: luminous upper/flank arcs, calm center text zone
    float envelope = 0.0;
    if (u_variant < 0.5) {
      // Hero: sweeping studio key light from upper-right and soft lower-left horizon
      float upperArc = exp(-pow((uv.x - 0.52) / 0.58, 2.0) - pow((uv.y - 0.86) / 0.36, 2.0));
      float rightSweep = exp(-pow((uv.x - 0.86) / 0.34, 2.0) - pow((uv.y - 0.58) / 0.48, 2.0));
      float leftHorizon = exp(-pow((uv.x - 0.14) / 0.38, 2.0) - pow((uv.y - 0.28) / 0.42, 2.0));
      float centerCalm = exp(-pow((uv.x - 0.50) / 0.36, 2.0) - pow((uv.y - 0.64) / 0.22, 2.0));
      envelope = upperArc * 0.72 + rightSweep * 0.52 + leftHorizon * 0.42 - centerCalm * 0.18;
    } else {
      // Footer: graceful horizon glow rising softly from bottom corners
      float bottomArc = exp(-pow((uv.x - 0.50) / 0.68, 2.0) - pow((uv.y - 0.12) / 0.42, 2.0));
      float leftGlow = exp(-pow((uv.x - 0.16) / 0.36, 2.0) - pow((uv.y - 0.58) / 0.42, 2.0));
      float rightGlow = exp(-pow((uv.x - 0.84) / 0.36, 2.0) - pow((uv.y - 0.46) / 0.44, 2.0));
      envelope = bottomArc * 0.65 + leftGlow * 0.42 + rightGlow * 0.45;
    }

    // Gentle pointer light swell
    if (u_pointerActive > 0.01) {
      vec2 dp = vec2((uv.x - u_pointer.x) * aspect, uv.y - u_pointer.y);
      float ptrGlow = exp(-dot(dp, dp) * 5.5) * 0.28 * u_pointerActive;
      envelope += ptrGlow;
    }

    return clamp(silk * 0.58 + envelope * 0.64, 0.0, 1.0);
  }

  void main() {
    vec2 fragPx = gl_FragCoord.xy;
    vec2 uv = fragPx / u_resolution;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Fine micro-halftone lattice in CSS pixels (crisp 6px screen pitch)
    float cellPx = 6.0 * u_dpr;
    vec2 cellIdx = floor(fragPx / cellPx);
    vec2 cellCenterPx = (cellIdx + 0.5) * cellPx;
    vec2 cellUv = cellCenterPx / u_resolution;

    float field = computeField(cellUv, aspect, u_time);

    // Subtle 8x8 Bayer ordered dither dissolves low-luminance edges organically
    float dither = bayer8(cellIdx);
    float modulated = clamp(field + (dither - 0.5) * 0.18, 0.0, 1.0);

    // Smooth continuous anti-aliased halftone dot radius (no harsh tier jumps)
    vec2 local = (fragPx - cellCenterPx) / cellPx; // [-0.5, 0.5]
    float dist = length(local);
    float radius = mix(0.0, 0.40, pow(modulated, 1.35));
    float aa = max(1.0 / cellPx, 0.08);
    float dotMask = 1.0 - smoothstep(radius - aa, radius + aa, dist);

    // Coolors editorial palette: #1B2021 obsidian, #30343F charcoal, #89023E burgundy, #EA638C rose, #FFD9DA blush
    vec3 bg = vec3(0.086, 0.102, 0.106); // deep #161A1B harmonizing with #1B2021
    vec3 charcoal = vec3(0.188, 0.204, 0.247); // #30343F
    vec3 burgundy = vec3(0.537, 0.008, 0.243); // #89023E
    vec3 rose = vec3(0.918, 0.388, 0.549); // #EA638C
    vec3 blush = vec3(1.000, 0.851, 0.855); // #FFD9DA

    vec3 glowCol;
    vec3 dotCol;

    if (u_variant < 0.5) {
      glowCol = mix(bg, charcoal, smoothstep(0.05, 0.55, field) * 0.65);
      glowCol = mix(glowCol, burgundy, pow(field, 1.55) * 0.42);
      dotCol = mix(charcoal, burgundy, smoothstep(0.14, 0.48, field));
      dotCol = mix(dotCol, rose, smoothstep(0.42, 0.80, field));
      dotCol = mix(dotCol, blush, smoothstep(0.76, 0.99, field) * 0.72);
    } else {
      glowCol = mix(bg, charcoal, smoothstep(0.05, 0.58, field) * 0.60);
      glowCol = mix(glowCol, burgundy, pow(field, 1.65) * 0.36);
      dotCol = mix(charcoal, burgundy, smoothstep(0.16, 0.52, field));
      dotCol = mix(dotCol, rose, smoothstep(0.48, 0.84, field) * 0.92);
      dotCol = mix(dotCol, blush, smoothstep(0.78, 0.99, field) * 0.62);
    }

    // Subtle filmic grain on the background surface itself
    float surfaceNoise = (dither - 0.5) * 0.015;
    vec3 color = mix(glowCol + surfaceNoise, dotCol, dotMask * smoothstep(0.06, 0.28, modulated) * 0.90);

    // Soft top and bottom vertical edge feathering into adjacent sections
    float edgeFade = smoothstep(0.0, 0.08, uv.y) * smoothstep(1.0, 0.94, uv.y);
    color = mix(bg, color, mix(0.65, 1.0, edgeFade));

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function startWebGLHalftone(
  canvas: HTMLCanvasElement,
  gl: WebGLRenderingContext,
  variant: "hero" | "footer",
  pointerTarget: { x: number; y: number; active: number; lastMoveMs: number },
  pointerSmooth: { x: number; y: number; active: number },
  onRectChange: () => void,
): {
  renderStatic: () => void;
  start: () => void;
  stop: () => void;
  cleanup: () => void;
} | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = vs && fs ? gl.createProgram() : null;

  if (!vs || !fs || !program) {
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  // biome-ignore lint/correctness/useHookAtTopLevel: WebGLRenderingContext.useProgram is a WebGL API, not a React hook
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  // Fullscreen triangle covering clip space cleanly
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_resolution");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uDpr = gl.getUniformLocation(program, "u_dpr");
  const uPtr = gl.getUniformLocation(program, "u_pointer");
  const uPtrActive = gl.getUniformLocation(program, "u_pointerActive");
  const uVariant = gl.getUniformLocation(program, "u_variant");

  // Cap DPR at 1.25: 6px halftone cells use analytical smoothstep AA,
  // so 2x DPR quadruples fragment load without improving visual crispness.
  let dpr = 1;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const nextW = Math.floor(w * dpr);
    const nextH = Math.floor(h * dpr);
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
      gl.viewport(0, 0, nextW, nextH);
    }
    onRectChange();
  };

  resize();
  gl.uniform1f(uVariant, variant === "hero" ? 0.0 : 1.0);

  let elapsedSec = 2.4;
  let lastFrameMs = 0;

  const render = (timeSec: number, dtScale: number) => {
    const lerpFactor = Math.min(1, 0.08 * dtScale);
    pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * lerpFactor;
    pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * lerpFactor;
    pointerSmooth.active +=
      (pointerTarget.active - pointerSmooth.active) * lerpFactor;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, timeSec);
    gl.uniform1f(uDpr, dpr);
    gl.uniform2f(uPtr, pointerSmooth.x, pointerSmooth.y);
    gl.uniform1f(uPtrActive, pointerSmooth.active);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let rafId = 0;
  let running = false;
  let lastRenderMs = 0;

  // Ambient silk drift looks silky at ~30fps; step up to 60fps during pointer motion
  const IDLE_FRAME_MS = 33;
  const ACTIVE_POINTER_WINDOW_MS = 900;

  const tick = (now: number) => {
    if (!running) return;
    rafId = window.requestAnimationFrame(tick);

    const isPointerWarm =
      now - pointerTarget.lastMoveMs < ACTIVE_POINTER_WINDOW_MS;
    const minInterval = isPointerWarm ? 15 : IDLE_FRAME_MS;
    if (lastRenderMs > 0 && now - lastRenderMs < minInterval) {
      return;
    }

    const dtMs = lastFrameMs > 0 ? Math.min(now - lastFrameMs, 100) : 16.67;
    elapsedSec += dtMs / 1000;
    lastFrameMs = now;
    lastRenderMs = now;
    render(elapsedSec, dtMs / 16.67);
  };

  const start = () => {
    if (running) return;
    running = true;
    lastFrameMs = performance.now();
    lastRenderMs = 0;
    rafId = window.requestAnimationFrame(tick);
  };

  const stop = () => {
    if (!running) return;
    running = false;
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const renderStatic = () => {
    render(elapsedSec, 1);
  };

  const ro = new ResizeObserver(() => {
    resize();
    if (!running) renderStatic();
  });
  ro.observe(canvas);

  return {
    renderStatic,
    start,
    stop,
    cleanup: () => {
      stop();
      ro.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

export function DitherHalftoneBg({
  variant = "hero",
  className = "",
}: DitherHalftoneBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const pointerTarget = { x: 0.55, y: 0.6, active: 0, lastMoveMs: -10000 };
    const pointerSmooth = { x: 0.55, y: 0.6, active: 0 };

    // Cache canvas rect to avoid synchronous layout reads on every pointermove
    let cachedRect = canvas.getBoundingClientRect();
    let rectDirty = false;
    const markRectDirty = () => {
      rectDirty = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || reduceMotion) return;
      if (rectDirty) {
        cachedRect = canvas.getBoundingClientRect();
        rectDirty = false;
      }
      if (cachedRect.width <= 0 || cachedRect.height <= 0) return;
      const nx = (e.clientX - cachedRect.left) / cachedRect.width;
      const ny = 1 - (e.clientY - cachedRect.top) / cachedRect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        pointerTarget.x = nx;
        pointerTarget.y = ny;
        pointerTarget.active = 1;
        pointerTarget.lastMoveMs = performance.now();
      } else if (pointerTarget.active !== 0) {
        pointerTarget.active = 0;
        pointerTarget.lastMoveMs = performance.now();
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", markRectDirty, { passive: true });

    let controller: {
      renderStatic: () => void;
      start: () => void;
      stop: () => void;
      cleanup: () => void;
    } | null = null;

    // Try WebGL first for GPU-accelerated domain-warped halftone/dither shader
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "default",
    });

    if (gl) {
      controller = startWebGLHalftone(
        canvas,
        gl,
        variant,
        pointerTarget,
        pointerSmooth,
        markRectDirty,
      );
    }

    // Batched 2D fallback if WebGL is unavailable (3 fill passes instead of ~20k)
    if (!controller) {
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", markRectDirty);
        return;
      }

      let width = 1;
      let height = 1;
      const resize2d = () => {
        const rect = canvas.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        markRectDirty();
      };
      resize2d();

      let elapsedSec = 1.6;
      let lastFrameMs = 0;
      let lastRenderMs = 0;

      const draw2d = (t: number) => {
        ctx.fillStyle = "#161A1B";
        ctx.fillRect(0, 0, width, height);
        const pitch = 9;
        const cols = Math.ceil(width / pitch);
        const rows = Math.ceil(height / pitch);
        const TWO_PI = Math.PI * 2;
        const isHero = variant === "hero";

        const bucketLow: number[] = [];
        const bucketMid: number[] = [];
        const bucketHigh: number[] = [];

        for (let row = 0; row < rows; row++) {
          const y = row * pitch + pitch * 0.5;
          const ny = y / height;
          for (let col = 0; col < cols; col++) {
            const x = col * pitch + pitch * 0.5;
            const nx = x / width;
            const wave =
              (Math.sin(nx * 3.2 + t * 0.35 + Math.cos(ny * 2.6 - t * 0.22)) +
                Math.cos(ny * 3.1 - t * 0.28 + Math.sin(nx * 2.4 + t * 0.2)) +
                2) *
              0.25;
            const env = isHero
              ? Math.exp(
                  -(((nx - 0.52) / 0.6) ** 2) - ((ny - 0.18) / 0.45) ** 2,
                ) * 0.65
              : Math.exp(
                  -(((nx - 0.5) / 0.7) ** 2) - ((ny - 0.85) / 0.45) ** 2,
                ) * 0.65;
            const v = Math.max(0, Math.min(1, wave * 0.55 + env * 0.65));
            if (v < 0.16) continue;
            const r = Math.min(2.6, v ** 1.35 * 2.6);
            if (v > 0.62) {
              bucketHigh.push(x, y, r);
            } else if (v > 0.36) {
              bucketMid.push(x, y, r);
            } else {
              bucketLow.push(x, y, r);
            }
          }
        }

        const drawBucket = (arr: number[], fill: string) => {
          if (arr.length === 0) return;
          ctx.fillStyle = fill;
          ctx.beginPath();
          for (let i = 0; i < arr.length; i += 3) {
            const x = arr[i];
            const y = arr[i + 1];
            const r = arr[i + 2];
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, TWO_PI);
          }
          ctx.fill();
        };

        drawBucket(bucketLow, "rgba(137, 2, 62, 0.35)");
        drawBucket(bucketMid, "rgba(137, 2, 62, 0.68)");
        drawBucket(bucketHigh, "rgba(234, 99, 140, 0.58)");
      };

      let rafId = 0;
      let running = false;

      const tick2d = (now: number) => {
        if (!running) return;
        rafId = window.requestAnimationFrame(tick2d);
        if (lastRenderMs > 0 && now - lastRenderMs < 42) return;
        if (lastFrameMs > 0) {
          elapsedSec += Math.min((now - lastFrameMs) / 1000, 0.1);
        }
        lastFrameMs = now;
        lastRenderMs = now;
        draw2d(elapsedSec);
      };

      const start2d = () => {
        if (running) return;
        running = true;
        lastFrameMs = performance.now();
        lastRenderMs = 0;
        rafId = window.requestAnimationFrame(tick2d);
      };

      const stop2d = () => {
        if (!running) return;
        running = false;
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      };

      const ro2d = new ResizeObserver(() => {
        resize2d();
        if (!running) draw2d(elapsedSec);
      });
      ro2d.observe(canvas);

      controller = {
        renderStatic: () => draw2d(elapsedSec),
        start: start2d,
        stop: stop2d,
        cleanup: () => {
          stop2d();
          ro2d.disconnect();
        },
      };
    }

    const syncLoop = () => {
      if (!controller) return;
      if (reduceMotion) {
        controller.stop();
        controller.renderStatic();
      } else if (isVisible && isTabVisible) {
        controller.start();
      } else {
        controller.stop();
      }
    };

    controller.renderStatic();
    syncLoop();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        syncLoop();
      },
      { threshold: 0.01, rootMargin: "80px 0px" },
    );
    io.observe(canvas);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      syncLoop();
    };
    motionQuery.addEventListener("change", onMotionChange);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      controller?.cleanup();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", markRectDirty);
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#161A1B] ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle architectural vignette keeping text calm and legible */}
      <div
        className={
          variant === "hero"
            ? "absolute inset-0 bg-[radial-gradient(ellipse_62%_44%_at_50%_27%,rgba(22,26,27,0.54)_0%,rgba(22,26,27,0.42)_58%,rgba(22,26,27,0.86)_100%)]"
            : "absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_38%,rgba(22,26,27,0.56)_0%,rgba(22,26,27,0.48)_64%,rgba(22,26,27,0.88)_100%)]"
        }
      />
    </div>
  );
}
