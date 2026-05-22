"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const WHATSAPP_URL =
  "https://wa.me/972501234567?text=%D7%94%D7%99%D7%99%21+%D7%A8%D7%90%D7%99%D7%AA%D7%99+%D7%90%D7%AA+%D7%94%D7%90%D7%AA%D7%A8+%D7%95%D7%90%D7%A0%D7%99+%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F+%D7%9C%D7%AA%D7%90%D7%9D+%D7%99%D7%99%D7%A2%D7%95%D7%A5+%D7%92%D7%99%D7%A0%D7%94%2E";

const LEAF_POSITIONS: React.CSSProperties[] = [
  { top: "18%", left: "7%", animationDelay: "0s", animationDuration: "8s" },
  { top: "68%", left: "90%", animationDelay: "2.5s", animationDuration: "11s" },
  { top: "38%", left: "18%", animationDelay: "4.2s", animationDuration: "9.5s" },
  { top: "78%", left: "74%", animationDelay: "1s", animationDuration: "10s" },
  { top: "10%", left: "80%", animationDelay: "3s", animationDuration: "12s" },
];


export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={ref}
      id="contact"
      style={{
        position: "relative",
        background: "#0d1f0e",
        padding: "128px 24px",
        overflow: "hidden",
      }}
    >
      {/* Background image — fades in on enter */}
      <motion.img
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
        alt=""
        aria-hidden
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 0.18 } : {}}
        transition={{ delay: 0.8, duration: 1.2, ease: EASE }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
        }}
      />

      {/* Leaf particles */}
      {LEAF_POSITIONS.map((pos, i) => (
        <div
          key={i}
          aria-hidden
          style={{
            position: "absolute",
            width: "10px",
            height: "16px",
            background: "#7dc47f",
            borderRadius: "50% 0 50% 0",
            opacity: 0.22,
            animation: "float-leaf ease-in-out infinite",
            pointerEvents: "none",
            ...pos,
          }}
        />
      ))}

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: "680px",
          margin: "0 auto",
        }}
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          style={{
            color: "#7dc47f",
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.14em",
            marginBottom: "20px",
            fontWeight: 300,
          }}
        >
          // נשמח לשמוע מכם
        </motion.div>

        <motion.h2
          className="font-display font-black"
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 1, ease: EASE }}
          style={{
            fontSize: "clamp(3.5rem, 8vw, 8rem)",
            color: "#f5f0e8",
            letterSpacing: "-0.03em",
            lineHeight: 1.0,
            marginBottom: "24px",
            paddingInline: "4px",
            paddingBottom: "0.15em",
          }}
        >
          <span style={{ display: "block" }}>
            בואו{" "}
            <em style={{ color: "#7dc47f", fontStyle: "italic" }}>נצמח</em>
          </span>
          <span style={{ display: "block" }}>יחד.</span>
        </motion.h2>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.46, duration: 0.8, ease: EASE }}
          style={{
            color: "rgba(245,240,232,0.6)",
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            lineHeight: 1.8,
            marginBottom: "48px",
            maxWidth: "42ch",
            marginInline: "auto",
          }}
        >
          שיחה קצרה ב-WhatsApp ומתחילים לתכנן את הגינה שלכם.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.58, duration: 0.8, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#7dc47f",
              color: "#0d1f0e",
              borderRadius: "8px",
              padding: "15px 36px",
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              fontWeight: 500,
              display: "inline-block",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            דברו איתנו בוואטסאפ
          </motion.a>

          <a
            href="tel:0501234567"
            className="inline-flex items-center gap-2"
            style={{
              color: "rgba(245,240,232,0.5)",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 300,
              border: "1px solid rgba(245,240,232,0.2)",
              borderRadius: "8px",
              padding: "15px 28px",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "#f5f0e8";
              el.style.borderColor = "rgba(245,240,232,0.5)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "rgba(245,240,232,0.5)";
              el.style.borderColor = "rgba(245,240,232,0.2)";
            }}
          >
            <Phone size={14} strokeWidth={1.5} />
            <span>050-1234567</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
