"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
const items = [
  ["/about", "ABOUT"],
  ["/myworks", "WORK"],
  ["/#contact", "CONTACT"],
];
export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    setOpen(false);
    dialog.current?.close();
  }, [path]);
  useEffect(() => {
    const previous = document.body.style.overflow;
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  function toggle() {
    if (open) {
      dialog.current?.close();
      setOpen(false);
    } else {
      dialog.current?.showModal();
      setOpen(true);
    }
  }
  return (
    <>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="just grassy — Index">
          <img src="/identity/github-profile.png" width="30" height="30" alt="" />
          <span className="brand-handle">just_grassy<span>.</span></span>
        </Link>
        <a className="inner-nav-email" href="mailto:contact@just-grassy.com">contact@just-grassy.com</a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                (href === "/" ? path === "/" : path.startsWith(href))
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="menu-toggle"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          Menu <span aria-hidden="true">＋</span>
        </button>
      </header>
      <dialog
        aria-label="Site navigation"
        id="mobile-menu"
        ref={dialog}
        className="mobile-menu"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) {
            dialog.current.close();
            setOpen(false);
          }
        }}
      >
        <div className="mobile-menu-head">
          <span className="mono">EXPLORE THE INDEX</span>
          <button onClick={toggle} aria-label="Close navigation">
            Close ×
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {items.map(([href, label], i) => (
            <Link
              href={href}
              key={href}
              onClick={() => {
                dialog.current?.close();
                setOpen(false);
              }}
              aria-current={path === href ? "page" : undefined}
            >
              <span className="mono">0{i + 1}</span>
              {label}
              <span>↗</span>
            </Link>
          ))}
        </nav>
        <a className="text-link" href="mailto:contact@just-grassy.com">
          contact@just-grassy.com ↗
        </a>
      </dialog>
    </>
  );
}
