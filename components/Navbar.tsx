"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "אודות", href: "#about" },
  { label: "שירותים", href: "#services" },
  { label: "אירועים", href: "#events" },
  { label: "בלוג", href: "#blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50"
      style={{
        background: scrolled ? "rgba(13,31,14,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(125,196,127,0.12)" : "none",
        transition:
          "background 0.5s ease, border-color 0.5s ease, padding 0.4s ease",
        paddingTop: scrolled ? "10px" : "24px",
        paddingBottom: scrolled ? "10px" : "24px",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo — rightmost in RTL */}
        <a
          href="#"
          className="font-display"
          style={{ color: "#f5f0e8", fontSize: "1.65rem", letterSpacing: "-0.02em", fontWeight: 400 }}
        >
          גנן
        </a>

        {/* Desktop nav — center */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: "rgba(245,240,232,0.68)",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 300,
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#7dc47f";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(245,240,232,0.68)";
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + hamburger — leftmost in RTL */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            className="hidden md:inline-block"
            style={{
              background: "#0d1f0e",
              color: "#f5f0e8",
              borderRadius: "6px",
              padding: "9px 22px",
              border: "1px solid rgba(125,196,127,0.35)",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 500,
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
          >
            צור קשר
          </motion.a>

          <button
            className="md:hidden p-2"
            style={{ color: "#f5f0e8" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "סגור תפריט" : "פתח תפריט"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(13,31,14,0.98)",
              borderTop: "1px solid rgba(125,196,127,0.12)",
            }}
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-3 block"
                  style={{
                    color: "rgba(245,240,232,0.8)",
                    fontFamily: "var(--font-body)",
                    fontSize: "16px",
                    fontWeight: 300,
                    borderBottom: "1px solid rgba(125,196,127,0.1)",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-4 py-3 text-center text-sm font-medium block"
                style={{
                  background: "#7dc47f",
                  color: "#0d1f0e",
                  borderRadius: "6px",
                  fontFamily: "var(--font-body)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                צור קשר
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
