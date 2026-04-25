/**
 * Framer Motion - Stagger Variants
 *
 * Container + child pattern for sequential animations.
 * Usage:
 *   <motion.div variants={staggerContainer()} initial="hidden" whileInView="visible">
 *     <motion.div variants={staggerChild}>Item</motion.div>
 *   </motion.div>
 */

/**
 * Stagger container - orchestrates child animations
 * @param {number} staggerDelay - Delay between each child (default: 0.1s)
 * @param {number} delayChildren - Initial delay before first child (default: 0.2s)
 */
export const staggerContainer = (staggerDelay = 0.1, delayChildren = 0.2) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: delayChildren,
    },
  },
});

/**
 * Stagger child - fade up animation
 */
export const staggerChild = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Stagger child - scale + fade animation
 */
export const staggerChildScale = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Letter stagger for text reveals
 */
export const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
    },
  },
};

export const letterChild = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
