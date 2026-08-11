"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#ventures", label: "Ventures" },
  { href: "#writing", label: "Writing" },
  { href: "#team", label: "Team" },
  { href: "#stack", label: "Stack" },
  { href: "#certificates", label: "Certs" },
  { href: "#connect", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      animate={{
        boxShadow: scrolled ? "0 1px 2px rgba(15,17,21,0.04), 0 8px 24px -8px rgba(15,17,21,0.12)" : "none",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3.5 backdrop-blur-md border-b transition-colors duration-300 ${
        scrolled ? "bg-background/85 border-border" : "bg-background/40 border-transparent"
      }`}
    >
      <a href="#" className="text-lg font-bold tracking-tight">
        just_<span className="text-primary">grassy</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground-muted hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
}
