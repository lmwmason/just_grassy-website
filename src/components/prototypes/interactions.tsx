"use client";
import Link from "next/link";
import { useRef, useState } from "react";
export function PMenu({ inPage = false }: { inPage?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function close() {
    dialog.current?.close();
    setOpen(false);
  }
  return (
    <>
      <button
        className="p-menu-trigger"
        aria-expanded={open}
        aria-controls="prototype-menu"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        Explore <span aria-hidden="true">＋</span>
      </button>
      <dialog
        className="p-menu"
        id="prototype-menu"
        aria-label="Portfolio navigation"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="p-menu-heading">
          <span className="p-mono">THE PRACTICE OF JUST_GRASSY</span>
          <button onClick={close} aria-label="Close navigation">
            Close ×
          </button>
        </div>
        <nav>
          {(inPage
            ? [
                ["#portfolio", "Projects"],
                ["#toolbox", "Toolbox"],
                ["#profile", "About"],
                ["#contact", "Contact"],
              ]
            : [
                ["/research", "Research"],
                ["/engineering", "Engineering"],
                ["/writing", "Writing"],
                ["/about", "About"],
              ]
          ).map(([href, title], i) => (
            <Link href={href} key={href} onClick={close}>
              <span className="p-mono">0{i + 1}</span>
              {title}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <a href="mailto:contact@just-grassy.com">contact@just-grassy.com ↗</a>
        <p>
          Independent researcher.
          <br />
          Embedded systems engineer.
          <br />A practice built on curiosity.
        </p>
      </dialog>
    </>
  );
}
function ground(x: number) {
  return (
    369 +
    27 * Math.sin(x * 0.012) +
    25 * Math.cos(x * 0.004) +
    18 * Math.sin(x * 0.025)
  );
}
export function ClearanceLandscape() {
  const [height, setHeight] = useState(50);
  const x = 797;
  const localGround = ground(x);
  const rotorY = localGround - 65 - height * 1.25;
  const outline = Array.from(
    { length: 121 },
    (_, i) => `${i * 12},${ground(i * 12).toFixed(2)}`,
  ).join(" ");
  return (
    <div className="p-landscape">
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        role="img"
        aria-label="Illustrative section of uneven terrain. Adjust the control to change the rotor’s height above local ground."
      >
        <path d={`M0 600 L${outline} L1440 600 Z`} fill="#6d7b61" />
        {Array.from({ length: 15 }, (_, i) => (
          <polyline
            key={i}
            points={Array.from(
              { length: 121 },
              (_, j) => `${j * 12},${(ground(j * 12) + i * 15).toFixed(2)}`,
            ).join(" ")}
            fill="none"
            stroke="#d5d8bf"
            strokeWidth=".7"
            opacity={0.5 - i * 0.02}
          />
        ))}
        <path
          d={`M0 ${rotorY + 2} H1440`}
          stroke="#627657"
          strokeWidth=".7"
          strokeDasharray="3 10"
          opacity=".5"
        />
        <g className="p-rotor" style={{ transform: `translateY(${rotorY}px)` }}>
          <ellipse
            cx={x}
            cy="0"
            rx="110"
            ry="15"
            fill="#f0eee4"
            stroke="#243b2c"
            strokeWidth="1.3"
          />
          <path d={`M${x - 125} 0h250m-125-12v24`} stroke="#243b2c" />
          <circle cx={x} cy="0" r="4" fill="#243b2c" />
        </g>
        <path
          d={`M${x} ${rotorY + 22} V${localGround - 12}`}
          stroke="#243b2c"
          strokeWidth="1"
        />
        <path
          d={`m${x - 5} ${localGround - 20} 5 8 5-8`}
          fill="none"
          stroke="#243b2c"
        />
        <text
          x={x + 18}
          y={(rotorY + localGround) / 2}
          fill="#243b2c"
          fontFamily="monospace"
          fontSize="12"
        >
          local clearance
        </text>
      </svg>
      <div className="p-landscape-foot">
        <p>
          One rotor. Uneven ground.
          <br />A different question at every height.
        </p>
        <label className="p-clearance-label">
          EXPLORE THE CLEARANCE
          <input
            type="range"
            min="0"
            max="100"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            aria-label="Illustrative rotor clearance"
          />
          <span>
            LOW <span>HIGH</span>
          </span>
        </label>
      </div>
      <span className="p-landscape-disclosure">
        ILLUSTRATIVE CROSS-SECTION · NOT EXPERIMENTAL DATA
      </span>
    </div>
  );
}
export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText("contact@just-grassy.com");
      setCopied(true);
    } catch {
      setCopied(false);
      location.href = "mailto:contact@just-grassy.com";
    }
  }
  return (
    <button className="p-copy-email" onClick={copy} aria-live="polite">
      {copied ? "Email copied ✓" : "Copy email ↗"}
    </button>
  );
}
