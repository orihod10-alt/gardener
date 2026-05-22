"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

function Word({
  children,
  progress,
  range,
  reduced,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <span
      style={{
        display: "inline-block",
        margin: "0 5px",
        paddingBottom: "0.15em",
      }}
    >
      <motion.span style={reduced ? { opacity: 1 } : { opacity }}>
        {children}
      </motion.span>
    </span>
  );
}

export function ScrollRevealText({ text }: { text: string }) {
  const container = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.85", "start 0.15"],
  });

  const words = text.split(" ");

  return (
    <div ref={container}>
      <p
        className="font-display"
        style={{
          textAlign: "right",
          lineHeight: 1.4,
          fontSize: "clamp(1.5rem, 5.5vw, 4.5rem)",
          color: "#0d1f0e",
          fontWeight: 400,
          paddingBottom: "0.3em",
          paddingRight: "0.1em",
        }}
      >
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[start, end]}
              reduced={reduced}
            >
              {word}
            </Word>
          );
        })}
      </p>
    </div>
  );
}
