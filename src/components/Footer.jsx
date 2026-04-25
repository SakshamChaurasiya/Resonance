"use client";

import { motion } from "framer-motion";
import { Globe, Send, PlayCircle, Music2, ArrowUpRight } from "lucide-react";

/**
 * Footer — Kurate-inspired minimal
 * 
 * - Large brand name with clip reveal
 * - Minimal link rows
 * - Social icons in a row
 * - Clean separator lines
 */

const socialLinks = [
  { icon: Globe, label: "Website", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
  { icon: PlayCircle, label: "YouTube", href: "#" },
  { icon: Music2, label: "Spotify", href: "#" },
];

const footerLinks = [
  { label: "Artists", href: "#artists" },
  { label: "Releases", href: "#featured" },
  { label: "About", href: "#about" },
  { label: "Careers", href: "#" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
];

export default function Footer() {
  return (
    <footer id="contact" style={{ position: "relative", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Big Brand Text */}
      <div className="section-container" style={{ paddingTop: "6rem", paddingBottom: "3rem" }}>
        <div style={{ overflow: "hidden" }}>
          <motion.div
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 12vw, 10rem)",
              fontWeight: 800,
              letterSpacing: "-0.06em",
              textTransform: "uppercase",
              lineHeight: 0.9,
              color: "rgba(255,255,255,0.04)",
              textAlign: "center",
              userSelect: "none",
            }}
          >
            RESONANCE
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="section-container" style={{ paddingBottom: "4rem" }}>
        {/* Top row: info + newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "3rem",
            marginBottom: "3rem",
            paddingBottom: "3rem",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ maxWidth: "340px" }}>
            <h3 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.1rem",
              fontWeight: 600,
              marginBottom: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
            }}>
              RESONANCE<span style={{ color: "var(--color-accent)" }}>.</span>
            </h3>
            <p style={{
              color: "var(--color-text-secondary)",
              fontSize: "0.85rem",
              lineHeight: 1.7,
              fontFamily: "var(--font-body)",
            }}>
              An independent music label championing bold, genre-defying artists who shape the future of sound.
            </p>
          </div>

          {/* Newsletter */}
          <div style={{ maxWidth: "360px", width: "100%" }}>
            <h4 style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 500,
              marginBottom: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "var(--color-text-secondary)",
            }}>
              Stay in the loop
            </h4>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                  color: "var(--color-text)",
                  fontSize: "0.85rem",
                  fontFamily: "var(--font-body)",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(0,240,255,0.3)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,240,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.75rem 1rem",
                  background: "var(--color-accent)",
                  border: "none",
                  borderRadius: "var(--radius-full)",
                  color: "#000",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom row: links + socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
          {/* Links */}
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {footerLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ color: "var(--color-accent)", y: -1 }}
                style={{
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  transition: "color 0.3s ease",
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Socials */}
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.1, borderColor: "rgba(0,240,255,0.3)", color: "var(--color-accent)" }}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: "36px", height: "36px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-muted)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
              >
                <social.icon size={14} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Copyright */}
        <div style={{
          textAlign: "center",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}>
          <p style={{
            fontSize: "0.65rem",
            color: "var(--color-text-muted)",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            © {new Date().getFullYear()} Resonance Music Label. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
