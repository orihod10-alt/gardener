"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

function InstagramIcon({
  size = 15,
  strokeWidth = 1.75,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth={0} />
    </svg>
  );
}

const WHATSAPP_URL =
  "https://wa.me/972501234567?text=%D7%94%D7%99%D7%99%21+%D7%A8%D7%90%D7%99%D7%AA%D7%99+%D7%90%D7%AA+%D7%94%D7%90%D7%AA%D7%A8+%D7%95%D7%90%D7%A0%D7%99+%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F+%D7%9C%D7%AA%D7%90%D7%9D+%D7%99%D7%99%D7%A2%D7%95%D7%A5+%D7%92%D7%99%D7%A0%D7%94%2E";

const companyLinks = [
  { label: "אודות", href: "#about" },
  { label: "שירותים", href: "#services" },
  { label: "גלריה", href: "#portfolio" },
  { label: "קריירה", href: "#careers" },
];

const resourceLinks = [
  { label: "בלוג", href: "#blog" },
  { label: "אירועים", href: "#events" },
  { label: "פרויקטים", href: "#portfolio" },
  { label: "שאלות נפוצות", href: "#faq" },
];

const socials = [
  { Icon: MessageCircle, href: WHATSAPP_URL, label: "וואטסאפ" },
  { Icon: InstagramIcon, href: "https://instagram.com", label: "אינסטגרם" },
  { Icon: Phone, href: "tel:0501234567", label: "טלפון" },
];

export function Footer() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.footer
      initial={prefersReduced ? false : { y: "4%", opacity: 0 }}
      whileInView={{ y: "0%", opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: EASE }}
      style={{
        background: "#0d1f0e",
        borderTop: "1px solid rgba(125,196,127,0.35)",
        padding: "72px 24px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* 4-column grid: brand (2x) + links + links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-16">
          {/* Col 1 right in RTL — spans 2 cols on desktop */}
          <div className="md:col-span-2">
            <div
              className="font-display"
              style={{
                fontSize: "2.2rem",
                color: "#f5f0e8",
                letterSpacing: "-0.02em",
                marginBottom: "10px",
                fontWeight: 400,
              }}
            >
              גנן
            </div>
            <div
              style={{
                color: "rgba(245,240,232,0.4)",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 300,
                marginBottom: "28px",
                lineHeight: 1.65,
              }}
            >
              גינון מקצועי. עיצוב אישי. ירושלים.
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-11 h-11"
                  style={{
                    background: "rgba(245,240,232,0.06)",
                    color: "rgba(245,240,232,0.4)",
                    borderRadius: "6px",
                    border: "1px solid rgba(245,240,232,0.08)",
                  }}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(125,196,127,0.15)";
                    el.style.color = "#7dc47f";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(245,240,232,0.06)";
                    el.style.color = "rgba(245,240,232,0.4)";
                  }}
                >
                  <Icon size={15} strokeWidth={1.75} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Col 2: חברה */}
          <div>
            <div
              style={{
                color: "#7dc47f",
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "18px",
                fontWeight: 400,
              }}
            >
              חברה
            </div>
            <nav className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    color: "rgba(245,240,232,0.42)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: 300,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#f5f0e8";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(245,240,232,0.42)";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3: משאבים */}
          <div>
            <div
              style={{
                color: "#7dc47f",
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "18px",
                fontWeight: 400,
              }}
            >
              משאבים
            </div>
            <nav className="flex flex-col gap-3">
              {resourceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    color: "rgba(245,240,232,0.42)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: 300,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#f5f0e8";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(245,240,232,0.42)";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "rgba(125,196,127,0.1)",
          }}
        />

        {/* Bottom row: copyright */}
        <div
          style={{ position: "relative", padding: "28px 0", textAlign: "center" }}
        >
          <div
            style={{
              position: "relative",
              zIndex: 1,
              color: "rgba(245,240,232,0.2)",
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              fontWeight: 300,
            }}
          >
            © 2026 גנן. כל הזכויות שמורות.
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
