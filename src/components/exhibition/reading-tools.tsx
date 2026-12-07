"use client";
import { useTranslation } from "@/components/language";
import { useEffect, useRef, useState } from "react";
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (ref.current)
        ref.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="reading-progress" ref={ref} aria-hidden="true" />;
}
export function CopyCode({ code, label = "C / ILLUSTRATIVE PSEUDOCODE" }: { code: string; label?: string }) {
  const t = useTranslation();
  const [message, setMessage] = useState("Copy code");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Copied");
      timer.current = setTimeout(() => setMessage("Copy code"), 2000);
    } catch {
      setMessage("Select code to copy");
    }
  }
  return (
    <div className="code-block">
      <div>
        <span className="mono">{t(label)}</span>
        <button onClick={copy}>{t(message)}</button>
      </div>
      <pre>
        <code>
          {code.split("\n").map((line, i) => (
            <span className="code-line" key={i}>
              <span className="code-number" aria-hidden="true">
                {i + 1}
              </span>
              <span
                className={
                  line.trim().startsWith("//") ? "code-comment" : "code-source"
                }
              >
                {line}
                {"\n"}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
export function ExpandFigure({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  const t = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <figure className="expandable-figure">
        {children}
        <button className="figure-expand-button" aria-label={`${t("Expand")}: ${t(label)}`} onClick={() => ref.current?.showModal()}>↗</button>
      </figure>
      <dialog
        aria-label={label}
        className="figure-dialog"
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <button className="dialog-close" onClick={() => ref.current?.close()}>
          {t("Close")} ×
        </button>
        {children}

      </dialog>
    </>
  );
}

export function SectionToc({
  sections,
}: {
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-8% 0px -65% 0px", threshold: 0 },
    );
    for (const section of sections) {
      const target = document.getElementById(section.id);
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, [sections]);
  return (
    <nav aria-label="Table of contents">
      {sections.map((section, i) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={active === section.id ? "location" : undefined}
        >
          <span>{String(i + 1).padStart(2, "0")}</span>
          {section.title}
        </a>
      ))}
    </nav>
  );
}
