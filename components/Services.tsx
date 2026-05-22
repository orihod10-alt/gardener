"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const services = [
  {
    title: "עיצוב גינות",
    tag: "// עיצוב",
    desc: "תכנון מלא מאפס, עם ליווי אישי לאורך כל הדרך",
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80",
    alt: "עיצוב גינות",
  },
  {
    title: "תחזוקה שוטפת",
    tag: "// תחזוקה",
    desc: "שמירה על הגינה שלך במיטבה לאורך כל עונות השנה",
    src: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=600&q=80",
    alt: "תחזוקה שוטפת",
  },
  {
    title: "השקיה וניתוח קרקע",
    tag: "// מים",
    desc: "מערכות השקיה חכמות המותאמות לסוג הקרקע שלך",
    src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=600&q=80",
    alt: "השקיה וניתוח קרקע",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.12, duration: 0.85, ease: EASE }}
      className="relative overflow-hidden"
      style={{ aspectRatio: "3/4", cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.src}
        alt={service.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(13,31,14,0.88) 0%, rgba(13,31,14,0.22) 55%, transparent 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "28px 24px",
        }}
      >
        <div
          style={{
            color: "#7dc47f",
            fontSize: "10px",
            letterSpacing: "0.12em",
            marginBottom: "8px",
            fontFamily: "var(--font-body)",
            fontWeight: 300,
          }}
        >
          {service.tag}
        </div>
        <h3
          className="font-display font-black"
          style={{
            color: "#f5f0e8",
            fontSize: "1.75rem",
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
          }}
        >
          {service.title}
        </h3>
        <div
          style={{
            color: "rgba(255,255,255,0.72)",
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            lineHeight: 1.6,
            marginTop: "12px",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {service.desc}
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="services"
      style={{
        background: "#f5f0e8",
        padding: "128px 24px",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: EASE }}
              style={{
                color: "#7dc47f",
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                letterSpacing: "0.14em",
                marginBottom: "12px",
                fontWeight: 300,
              }}
            >
              // מה שאנחנו עושים
            </motion.div>

            {/* Clip-path reveal from bottom */}
            <motion.h2
              initial={
                prefersReduced
                  ? undefined
                  : { clipPath: "inset(0 0 100% 0)" }
              }
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="font-display font-black"
              style={{
                fontSize: "clamp(3rem, 7vw, 6rem)",
                color: "#0d1f0e",
                letterSpacing: "-0.025em",
                lineHeight: 0.95,
                paddingBottom: "0.2em",
              }}
            >
              שירותים
            </motion.h2>
          </div>

          <motion.a
            href="#contact"
            initial={prefersReduced ? undefined : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              color: "#5a6b5c",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 300,
              transition: "color 0.2s ease",
              whiteSpace: "nowrap",
              marginBottom: "8px",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#0d1f0e";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#5a6b5c";
            }}
          >
            כל השירותים ←
          </motion.a>
        </div>

        {/* 3-column image card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
