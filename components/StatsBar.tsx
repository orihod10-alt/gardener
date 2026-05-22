"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface StatConfig {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  formatted?: boolean;
}

const stats: StatConfig[] = [
  { target: 15, suffix: "+", label: "שנות ניסיון" },
  { target: 200, suffix: "+", label: "גינות מעוצבות" },
  { target: 98, suffix: "%", label: "שביעות רצון" },
  { target: 3500, prefix: "₪", label: "ממוצע פרויקט", formatted: true },
];

function StatNumber({ stat, index }: { stat: StatConfig; index: number }) {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (prefersReduced) {
      setCount(stat.target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * stat.target));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(stat.target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.target, prefersReduced]);

  const display = stat.formatted
    ? count.toLocaleString("he-IL")
    : String(count);

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReduced ? undefined : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: EASE }}
      className="text-center"
    >
      <div
        className="font-display font-black"
        style={{
          fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
          color: "#7dc47f",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {stat.prefix}
        {display}
        {stat.suffix}
      </div>
      <div
        style={{
          color: "rgba(245,240,232,0.48)",
          fontFamily: "var(--font-body)",
          fontSize: "11px",
          fontWeight: 300,
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          marginTop: "10px",
        }}
      >
        {stat.label}
      </div>
    </motion.div>
  );
}

export function StatsBar() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      style={{
        background: "#0d1f0e",
        padding: "40px 24px 48px",
        position: "relative",
        borderBottom: "1px solid rgba(125,196,127,0.08)",
      }}
    >
      {/* Top border draws right → left */}
      <motion.div
        initial={prefersReduced ? undefined : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "rgba(125,196,127,0.35)",
          transformOrigin: "right",
        }}
      />

      <div className="max-w-5xl mx-auto" style={{ position: "relative", zIndex: 1 }}>
        <div className="grid grid-cols-1 md:grid-cols-4">
          {stats.map((stat, i) => {
            const isLast = i === stats.length - 1;
            return (
              <div
                key={stat.label}
                className={[
                  "py-7 text-center md:px-8",
                  !isLast ? "stats-row-divider" : "",
                  i > 0 ? "stats-col-divider" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <StatNumber stat={stat} index={i} />
              </div>
            );
          })}
        </div>
      </div>


    </section>
  );
}
