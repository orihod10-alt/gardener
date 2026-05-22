"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Leaf, RefreshCcw, Users } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const features = [
  {
    Icon: Leaf,
    title: "התמחות מקומית",
    desc: "אקלים ירושלמי, צמחיה מקומית, ידע של שנים. אני מכיר כל שכונה, כל קרקע, כל עונה.",
  },
  {
    Icon: RefreshCcw,
    title: "קיימות תחילה",
    desc: "חיסכון במים, צמחים אנדמיים, גינון אורגני. טבע שמתחדש בעצמו, שנה אחרי שנה.",
  },
  {
    Icon: Users,
    title: "ליווי אישי",
    desc: "קשר ישיר איתי, לא דרך נציגים. מהפגישה הראשונה עד הגינה המוגמרת, אני כאן.",
  },
];

export function WhyUs() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      initial={prefersReduced ? false : { y: 80, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
      style={{
        background: "#0d1f0e",
        padding: "128px 24px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center mb-16"
        >
          <div
            style={{
              color: "#7dc47f",
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              marginBottom: "14px",
              fontWeight: 300,
            }}
          >
            // למה אנחנו
          </div>
          <h2
            className="font-display font-black"
            style={{
              fontSize: "clamp(3rem, 7vw, 6rem)",
              color: "#f5f0e8",
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              paddingBottom: "0.2em",
            }}
          >
            למה לבחור בגנן?
          </h2>
        </motion.div>

        {/* Cards with 3D rotateX tilt entrance */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ perspective: "800px" }}
        >
          {features.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={
                prefersReduced ? false : { opacity: 0, y: 40, rotateX: 8 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: i * 0.15,
                duration: 0.85,
                ease: EASE,
              }}
              whileHover={{ y: -6 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(125,196,127,0.18)",
                borderRadius: "12px",
                padding: "40px 32px",
                cursor: "default",
                transition: "border-color 0.3s ease",
                transformStyle: "preserve-3d",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(125,196,127,0.45)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(125,196,127,0.18)";
              }}
            >
              <Icon
                size={26}
                strokeWidth={1.5}
                style={{ color: "#7dc47f", marginBottom: "1.25rem" }}
              />
              <h3
                className="font-display font-black"
                style={{
                  fontSize: "1.4rem",
                  color: "#f5f0e8",
                  letterSpacing: "-0.01em",
                  marginBottom: "12px",
                  lineHeight: 1.2,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  color: "rgba(245,240,232,0.55)",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
