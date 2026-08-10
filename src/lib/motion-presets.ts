/** Snappy, physical spring presets — Toss-style micro-interactions. */
export const springSnappy = { type: "spring", stiffness: 420, damping: 32, mass: 0.6 } as const;
export const springSoft = { type: "spring", stiffness: 120, damping: 20, mass: 0.8 } as const;
export const springReveal = { type: "spring", stiffness: 90, damping: 18, mass: 1 } as const;

export const revealUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: springReveal,
} as const;

export const tapPress = {
  whileHover: { scale: 1.02, y: -2 },
  whileTap: { scale: 0.97 },
  transition: springSnappy,
} as const;

export const cardHover = {
  whileHover: { y: -6 },
  transition: springSoft,
} as const;
