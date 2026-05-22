"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollRevealText } from "./ScrollRevealText";

const EASE = [0.16, 1, 0.3, 1] as const;
const APPLE_EASE = [0.4, 0, 0.2, 1] as const;

const REVEAL_TEXT =
  "כל לקוח הוא סיפור. כל גינה היא יצירה. כל פרויקט הוא הזדמנות לבנות משהו שיישאר לשנים.";

const INTERVAL_MS = 3000;

const testimonials = [
  {
    quote:
      "הגינה שלנו הפכה ממגרש עזוב לגן עדן. כל השכנים שואלים מי עשה את זה.",
    name: "דנה כהן",
    location: "רחביה",
    caption: "רחביה, ירושלים",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    number: "01",
  },
  {
    quote: "מקצועי, אמין, ועם עין לפרטים. הגינה נראית מדהים כל עונה.",
    name: "יוסי מזרחי",
    location: "בית הכרם",
    caption: "בית הכרם, ירושלים",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    number: "02",
  },
  {
    quote: "התקנו השקיה אוטומטית וזה שינה את החיים. חוסכים מים ואין דאגות.",
    name: "מיכל אבני",
    location: "טלביה",
    caption: "טלביה, ירושלים",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80",
    number: "03",
  },
  {
    quote: "הייתי צריכה גינת גג קטנה ויצאתי עם מרפסת חלומות. ממליצה בחום!",
    name: "שירה לוי",
    location: "קטמון",
    caption: "קטמון, ירושלים",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    number: "04",
  },
  {
    quote: "ייעוץ של שעה חסך לי אלפי שקלים בטעויות. שווה כל שקל.",
    name: "רונית דהן",
    location: "מושבה גרמנית",
    caption: "מושבה גרמנית, ירושלים",
    image:
      "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=800&q=80",
    number: "05",
  },
  {
    quote: "עבדנו יחד על עיצוב הגינה הקדמית. התוצאה, יצירת אמנות.",
    name: "עמית שמש",
    location: "נחלאות",
    caption: "נחלאות, ירושלים",
    image:
      "https://images.unsplash.com/photo-1599598425947-5202edd56bdb?w=800&q=80",
    number: "06",
  },
];

const TOTAL = testimonials.length;
const TOTAL_LABEL = String(TOTAL).padStart(2, "0");

// All variants defined at module level — no recreation on render
const wrapVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.7, ease: APPLE_EASE },
  },
  exit: { opacity: 0, transition: { duration: 0.4, ease: APPLE_EASE } },
};

const imgVariants = {
  initial: { opacity: 0, scale: 1.04 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: APPLE_EASE },
  },
};

const numVariants = {
  initial: { opacity: 0, x: -8 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: 0.1, ease: APPLE_EASE },
  },
};

const quoteVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15, ease: APPLE_EASE },
  },
};

const attrVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.3, ease: APPLE_EASE },
  },
};

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TOTAL);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[index];

  return (
    <>
      {/* ─── PART 1 — Scroll-revealed quote ────────────────────────── */}
      <section
        id="testimonials"
        style={{
          minHeight: "100vh",
          background: "#f5f0e8",
          padding: "200px 0",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%", maxWidth: "1200px", padding: "0 48px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{
              color: "#7dc47f",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "60px",
              textAlign: "right",
              fontWeight: 300,
            }}
          >
            // המלצות
          </motion.div>

          <ScrollRevealText text={REVEAL_TEXT} />

          <motion.p
            className="font-display"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.3, duration: 1, ease: EASE }}
            style={{
              fontStyle: "italic",
              fontSize: "18px",
              color: "#5a6b5c",
              textAlign: "right",
              marginTop: "80px",
              fontWeight: 300,
              paddingBottom: "0.2em",
            }}
          >
            — מתוך מאות ביקורות מלקוחותינו
          </motion.p>
        </div>
      </section>

      {/* ─── PART 2 — Magazine spread showcase ─────────────────────── */}
      <section
        style={{
          background: "linear-gradient(180deg, #f5f0e8 0%, #ede5d5 100%)",
          padding: "120px 0 160px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Section header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "640px",
            margin: "0 auto",
            padding: "0 32px 100px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{
              color: "#7dc47f",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "20px",
              fontWeight: 300,
            }}
          >
            // המלצות מלקוחות
          </motion.div>

          <motion.h2
            className="font-display"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.1, duration: 0.9, ease: EASE }}
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 400,
              color: "#0d1f0e",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              marginBottom: "20px",
              paddingBottom: "0.2em",
            }}
          >
            סיפורים אמיתיים
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              color: "#5a6b5c",
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            מאות גינות. מאות סיפורים. הנה כמה מהאהובים עלינו.
          </motion.p>
        </div>

        {/* Card */}
        <div className="max-w-7xl mx-auto" style={{ padding: "0 32px" }}>
          <div
            style={{
              borderRadius: "24px",
              boxShadow: "0 24px 64px rgba(13, 31, 14, 0.1)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/*
             * ONE AnimatePresence wraps both columns.
             * mode="popLayout": exiting element is positioned absolute
             * so it doesn't push layout — entering element defines height.
             * Both fade simultaneously for a true crossfade.
             */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={index}
                variants={wrapVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* IMAGE column — DOM first → TOP on mobile, LEFT on desktop */}
                  <div
                    className="order-first lg:order-last lg:col-span-5"
                    style={{ position: "relative", minHeight: "360px", backgroundColor: "#2d5a30" }}
                  >
                    {/* Image with Ken Burns scale */}
                    <motion.div
                      variants={imgVariants}
                      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
                    >
                      <img
                        src={testimonials[index].image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div
                        aria-hidden
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(13,31,14,0.55) 0%, transparent 55%)",
                        }}
                      />

                      {/* Caption rides inside the image fade */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: "32px",
                          left: "32px",
                          right: "32px",
                          zIndex: 2,
                          pointerEvents: "none",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "12px",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "rgba(245,240,232,0.65)",
                            marginBottom: "6px",
                            fontWeight: 300,
                          }}
                        >
                          // פרויקט #{current.number}
                        </div>
                        <div
                          className="font-display"
                          style={{
                            fontSize: "18px",
                            color: "#f5f0e8",
                            fontWeight: 400,
                            paddingBottom: "0.1em",
                          }}
                        >
                          {current.caption}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* CONTENT column — DOM second → BOTTOM on mobile, RIGHT on desktop */}
                  <div
                    className="order-last lg:order-first lg:col-span-7"
                    style={{
                      background: "#ffffff",
                      padding: "clamp(48px, 6vw, 80px) clamp(32px, 5vw, 60px)",
                      position: "relative",
                    }}
                  >
                    {/* Counter — slides in from x: -8 */}
                    <motion.div
                      variants={numVariants}
                      style={{
                        position: "absolute",
                        top: "40px",
                        right: "60px",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: "rgba(13,31,14,0.3)",
                        letterSpacing: "0.2em",
                        fontWeight: 300,
                        userSelect: "none",
                      }}
                    >
                      {current.number} / {TOTAL_LABEL}
                    </motion.div>

                    {/* Quote block — rises from y: 16 */}
                    <motion.div variants={quoteVariants}>
                      <div
                        className="font-display"
                        aria-hidden
                        style={{
                          color: "#7dc47f",
                          fontSize: "100px",
                          lineHeight: 0.5,
                          marginBottom: "-20px",
                          userSelect: "none",
                        }}
                      >
                        ״
                      </div>

                      <p
                        className="font-display"
                        style={{
                          fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                          color: "#0d1f0e",
                          lineHeight: 1.55,
                          fontWeight: 400,
                          fontStyle: "normal",
                          paddingBottom: "0.2em",
                          marginBottom: "60px",
                        }}
                      >
                        {current.quote}
                      </p>

                      <div
                        style={{
                          width: "40px",
                          height: "2px",
                          background: "#7dc47f",
                          marginBottom: "24px",
                          marginInlineStart: "auto",
                        }}
                      />
                    </motion.div>

                    {/* Attribution — rises from y: 12 */}
                    <motion.div
                      variants={attrVariants}
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "16px",
                        justifyContent: "flex-end",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px",
                          textAlign: "right",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "17px",
                            fontWeight: 500,
                            color: "#0d1f0e",
                          }}
                        >
                          {current.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "14px",
                            color: "#5a6b5c",
                            fontWeight: 300,
                          }}
                        >
                          {current.location}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "12px",
                            color: "rgba(13,31,14,0.35)",
                            fontWeight: 300,
                            marginTop: "3px",
                          }}
                        >
                          לקוח/ה מאז 2024
                        </span>
                      </div>

                      <div
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "50%",
                          background: "linear-gradient(135deg, #7dc47f, #2d5a30)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          className="font-display"
                          style={{
                            color: "#ffffff",
                            fontSize: "22px",
                            fontWeight: 500,
                          }}
                        >
                          {current.name.charAt(0)}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress indicators */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginTop: "80px",
            }}
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`עדות ${i + 1}`}
                style={{
                  width: "50px",
                  height: "2px",
                  background:
                    i === index ? "transparent" : "rgba(13,31,14,0.15)",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0,
                  transition: "transform 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "scaleY(2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "scaleY(1)";
                }}
              >
                {i === index && (
                  <>
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(13,31,14,0.15)",
                      }}
                    />
                    <motion.span
                      key={`fill-${index}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration: INTERVAL_MS / 1000,
                        ease: "linear",
                      }}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        background: "linear-gradient(to left, #2d5a30, #7dc47f)",
                      }}
                    />
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
