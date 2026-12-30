"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

/**
 * Counts up once when scrolled into view. Server HTML and reduced-motion show
 * the final value; only motion users in view see the count.
 */
export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  className,
  duration = 1.4,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(value);
  const rendered = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!inView || prefersReduced) return;
    count.set(0);
    const controls = animate(count, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, prefersReduced, count, value, duration]);

  return (
    <motion.span ref={ref} className={className}>
      {rendered}
    </motion.span>
  );
}
