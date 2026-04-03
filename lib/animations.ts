// ─── FRAMER MOTION VARIANTS ──────────────────────────────────────────────────

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.7, delay },
  }),
};

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.34, 1.56, 0.64, 1],
    },
  }),
};

export const slideRightVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export const slideLeftVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const cardHoverVariants = {
  rest: { y: 0, boxShadow: '0 8px 32px rgba(31, 18, 11, 0.15)' },
  hover: {
    y: -8,
    boxShadow: '0 20px 60px rgba(31, 18, 11, 0.35)',
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── GSAP TIMELINE CONFIGS ───────────────────────────────────────────────────

export const GSAP_EASE_LUXURY = 'power2.inOut';
export const GSAP_EASE_SPRING = 'elastic.out(1, 0.6)';
export const GSAP_EASE_CINEMA = 'power4.inOut';
export const GSAP_EASE_EMERGE = 'power3.out';

// Intro timeline durations (seconds)
export const INTRO_TIMING = {
  BIRYANI_APPEAR: 0.5,
  RICE_SETTLE: 1.5,
  CAMERA_MOVE: 1.2,
  COFFEE_POUR: 2.0,
  LOGO_RISE: 1.5,
  HYPHEN_HOLD: 0.4,
  HYPHEN_SPLIT: 0.8,
  LOGO_SETTLE: 0.5,
  TRANSITION_OUT: 1.2,
};

// ─── SCROLL ANIMATION HELPERS ────────────────────────────────────────────────

export const getScrollRevealProps = (
  delay = 0,
  direction: 'up' | 'down' | 'left' | 'right' = 'up'
) => {
  const dirMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: -50 },
    right: { y: 0, x: 50 },
  };

  return {
    initial: { opacity: 0, ...dirMap[direction] },
    whileInView: { opacity: 1, y: 0, x: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: {
      duration: 0.85,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  };
};

// ─── CARD 3D TILT HELPER ─────────────────────────────────────────────────────

export function calculateTilt(
  e: React.MouseEvent<HTMLElement>,
  element: HTMLElement,
  maxDegrees = 10
) {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -maxDegrees;
  const rotateY = ((x - centerX) / centerX) * maxDegrees;
  return { rotateX, rotateY };
}
