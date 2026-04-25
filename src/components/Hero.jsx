"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, ArrowDownRight } from "lucide-react";
import { useRef, useCallback, useState } from "react";

/**
 * Hero — Kurate-inspired
 * 
 * - Massive full-width uppercase text
 * - Each line clips in from bottom
 * - Rotating "Scroll to Explore" circle indicator
 * - Wavy letter hover effect on heading
 * - Mouse-follow parallax on content
 * - Clean, cinematic composition
 */

// Each line of the heading
const headingLines = [
  { text: "Where Sound", hasAccent: false },
  { text: "Meets Vision", hasAccent: true },
];

function WavyLine({ text, hasAccent, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          justifyContent: "center",
          cursor: "default",
          gap: "0.02em",
          flexWrap: "wrap",
        }}
      >
        {text.split("").map((char, i) => (
          <span
            key={i}
            className={hasAccent && char !== " " ? "text-accent" : ""}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              transformOrigin: "center bottom",
              animation: hovered
                ? `waterWave 1.2s ease-in-out ${i * 0.05}s infinite`
                : "none",
              transition: "transform 0.4s ease",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </motion.div>

      {/* Water wave keyframes */}
      <style jsx>{`
        @keyframes waterWave {
          0%   { transform: translateY(0px) scaleY(1) rotate(0deg); }
          20%  { transform: translateY(-16px) scaleY(1.08) rotate(-2deg); }
          40%  { transform: translateY(0px) scaleY(0.95) rotate(0deg); }
          60%  { transform: translateY(8px) scaleY(1.03) rotate(1deg); }
          80%  { transform: translateY(-4px) scaleY(0.98) rotate(-0.5deg); }
          100% { transform: translateY(0px) scaleY(1) rotate(0deg); }
        }
      `}</style>
    </div>
  );
}

// Rotating scroll indicator
function ScrollIndicator() {
  const text = "SCROLL TO EXPLORE • SCROLL TO EXPLORE • ";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "absolute",
        bottom: "2.5rem",
        right: "3rem",
        width: "90px",
        height: "90px",
        zIndex: 2,
      }}
    >
      {/* Rotating text ring */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        viewBox="0 0 100 100"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <path
            id="circlePath"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text
          fontSize="9.5"
          fill="rgba(255,255,255,0.4)"
          fontFamily="var(--font-body)"
          letterSpacing="2"
        >
          <textPath xlinkHref="#circlePath">{text}</textPath>
        </text>
      </motion.svg>
      {/* Center arrow */}
      <motion.div
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "var(--color-accent)",
        }}
      >
        <ArrowDownRight size={18} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  const bgX = useTransform(springX, [-500, 500], [15, -15]);
  const bgY = useTransform(springY, [-500, 500], [15, -15]);

  const handleMouseMove = useCallback((e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Animated gradient orbs — follow mouse slightly */}
      <motion.div
        className="gradient-orb gradient-orb-cyan"
        style={{
          width: "500px", height: "500px",
          top: "15%", right: "-5%",
          x: bgX, y: bgY,
          animation: "pulse-glow 4s ease-in-out infinite",
        }}
      />
      <motion.div
        className="gradient-orb gradient-orb-blue"
        style={{
          width: "400px", height: "400px",
          bottom: "10%", left: "5%",
          x: useTransform(springX, [-500, 500], [-10, 10]),
          y: useTransform(springY, [-500, 500], [-10, 10]),
          animation: "pulse-glow 5s ease-in-out infinite 1s",
        }}
      />

      {/* Hero content */}
      <div style={{
        position: "relative",
        zIndex: 2,
        textAlign: "center",
        width: "100%",
        padding: "0 clamp(1rem, 3vw, 2rem)",
      }}>
        {/* Overline */}
        <div style={{ overflow: "hidden", marginBottom: "2rem" }}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="section-label"
            style={{ justifyContent: "center" }}
          >
            Independent Music Label — Est. 2024
          </motion.div>
        </div>

        {/* Massive Heading — Line by line clip reveal */}
        <h1 style={{
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(2.8rem, 11vw, 9rem)",
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: "-0.05em",
          textTransform: "uppercase",
          marginBottom: "2.5rem",
        }}>
          {headingLines.map((line, i) => (
            <WavyLine key={i} text={line.text} hasAccent={line.hasAccent} delay={0.6 + i * 0.15} />
          ))}
        </h1>

        {/* Subtitle — clip reveal */}
        <div style={{ overflow: "hidden", marginBottom: "3rem" }}>
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)",
              color: "var(--color-text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
              fontFamily: "var(--font-body)",
            }}
          >
            We discover and amplify the next generation of
            boundary-pushing artists redefining modern sound.
          </motion.p>
        </div>

        {/* CTAs — clip reveal */}
        <div style={{ overflow: "hidden" }}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={16} fill="black" /> Explore Artists
            </motion.button>
            <motion.a href="#featured" className="btn-outline" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Latest Release
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Rotating Scroll Indicator */}
      <ScrollIndicator />

      {/* Corner lines — Kurate style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "3rem",
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body)", writingMode: "vertical-rl" }}>
          ©2024
        </div>
      </motion.div>
    </section>
  );
}
