"use client";

import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";

function DroneIcon({ className }: { className?: string }) {
  const arms: [number, number][] = [
    [10, 10],
    [38, 10],
    [10, 38],
    [38, 38],
  ];
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {arms.map(([x, y]) => (
        <line key={`${x}-${y}`} x1="24" y1="24" x2={x} y2={y} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="18.5" y="18.5" width="11" height="11" rx="3.5" fill="currentColor" />
      {arms.map(([cx, cy]) => (
        <g key={`prop-${cx}-${cy}`} style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-[spin_0.5s_linear_infinite]">
          <circle cx={cx} cy={cy} r="6.5" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
          <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="currentColor" strokeWidth="1.5" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

export function ScrollDrone() {
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["8%", "94%"]);
  const velocity = useVelocity(scrollYProgress);
  const rawTilt = useTransform(velocity, [-3, 0, 3], [-20, 0, 20], { clamp: true });
  const tilt = useSpring(rawTilt, { stiffness: 180, damping: 18, mass: 0.5 });

  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block z-0" aria-hidden>
      <div className="absolute top-[6%] bottom-[6%] right-8 xl:right-14 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <motion.div className="absolute right-8 xl:right-14 -translate-y-1/2" style={{ top }}>
        <motion.div
          style={{ rotate: tilt }}
          animate={{ y: [0, -6, 0] }}
          transition={{ y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" } }}
          className="text-primary/60"
        >
          <DroneIcon className="w-9 h-9 xl:w-11 xl:h-11 drop-shadow-[0_6px_16px_var(--primary-glow)]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
