"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * Loader — Kurate-inspired cinematic intro
 * 
 * - Counter counts from 0 to 100
 * - Brand name reveals with mask wipe
 * - Dual curtain split exit (top/bottom slide away)
 */

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 2800;
    const interval = 20;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsComplete(true), 500);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isComplete && (
        <motion.div className="loader-overlay" style={{ perspective: "1000px" }}>
          {/* Top curtain */}
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: "50%",
              background: "#000",
              zIndex: 102,
            }}
          />
          {/* Bottom curtain */}
          <motion.div
            exit={{ y: "100%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0,
              height: "50%",
              background: "#000",
              zIndex: 102,
            }}
          />

          {/* Center content */}
          <div style={{
            position: "relative",
            zIndex: 103,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2rem",
          }}>
            {/* Brand Name — clip reveal */}
            <div style={{ overflow: "hidden" }}>
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(3rem, 8vw, 6rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.05em",
                  textTransform: "uppercase",
                  lineHeight: 1,
                }}
              >
                <span className="text-gradient">RESONANCE</span>
              </motion.h1>
            </div>

            {/* Tagline — clip reveal */}
            <div style={{ overflow: "hidden" }}>
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  color: "var(--color-text-secondary)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.4em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-body)",
                }}
              >
                Music Label
              </motion.p>
            </div>

            {/* Progress line */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: "200px",
                height: "1px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "1px",
                overflow: "hidden",
                transformOrigin: "left",
                marginTop: "0.5rem",
              }}
            >
              <div style={{
                height: "100%",
                width: `${progress}%`,
                background: "var(--color-accent)",
                borderRadius: "1px",
                transition: "width 0.06s linear",
                boxShadow: "0 0 10px rgba(0,240,255,0.5)",
              }} />
            </motion.div>

            {/* Counter */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                color: "var(--color-text-muted)",
                letterSpacing: "0.2em",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {Math.round(progress).toString().padStart(3, "0")}
            </motion.span>
          </div>

          {/* Corner decoration — top left */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            style={{
              position: "absolute",
              top: "2rem", left: "2rem",
              width: "30px", height: "30px",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              borderLeft: "1px solid rgba(255,255,255,0.15)",
              zIndex: 103,
            }}
          />
          {/* Corner decoration — bottom right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            style={{
              position: "absolute",
              bottom: "2rem", right: "2rem",
              width: "30px", height: "30px",
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              borderRight: "1px solid rgba(255,255,255,0.15)",
              zIndex: 103,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
