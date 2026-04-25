"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Disc3, TrendingUp, Users, Headphones } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { icon: Disc3, value: "200", suffix: "+", label: "Releases" },
  { icon: TrendingUp, value: "50", suffix: "M+", label: "Streams" },
  { icon: Users, value: "1.2", suffix: "M", label: "Listeners" },
  { icon: Headphones, value: "45", suffix: "", label: "Artists" },
];

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = parseFloat(value);

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          el.textContent = (target >= 10 ? Math.round(obj.val) : obj.val.toFixed(1)) + suffix;
        },
      });
    });
    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={ref}>0</span>;
}

export default function Featured() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const lineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power3.inOut" }
      );
      tl.fromTo(imageRef.current,
        { clipPath: "inset(100% 0 0 0)", opacity: 0 },
        { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.8"
      );
      tl.fromTo(contentRef.current?.children || [],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out" },
        "-=0.6"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="featured" ref={sectionRef} className="section-spacing" style={{ position: "relative", overflow: "hidden" }}>
      <div className="gradient-orb gradient-orb-blue" style={{ width: "500px", height: "500px", bottom: "-10%", left: "-8%", opacity: 0.1 }} />

      <div className="section-container">
        {/* Header — clip reveal */}
        <div style={{ marginBottom: "3rem" }}>
          <div style={{ overflow: "hidden" }}>
            <motion.div
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="section-label"
            >
              Now Playing
            </motion.div>
          </div>
          <div style={{ overflow: "hidden" }}>
            <motion.h2
              className="section-heading"
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Latest <span className="text-accent">Release</span>
            </motion.h2>
          </div>
        </div>

        {/* Accent line */}
        <div ref={lineRef} style={{
          width: "100%", height: "1px",
          background: "linear-gradient(90deg, var(--color-accent), transparent)",
          marginBottom: "3rem", transformOrigin: "left", transform: "scaleX(0)",
        }} />

        {/* Content Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="featured-grid">
          {/* Album Art — clip reveal + parallax */}
          <div ref={imageRef} style={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}>
            <motion.div
              style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", aspectRatio: "1", position: "relative", y: imageY }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src="/images/featured.png" alt="Echoes of Tomorrow" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              {/* Rotating vinyl lines */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute", inset: "15%",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.04)",
                  background: "radial-gradient(circle, transparent 45%, rgba(255,255,255,0.02) 46%, transparent 47%, transparent 64%, rgba(255,255,255,0.02) 65%, transparent 66%)",
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          </div>

          {/* Text Content */}
          <div ref={contentRef}>
            <div className="glass" style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              padding: "0.4rem 1rem", borderRadius: "var(--radius-full)",
              marginBottom: "1.5rem", fontSize: "0.7rem",
              color: "var(--color-accent)", letterSpacing: "0.15em",
              textTransform: "uppercase", fontFamily: "var(--font-body)"
            }}>
              <Disc3 size={12} style={{ animation: "spin-slow 4s linear infinite" }} />
              Album of the Month
            </div>

            <h3 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700, lineHeight: 1.05,
              letterSpacing: "-0.04em", marginBottom: "1rem",
              textTransform: "uppercase",
            }}>
              Echoes of <span className="text-accent">Tomorrow</span>
            </h3>

            <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "0.5rem", fontFamily: "var(--font-body)" }}>
              by <strong style={{ color: "var(--color-text)" }}>Luna Vex</strong>
            </p>

            <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2.5rem", fontFamily: "var(--font-body)", maxWidth: "420px" }}>
              A transcendent journey through ambient textures and soulful vocals, blending electronic production with raw emotion across 12 meticulously crafted tracks.
            </p>

            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,240,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Headphones size={16} /> Listen Now
            </motion.button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", marginTop: "5rem", background: "rgba(255,255,255,0.06)", borderRadius: "var(--radius-lg)", overflow: "hidden" }} className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.04)" }}
              style={{
                padding: "2rem 1.5rem",
                textAlign: "center",
                background: "var(--color-bg-elevated)",
                cursor: "default",
                transition: "background 0.3s ease",
              }}
            >
              <stat.icon size={18} color="var(--color-accent)" style={{ margin: "0 auto 0.75rem", opacity: 0.7 }} />
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "0.25rem" }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--color-text-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .featured-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
