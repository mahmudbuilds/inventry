"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type ReactNode, useRef } from "react";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const SMOOTH_SPRING = {
  stiffness: 110,
  damping: 24,
  mass: 0.7,
} as const;

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}

/**
 * Smooth spring-interpolated scroll-driven lift and perspective settle
 * as a centerpiece showcase enters the viewport.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
  tilt = true,
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 32%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [36, 0]);
  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const opacity = useTransform(smooth, [0, 0.45], [0.55, 1]);
  const rotateX = useTransform(smooth, [0, 1], [tilt ? 5 : 0, 0]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className="will-change-transform [perspective:1200px]">
      <motion.div
        style={{ y, scale, opacity, rotateX, transformOrigin: "50% 0%" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxMediaProps {
  children: ReactNode;
  className?: string;
  range?: number;
}

/**
 * Inner scroll-driven vertical glide for framed photographs.
 */
export function ParallaxMedia({
  children,
  className = "",
  range = 24,
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [-range, range]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, scale }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
