"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { type ReactNode, useRef } from "react";

export const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export const SMOOTH_SPRING = {
  stiffness: 420,
  damping: 34,
  mass: 0.6,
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
  y = 14,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.38, delay, ease: SMOOTH_EASE }}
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
 * Direct scroll-linked subtle lift and scale settle without spring lag
 * or 3D perspective rasterization overhead.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 36%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.985, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.85, 1]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref}>
      <motion.div style={{ y, scale, opacity }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}
