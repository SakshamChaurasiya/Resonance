"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * CustomCursor — Morphing cursor with unique style per section
 * 
 * Hero:     Dot inside thin ring
 * Artists:  Crosshair with dot
 * Featured: Rotating dashed ring with center dot
 * Footer:   Diamond shape
 * 
 * All interactive elements expand to a labeled circle
 */

const SECTIONS = {
  hero: "ring",
  artists: "crosshair",
  featured: "dashed",
  contact: "diamond",
  default: "ring",
};

export default function CustomCursor() {
  const [section, setSection] = useState("default");
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const spring = { damping: 22, stiffness: 280, mass: 0.4 };
  const cx = useSpring(mouseX, spring);
  const cy = useSpring(mouseY, spring);

  // Detect touch device on mount
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
    }
  }, []);

  const onMove = useCallback((e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
    if (!visible) setVisible(true);

    // Detect section
    const els = document.querySelectorAll("section[id]");
    let found = false;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (e.clientY >= r.top && e.clientY <= r.bottom) {
        setSection(el.id);
        found = true;
        break;
      }
    }
    if (!found) setSection("default");
  }, [mouseX, mouseY, visible]);

  useEffect(() => {
    if (isTouchDevice) return;

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onOver = (e) => {
      const t = e.target.closest("a, button, .artist-card, .btn-primary, .btn-outline, input");
      if (t) {
        setHovering(true);
        if (t.classList.contains("artist-card")) setHoverLabel("View");
        else if (t.tagName === "BUTTON" || t.classList.contains("btn-primary")) setHoverLabel("Click");
        else if (t.tagName === "A") setHoverLabel("Go");
        else if (t.tagName === "INPUT") setHoverLabel("Type");
        else setHoverLabel("");
      } else {
        setHovering(false);
        setHoverLabel("");
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseover", onOver);

    // Hide native cursor
    const style = document.createElement("style");
    style.id = "cursor-hide";
    style.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(style);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onOver);
      document.getElementById("cursor-hide")?.remove();
    };
  }, [isTouchDevice, onMove]);

  if (isTouchDevice) return null;

  const mode = SECTIONS[section] || "ring";
  const accentColor =
    section === "hero" ? "0, 240, 255" :
    section === "artists" ? "168, 85, 247" :
    section === "featured" ? "236, 72, 153" :
    section === "contact" ? "0, 240, 255" :
    "255, 255, 255";

  // Common size calculations
  const baseSize = clicking ? 24 : 40;
  const hoverSize = 80;
  const size = hovering ? hoverSize : baseSize;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      pointerEvents: "none",
      opacity: visible ? 1 : 0,
      transition: "opacity 0.2s ease",
    }}>
      {/* Main cursor container — everything moves together */}
      <motion.div
        style={{
          x: cx, y: cy,
          position: "absolute",
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* === HOVER STATE: Expanded labeled circle === */}
        {hovering && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              width: hoverSize,
              height: hoverSize,
              borderRadius: "50%",
              border: `1px solid rgba(${accentColor}, 0.5)`,
              background: `rgba(${accentColor}, 0.06)`,
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "translate(-50%, -50%)",
              position: "absolute",
              transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {hoverLabel && (
              <span style={{
                fontSize: "0.5rem",
                fontFamily: "var(--font-body)",
                color: `rgba(${accentColor}, 0.9)`,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}>
                {hoverLabel}
              </span>
            )}
          </motion.div>
        )}

        {/* === RING MODE (Hero / Default) === */}
        {!hovering && mode === "ring" && (
          <div
            style={{
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1.5px solid rgba(${accentColor}, 0.5)`,
              position: "absolute",
              transform: "translate(-50%, -50%)",
              transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Inner dot */}
            <div style={{
              width: clicking ? 3 : 6,
              height: clicking ? 3 : 6,
              borderRadius: "50%",
              background: `rgba(${accentColor}, 0.8)`,
              transition: "all 0.2s ease",
            }} />
          </div>
        )}

        {/* === CROSSHAIR MODE (Artists) === */}
        {!hovering && mode === "crosshair" && (
          <div
            style={{
              width: size,
              height: size,
              position: "absolute",
              transform: "translate(-50%, -50%)",
              transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Horizontal line */}
            <div style={{
              position: "absolute",
              width: size,
              height: "1px",
              background: `rgba(${accentColor}, 0.4)`,
              transition: "all 0.35s ease",
            }} />
            {/* Vertical line */}
            <div style={{
              position: "absolute",
              width: "1px",
              height: size,
              background: `rgba(${accentColor}, 0.4)`,
              transition: "all 0.35s ease",
            }} />
            {/* Center dot */}
            <div style={{
              width: clicking ? 4 : 7,
              height: clicking ? 4 : 7,
              borderRadius: "50%",
              background: `rgba(${accentColor}, 0.8)`,
              position: "relative",
              zIndex: 2,
              transition: "all 0.2s ease",
            }} />
            {/* Corner marks */}
            {[0, 90, 180, 270].map((deg) => (
              <div key={deg} style={{
                position: "absolute",
                width: "8px",
                height: "1px",
                background: `rgba(${accentColor}, 0.6)`,
                transform: `rotate(${deg}deg) translateX(${size / 2 - 4}px)`,
                transformOrigin: "center",
                transition: "all 0.35s ease",
              }} />
            ))}
          </div>
        )}

        {/* === DASHED MODE (Featured) === */}
        {!hovering && mode === "dashed" && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1.5px dashed rgba(${accentColor}, 0.45)`,
              position: "absolute",
              transform: "translate(-50%, -50%)",
              transition: "width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Inner dot */}
            <div style={{
              width: clicking ? 3 : 5,
              height: clicking ? 3 : 5,
              borderRadius: "50%",
              background: `rgba(${accentColor}, 0.8)`,
              transition: "all 0.2s ease",
            }} />
          </motion.div>
        )}

        {/* === DIAMOND MODE (Footer) === */}
        {!hovering && mode === "diamond" && (
          <div
            style={{
              width: clicking ? 16 : 22,
              height: clicking ? 16 : 22,
              border: `1.5px solid rgba(${accentColor}, 0.5)`,
              position: "absolute",
              transform: "translate(-50%, -50%) rotate(45deg)",
              transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Inner dot */}
            <div style={{
              width: clicking ? 2 : 4,
              height: clicking ? 2 : 4,
              borderRadius: "50%",
              background: `rgba(${accentColor}, 0.8)`,
              transform: "rotate(-45deg)",
              transition: "all 0.2s ease",
            }} />
          </div>
        )}
      </motion.div>
    </div>
  );
}
