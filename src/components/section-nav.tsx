"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "ventures", label: "Ventures" },
  { id: "writing", label: "Writing" },
  { id: "platform", label: "Platform" },
  { id: "journey", label: "Journey" },
  { id: "stack", label: "Stack" },
  { id: "certificates", label: "Certificates" },
  { id: "connect", label: "Contact" },
];

export function SectionNav() {
  const [active, setActive] = useState(sections[0].id);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-y-0 right-6 z-40 hidden xl:flex items-center" aria-hidden={false}>
      <div className="pointer-events-auto relative flex flex-col items-center gap-5 py-4">
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-border" aria-hidden />
        <motion.div
          className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-primary origin-top"
          style={{ scaleY: scrollYProgress, height: "100%" }}
          aria-hidden
        />
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group relative flex items-center justify-center w-4 h-4"
            aria-label={`Jump to ${s.label}`}
          >
            <motion.span
              animate={{
                scale: active === s.id ? 1 : 0.55,
                backgroundColor: active === s.id ? "var(--primary)" : "var(--border)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="w-2 h-2 rounded-full"
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-lg bg-card border border-border px-2.5 py-1 text-xs font-semibold text-foreground opacity-0 shadow-elevate transition-opacity duration-200 group-hover:opacity-100">
              {s.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
