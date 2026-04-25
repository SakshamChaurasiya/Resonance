"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

/**
 * Navbar — Kurate-inspired
 * - Fixed bottom-center floating pill on desktop
 * - Brand top-left, always visible
 * - Glassmorphic capsule with links
 */

const navLinks = [
  { label: "Artists", href: "#artists" },
  { label: "Featured", href: "#featured" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Bar — Logo + CTA */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          padding: "1.25rem clamp(1.5rem, 4vw, 3rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.4s ease",
          background: scrolled ? "rgba(0,0,0,0.6)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        }}
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.2rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            textDecoration: "none",
            color: "var(--color-text)",
            textTransform: "uppercase",
          }}
        >
          RESONANCE<span style={{ color: "var(--color-accent)" }}>.</span>
        </motion.a>

        {/* Mobile toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="nav-mobile-toggle"
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--color-text)",
            cursor: "pointer",
            padding: "0.5rem",
            zIndex: 60,
          }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </motion.div>

      {/* Bottom Floating Nav Pill — Desktop */}
      <motion.nav
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="nav-desktop-pill glass-strong"
        style={{
          position: "fixed",
          bottom: "1.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: "0.25rem",
          padding: "0.5rem",
          borderRadius: "var(--radius-full)",
        }}
      >
        {navLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            style={{
              textDecoration: "none",
              color: "var(--color-text-secondary)",
              fontSize: "0.78rem",
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              padding: "0.6rem 1.25rem",
              borderRadius: "var(--radius-full)",
              transition: "color 0.3s ease, background 0.3s ease",
            }}
          >
            {link.label}
          </motion.a>
        ))}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,240,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "0.6rem 1.5rem",
            background: "var(--color-accent)",
            borderRadius: "var(--radius-full)",
            color: "#000",
            textDecoration: "none",
            fontSize: "0.78rem",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          Contact
        </motion.a>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 55,
              background: "rgba(0, 0, 0, 0.97)",
              backdropFilter: "blur(30px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0",
            }}
          >
            {navLinks.map((link, i) => (
              <div key={link.label} style={{ overflow: "hidden" }}>
                <motion.a
                  href={link.href}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    textDecoration: "none",
                    color: "var(--color-text)",
                    fontSize: "clamp(2rem, 8vw, 4rem)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "-0.03em",
                    display: "block",
                    padding: "0.5rem 0",
                  }}
                >
                  {link.label}
                </motion.a>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (max-width: 768px) {
          .nav-desktop-pill { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
}
