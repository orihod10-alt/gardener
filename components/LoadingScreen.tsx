"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const WORDS = ["עיצוב", "גינון", "טבע"];

export function LoadingScreen() {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      document.body.style.overflow = "";
      setVisible(false);
      return;
    }

    const duration = 2500;
    const start = Date.now();

    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * 100);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(100);
        setTimeout(() => {
          document.body.style.overflow = "";
          setVisible(false);
        }, 400);
      }
    };

    requestAnimationFrame(tick);

    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length);
    }, 800);

    return () => clearInterval(interval);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#060a06",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          {/* Cycling word */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              height: "80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-display"
                style={{
                  fontSize: "clamp(3rem, 8vw, 4.5rem)",
                  color: "#f5f0e8",
                  fontStyle: "italic",
                  fontWeight: 300,
                  whiteSpace: "nowrap",
                  letterSpacing: "-0.02em",
                }}
              >
                {WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Counter — bottom right */}
          <div
            style={{
              position: "absolute",
              bottom: "56px",
              right: "48px",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(4rem, 10vw, 7.5rem)",
              color: "#f5f0e8",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              opacity: 0.8,
            }}
          >
            {String(count).padStart(3, "0")}
          </div>

          {/* Progress bar */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "3px",
              background: "rgba(125,196,127,0.1)",
            }}
          >
            <div
              style={{
                height: "100%",
                background: "#7dc47f",
                width: `${count}%`,
                transition: "width 0.04s linear",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
