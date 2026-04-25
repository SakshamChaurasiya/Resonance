/**
 * GSAP ScrollTrigger - Animation Helpers
 *
 * Utility functions for setting up GSAP scroll-driven animations.
 * Must be called inside useEffect/useLayoutEffect with proper cleanup.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Parallax effect on scroll
 * @param {string|Element} element - Target element
 * @param {number} speed - Parallax speed multiplier (negative = opposite direction)
 * @param {object} triggerOptions - Optional ScrollTrigger overrides
 */
export const createParallax = (element, speed = -50, triggerOptions = {}) => {
  return gsap.to(element, {
    y: speed,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      ...triggerOptions,
    },
  });
};

/**
 * Fade + slide in on scroll
 * @param {string|Element} element - Target element
 * @param {object} options - Animation options
 */
export const createScrollReveal = (element, options = {}) => {
  const {
    y = 60,
    x = 0,
    duration = 1,
    delay = 0,
    opacity = 0,
    scale = 1,
    start = "top 85%",
    end = "bottom 20%",
  } = options;

  gsap.set(element, { opacity, y, x, scale });

  return gsap.to(element, {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    duration,
    delay,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start,
      end,
      toggleActions: "play none none reverse",
    },
  });
};

/**
 * Create a pinned timeline animation
 * @param {string|Element} trigger - The section to pin
 * @param {function} timelineBuilder - Function that receives a gsap.timeline and adds animations
 * @param {object} options - ScrollTrigger options
 */
export const createPinnedTimeline = (trigger, timelineBuilder, options = {}) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "+=150%",
      pin: true,
      scrub: 1,
      ...options,
    },
  });

  timelineBuilder(tl);
  return tl;
};

/**
 * Refresh ScrollTrigger instances - call after dynamic content loads
 */
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};
