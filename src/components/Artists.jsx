"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Artists — Deck-to-Grid Scroll Reveal
 *
 * Cards start stacked as an overlapping deck in the center.
 * As the user scrolls, each card peels off and flies to its
 * grid position with rotation and scale animations.
 */

const artists = [
  { name: "Kael Drift", genre: "Electronic", image: "/images/artist-1.png" },
  { name: "Luna Vex", genre: "Alt R&B", image: "/images/artist-2.png" },
  { name: "Nyx Audio", genre: "Techno", image: "/images/artist-3.png" },
  { name: "Zara Flux", genre: "Hip-Hop", image: "/images/artist-4.png" },
  { name: "Orion Blaze", genre: "Indie", image: "/images/artist-5.png" },
  { name: "Echo Prism", genre: "Synthwave", image: "/images/artist-6.png" },
];

export default function Artists() {
  const sectionRef = useRef(null);
  const deckRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || cards.length === 0) return;

    // Wait a frame for layout
    const raf = requestAnimationFrame(() => {
      const ctx = gsap.context(() => {
        // Get the deck container center
        const deck = deckRef.current;
        if (!deck) return;
        const deckRect = deck.getBoundingClientRect();
        const deckCenterX = deckRect.width / 2;
        const deckCenterY = deckRect.height / 2;

        // Calculate grid positions (3 cols)
        const cols = window.innerWidth > 1024 ? 3 : window.innerWidth > 640 ? 2 : 1;
        const gap = 24;
        const cardWidth = (deckRect.width - gap * (cols - 1)) / cols;

        // Set initial stacked state — ALL HIDDEN until pin
        cards.forEach((card, i) => {
          const rotation = (i - cards.length / 2) * 4;
          const offsetY = i * -3;
          const offsetX = (i - cards.length / 2) * 6;

          gsap.set(card, {
            position: "absolute",
            width: cardWidth,
            left: deckCenterX - cardWidth / 2 + offsetX,
            top: 120 + offsetY,
            rotation: rotation,
            scale: 1 - i * 0.02,
            zIndex: cards.length - i,
            opacity: 0,
          });
        });

        // Compute final grid positions
        const finalPositions = cards.map((_, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const cardH = cardWidth * 1.5;
          return {
            x: col * (cardWidth + gap),
            y: row * (cardH + gap),
          };
        });

        // Header fade in — before pin
        gsap.fromTo(headerRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Main timeline — pins when section fully in view
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        // Step 1: Fade in the stacked deck
        tl.to(cards, {
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
        });

        // Step 2: Brief hold — show the deck
        tl.to({}, { duration: 0.4 });

        // Step 3: Fan out cards one by one to grid
        cards.forEach((card, i) => {
          const pos = finalPositions[i];
          tl.to(card, {
            left: pos.x,
            top: pos.y,
            rotation: 0,
            scale: 1,
            zIndex: 1,
            duration: 1.2,
            ease: "power3.inOut",
          }, `fan+=${i * 0.15}`);
        });

        // Step 4: Hold final grid before unpinning
        tl.to({}, { duration: 0.6 });

      }, section);

      return () => ctx.revert();
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="artists"
      ref={sectionRef}
      style={{
        position: "relative",
        overflow: "visible",
        paddingTop: "clamp(6rem, 12vw, 10rem)",
        paddingBottom: "clamp(6rem, 12vw, 10rem)",
        marginTop: "4rem",
        marginBottom: "4rem",
        minHeight: "100vh",
      }}
    >
      {/* Ambient glow */}
      <div className="gradient-orb gradient-orb-cyan" style={{ width: "400px", height: "400px", top: "20%", right: "-10%", opacity: 0.1 }} />

      <div className="section-container">
        {/* Header */}
        <div ref={headerRef} style={{ marginBottom: "3rem", opacity: 0 }}>
          <div className="section-label">Our Roster</div>
          <h2 className="section-heading">
            Featured <span className="text-accent">Artists</span>
          </h2>
          <p style={{
            fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            maxWidth: "500px",
            marginTop: "1rem",
            fontFamily: "var(--font-body)",
          }}>
            A curated collective of visionary musicians pushing the boundaries of genre and sound.
          </p>
        </div>

        {/* Deck Container */}
        <div
          ref={deckRef}
          style={{
            position: "relative",
            width: "100%",
            height: "900px",
          }}
        >
          {artists.map((artist, i) => (
            <div
              key={artist.name}
              ref={(el) => (cardsRef.current[i] = el)}
              className="artist-card gradient-border"
              style={{
                background: "var(--color-bg-card)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", overflow: "hidden" }}>
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{
                    objectFit: "cover",
                    filter: "brightness(0.8) saturate(0.9)",
                    transition: "filter 0.5s ease, transform 0.6s ease",
                  }}
                  className="artist-img"
                />
                {/* Bottom gradient */}
                <div style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0,
                  height: "50%",
                  background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
                  pointerEvents: "none",
                  zIndex: 2,
                }} />
                {/* Hover overlay */}
                <div className="artist-overlay" style={{
                  position: "absolute", inset: 0,
                  background: "rgba(0,0,0,0.3)",
                  opacity: 0, transition: "opacity 0.5s ease",
                  zIndex: 3, display: "flex",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{
                    padding: "0.5rem 1.25rem",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    fontSize: "0.7rem",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "white",
                    backdropFilter: "blur(10px)",
                  }}>
                    View Profile
                  </span>
                </div>
              </div>

              {/* Info */}
              <div style={{
                padding: "1rem 1.25rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <h3 className="artist-name" style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1rem",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  transition: "color 0.3s ease",
                }}>
                  {artist.name}
                </h3>
                <span style={{
                  fontSize: "0.6rem",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}>
                  {artist.genre}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
