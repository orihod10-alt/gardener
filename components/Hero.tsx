"use client";

import { motion, useReducedMotion } from "framer-motion";

const HERO_VIDEO = "https://cdn.pixabay.com/video/2025/01/22/254016_large.mp4";
const FALLBACK_VIDEO =
  "https://videos.pexels.com/video-files/4825701/4825701-uhd_2560_1440_25fps.mp4";

const CHARS = ["ג", "נ", "ן"];
const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Video background */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
        <source src={FALLBACK_VIDEO} type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(13,31,14,0.96) 0%, rgba(13,31,14,0.42) 55%, rgba(13,31,14,0.18) 100%)",
        }}
      />

      {/* Centered content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? undefined
              : { delay: 0.2, duration: 0.9, ease: EASE }
          }
          style={{
            color: "#7dc47f",
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.14em",
            marginBottom: "2rem",
            fontWeight: 300,
          }}
        >
          // שורשים בקיימות
        </motion.div>

        {/* Massive heading with per-character animation */}
        <h1
          className="font-display font-black"
          style={{
            fontSize: "clamp(8rem, 18vw, 16rem)",
            color: "#f5f0e8",
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            marginBottom: "2.5rem",
            display: "flex",
          }}
        >
          {CHARS.map((char, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced ? undefined : { opacity: 0, x: -18 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.4 + i * 0.03,
                duration: 0.85,
                ease: EASE,
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? undefined
              : { delay: 0.55, duration: 0.9, ease: EASE }
          }
          style={{
            color: "rgba(245,240,232,0.75)",
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            lineHeight: 1.8,
            maxWidth: "480px",
            marginBottom: "2rem",
          }}
        >
          אני מעצב גינות בירושלים כבר 15 שנה. כל גינה היא יצירה חיה, אני כאן
          כדי לעזור לך לטפח את שלך.
        </motion.p>

        {/* Badge pills */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? undefined
              : { delay: 0.72, duration: 0.8, ease: EASE }
          }
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              background: "#c9a84c",
              color: "#0d1f0e",
              borderRadius: "9999px",
              padding: "8px 22px",
              fontSize: "13px",
              fontFamily: "var(--font-body)",
              fontWeight: 500,
            }}
          >
            15+ שנים
          </span>
          <span
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#f5f0e8",
              borderRadius: "9999px",
              padding: "8px 22px",
              fontSize: "13px",
              fontFamily: "var(--font-body)",
              fontWeight: 300,
            }}
          >
            200+ גינות
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "36px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, #7dc47f, transparent)",
            animation: "pulse-line 2.4s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
