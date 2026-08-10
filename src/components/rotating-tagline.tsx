"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const lines = [
  "embedded systems & flight tech",
  "Chungbuk Science High School",
  "building reliable hardware from the ground up",
];

export function RotatingTagline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % lines.length), 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-8 sm:h-10 md:h-11 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="absolute inset-0 flex items-center justify-center text-primary font-semibold text-lg sm:text-2xl md:text-3xl tracking-tight"
        >
          {lines[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
