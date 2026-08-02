import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#ventures", label: "Ventures" },
  { href: "#writing", label: "Writing" },
  { href: "#stack", label: "Stack" },
  { href: "#connect", label: "Contact" },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-zinc-200 dark:border-zinc-800">
      <a href="#" className="text-lg font-bold tracking-tight">
        just_<span className="text-primary">grassy</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
