"use client";

import { motion, useReducedMotion } from "framer-motion";

const VIDEO_SRC = "https://cdn.pixabay.com/video/2025/01/22/254016_large.mp4";
const VIDEO_FALLBACK =
  "https://videos.pexels.com/video-files/4825701/4825701-uhd_2560_1440_25fps.mp4";

const EASE = [0.16, 1, 0.3, 1] as const;

export function VideoBreak() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      style={{
        position: "relative",
        height: "60vh",
        minHeight: "380px",
        overflow: "hidden",
      }}
    >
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
        <source src={VIDEO_SRC} type="video/mp4" />
        <source src={VIDEO_FALLBACK} type="video/mp4" />
      </video>

      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(13,31,14,0.68)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
          zIndex: 1,
        }}
      >
        <motion.blockquote
          className="font-display"
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: EASE }}
          style={{
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(2rem, 5vw, 4rem)",
            color: "#f5f0e8",
            maxWidth: "22ch",
            lineHeight: 1.4,
            letterSpacing: "-0.01em",
            paddingInline: "4px",
          }}
        >
          גינון איננו עבודה, הוא דרך חיים.
        </motion.blockquote>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
          style={{
            color: "#7dc47f",
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.14em",
            marginTop: "1.75rem",
            fontWeight: 300,
          }}
        >
          // הפילוסופיה שלנו
        </motion.div>
      </div>
    </section>
  );
}
