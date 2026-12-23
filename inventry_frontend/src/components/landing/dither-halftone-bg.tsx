"use client";

import { useEffect, useRef } from "react";

interface DitherHalftoneBgProps {
  variant?: "hero" | "footer";
  className?: string;
}

// 4x4 Bayer ordered dithering threshold matrix normalized to [0, 1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

interface PaletteTier {
  color: string;
  radiusScale: number;
}

const PALETTES: Record<
  "hero" | "footer",
  { bg: string; tiers: PaletteTier[] }
> = {
  hero: {
    bg: "#080C16",
    tiers: [
      { color: "rgba(37, 68, 232, 0.28)", radiusScale: 0.22 },
      { color: "rgba(56, 97, 251, 0.50)", radiusScale: 0.34 },
      { color: "rgba(96, 145, 255, 0.72)", radiusScale: 0.44 },
      { color: "rgba(186, 214, 255, 0.88)", radiusScale: 0.5 },
    ],
  },
  footer: {
    bg: "#080C16",
    tiers: [
      { color: "rgba(30, 58, 138, 0.32)", radiusScale: 0.22 },
      { color: "rgba(37, 68, 232, 0.52)", radiusScale: 0.33 },
      { color: "rgba(16, 185, 129, 0.62)", radiusScale: 0.43 },
      { color: "rgba(167, 243, 208, 0.82)", radiusScale: 0.49 },
    ],
  },
};

export function DitherHalftoneBg({
  variant = "hero",
  className = "",
}: DitherHalftoneBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.65, y: 0.35, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const palette = PALETTES[variant];
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        pointerRef.current.x = nx;
        pointerRef.current.y = ny;
        pointerRef.current.active = true;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    const drawFrame = (timeSec: number) => {
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);

      // Fine halftone screen pitch scaled cleanly by viewport width
      const pitch = width < 640 ? 11 : 12;
      const cols = Math.ceil(width / pitch) + 1;
      const rows = Math.ceil(height / pitch) + 1;

      // Pre-allocate coordinate buckets per tonal tier for batched 60fps canvas fills
      const tierCount = palette.tiers.length;
      const bucketsX: number[][] = Array.from({ length: tierCount }, () => []);
      const bucketsY: number[][] = Array.from({ length: tierCount }, () => []);

      const ptr = pointerRef.current;
      const isHero = variant === "hero";
      const speed = isHero ? 0.52 : 0.42;
      const t = timeSec * speed;

      for (let row = 0; row < rows; row++) {
        const py = row * pitch + pitch * 0.5;
        const ny = py / height;
        const bayerRow = BAYER_4X4[row & 3];

        // Half-step horizontal offset on odd rows mimics classic 45-degree print halftone screen
        const rowShift = (row & 1) * (pitch * 0.5);

        for (let col = 0; col < cols; col++) {
          const px = col * pitch + rowShift;
          const nx = px / width;

          // Layered flowing wave interference field
          const w1 = Math.sin(
            nx * 5.2 + t * 1.15 + Math.cos(ny * 3.1 - t * 0.65),
          );
          const w2 = Math.cos(
            ny * 4.6 - t * 0.85 + Math.sin((nx - ny) * 3.8 + t * 0.5),
          );
          const w3 = Math.sin((nx * 2.4 + ny * 3.2) * 2.2 - t * 0.9);

          let field = (w1 * 0.42 + w2 * 0.36 + w3 * 0.22 + 1) * 0.5;

          // Sculpt energy envelope: vibrant crests along top/sides, calm readable pocket over text
          if (isHero) {
            const topLift = Math.max(0, 1 - ny * 1.15) * 0.28;
            const sideSweep =
              Math.exp(-((nx - 0.82) ** 2 / 0.14 + (ny - 0.28) ** 2 / 0.18)) *
                0.38 +
              Math.exp(-((nx - 0.14) ** 2 / 0.12 + (ny - 0.72) ** 2 / 0.22)) *
                0.28;
            const centerCalm =
              Math.exp(-((nx - 0.48) ** 2 / 0.12 + (ny - 0.34) ** 2 / 0.1)) *
              0.22;
            field = field * 0.68 + topLift + sideSweep - centerCalm;
          } else {
            const edgeCrest =
              Math.exp(-((nx - 0.18) ** 2 / 0.16 + (ny - 0.35) ** 2 / 0.22)) *
                0.36 +
              Math.exp(-((nx - 0.85) ** 2 / 0.16 + (ny - 0.65) ** 2 / 0.24)) *
                0.38;
            const bottomFade =
              Math.max(0, 1 - Math.abs(ny - 0.45) * 1.35) * 0.18;
            field = field * 0.66 + edgeCrest + bottomFade;
          }

          // Subtle cursor ripple interaction
          if (ptr.active) {
            const dx = nx - ptr.x;
            const dy = (ny - ptr.y) * (height / Math.max(width, 1));
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.08) {
              field += Math.exp(-distSq / 0.018) * 0.24;
            }
          }

          const clamped = Math.max(0, Math.min(1, field));
          const threshold = bayerRow[col & 3];

          // Ordered Bayer dither gate selects active halftone dots
          const dithered = clamped * 1.18 - threshold * 0.58;
          if (dithered <= 0.16) continue;

          let tierIdx = 0;
          if (dithered > 0.76) {
            tierIdx = 3;
          } else if (dithered > 0.56) {
            tierIdx = 2;
          } else if (dithered > 0.36) {
            tierIdx = 1;
          }

          bucketsX[tierIdx].push(px);
          bucketsY[tierIdx].push(py);
        }
      }

      // Draw each halftone dot tier in a single batched path
      const TWO_PI = Math.PI * 2;
      for (let ti = 0; ti < tierCount; ti++) {
        const xs = bucketsX[ti];
        const ys = bucketsY[ti];
        if (xs.length === 0) continue;

        const tier = palette.tiers[ti];
        const r = Math.max(1.1, pitch * tier.radiusScale);

        ctx.fillStyle = tier.color;
        ctx.beginPath();
        for (let i = 0; i < xs.length; i++) {
          const x = xs[i];
          const y = ys[i];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, TWO_PI);
        }
        ctx.fill();
      }
    };

    const startTime = performance.now();

    if (reduceMotion) {
      drawFrame(1.4);
    } else {
      const tick = (now: number) => {
        if (isVisible) {
          drawFrame((now - startTime) / 1000);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [variant]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle architectural vignette ensuring crisp headline & footer copy contrast */}
      <div
        className={
          variant === "hero"
            ? "absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_30%,rgba(8,12,22,0.56)_0%,rgba(8,12,22,0.74)_78%,rgba(8,12,22,0.92)_100%)]"
            : "absolute inset-0 bg-[radial-gradient(ellipse_82%_76%_at_50%_42%,rgba(8,12,22,0.62)_0%,rgba(8,12,22,0.78)_80%,rgba(8,12,22,0.94)_100%)]"
        }
      />
    </div>
  );
}
