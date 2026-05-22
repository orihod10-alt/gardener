"use client";

import { useScroll, useSpring, motion, useReducedMotion } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        bottom: 0,
        width: "1px",
        background: "#7dc47f",
        transformOrigin: "top",
        scaleY,
        zIndex: 100,
        pointerEvents: "none",
      }}
    />
  );
}
