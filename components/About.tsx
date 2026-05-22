"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export function About() {
  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true, margin: "-100px" });
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      style={{
        background: "#f5f0e8",
        padding: "128px 24px",
        overflow: "hidden",
      }}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Right column in RTL: images clip in from the right */}
        <motion.div
          initial={
            prefersReduced ? undefined : { clipPath: "inset(0 100% 0 0)" }
          }
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: EASE }}
          className="relative"
        >
          {/* Main image */}
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: "4/5", borderRadius: "8px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
              alt="גינה ירושלמית"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Overlay small image */}
          <div
            className="absolute overflow-hidden"
            style={{
              bottom: "-24px",
              left: "-24px",
              width: "180px",
              height: "140px",
              borderRadius: "8px",
              border: "6px solid #f5f0e8",
              boxShadow: "0 8px 32px rgba(13,31,14,0.18)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80"
              alt="פרטי גינה"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </motion.div>

        {/* Left column in RTL: staggered text reveal */}
        <div ref={textRef} style={{ paddingBottom: "24px" }}>
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0, duration: 0.7, ease: EASE }}
            style={{
              color: "#7dc47f",
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              marginBottom: "16px",
              fontWeight: 300,
            }}
          >
            // המורשת שלנו
          </motion.div>

          <motion.h2
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
            className="font-display font-black"
            style={{
              fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
              color: "#0d1f0e",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "1.5rem",
              paddingBottom: "0.2em",
            }}
          >
            מושרשים במסורת.
            <br />
            צומחים לעתיד.
          </motion.h2>

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            style={{
              color: "#5a6b5c",
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              lineHeight: 1.8,
              maxWidth: "48ch",
              marginBottom: "2.25rem",
            }}
          >
            כל גינה שאני יוצר היא דיאלוג בין האדמה הירושלמית למשפחה שגרה בה.
            אני משלב עיצוב מודרני עם ידע עתיק על צמחים, אקלים ומים, כדי ליצור
            גינות שחיות, נושמות ומתפתחות איתכם.
          </motion.p>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
          >
            <motion.a
              href="#services"
              style={{
                display: "inline-block",
                background: "#0d1f0e",
                color: "#f5f0e8",
                borderRadius: "8px",
                padding: "12px 28px",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              הסיפור שלנו ←
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
