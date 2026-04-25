/**
 * useScrollAnimation Hook
 *
 * A reusable hook for element-level GSAP scroll animations.
 * Returns a ref to attach to the animated element.
 *
 * Usage:
 *   const ref = useScrollAnimation({ y: 80, duration: 1 });
 *   return <div ref={ref}>Animated content</div>
 */

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function useScrollAnimation(options = {}) {
  const elementRef = useRef(null);

  const {
    y = 60,
    x = 0,
    opacity = 0,
    scale = 1,
    rotation = 0,
    duration = 0.8,
    delay = 0,
    start = "top 85%",
    end = "bottom 20%",
    scrub = false,
    markers = false,
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.set(element, { opacity, y, x, scale, rotation });

      gsap.to(element, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotation: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start,
          end,
          scrub,
          markers,
          toggleActions: scrub ? undefined : "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [y, x, opacity, scale, rotation, duration, delay, start, end, scrub, markers]);

  return elementRef;
}
