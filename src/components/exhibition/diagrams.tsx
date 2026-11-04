export function ControllerDiagram() {
  return (
    <svg
      viewBox="0 0 760 460"
      role="img"
      aria-label="Conceptual flight controller architecture, not a PCB layout"
      className="controller-diagram"
    >
      <defs>
        <pattern id="pads" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2" fill="#65715c" />
        </pattern>
      </defs>
      <g transform="translate(130 46) rotate(-8 240 170)">
        <rect
          x="30"
          y="25"
          width="460"
          height="320"
          rx="8"
          fill="#252e25"
          stroke="#728265"
        />
        <rect
          x="46"
          y="41"
          width="428"
          height="288"
          fill="url(#pads)"
          opacity=".5"
        />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle
              cx={i % 2 ? 470 : 50}
              cy={i < 2 ? 45 : 325}
              r="9"
              fill="#0b0d10"
              stroke="#78846c"
            />
          </g>
        ))}
        <path
          d="M70 200h90v-70h60m100 50h90v-70h50M320 220h50v70h70M270 100V65H130v40M220 240v60h-90"
          stroke="#82906c"
          strokeWidth="2"
          fill="none"
        />
        <rect
          x="205"
          y="105"
          width="115"
          height="135"
          fill="#101510"
          stroke="#8b9680"
        />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} stroke="#a7aa95" strokeWidth="4">
            <path d={`M195 ${115 + i * 12}h10m115 0h10`} />
            <path d={`M${215 + i * 10} 95v10m0 135v10`} />
          </g>
        ))}
        <text
          x="263"
          y="165"
          textAnchor="middle"
          fill="#d7dbc9"
          fontSize="16"
          fontFamily="monospace"
        >
          STM32
        </text>
        <text
          x="263"
          y="185"
          textAnchor="middle"
          fill="#9ba68f"
          fontSize="9"
          fontFamily="monospace"
        >
          CONTROL CORE
        </text>
        <rect
          x="90"
          y="105"
          width="60"
          height="45"
          fill="#121711"
          stroke="#738568"
        />
        <text
          x="120"
          y="132"
          textAnchor="middle"
          fill="#b6c0aa"
          fontSize="10"
          fontFamily="monospace"
        >
          SENSE
        </text>
        <rect
          x="370"
          y="185"
          width="65"
          height="45"
          fill="#121711"
          stroke="#738568"
        />
        <text
          x="402"
          y="212"
          textAnchor="middle"
          fill="#b6c0aa"
          fontSize="10"
          fontFamily="monospace"
        >
          I/O
        </text>
        <text
          x="72"
          y="277"
          fill="#c2f078"
          fontSize="15"
          fontFamily="monospace"
        >
          EXTREME ENVIRONMENT
        </text>
        <text x="72" y="295" fill="#a0a8b3" fontSize="9" fontFamily="monospace">
          CONCEPTUAL SYSTEM STUDY
        </text>
      </g>
    </svg>
  );
}
export function PlatformDiagram() {
  return (
    <div className="platform-diagram">
      <span className="mono">SHARED INFRASTRUCTURE</span>
      <div className="platform-word">
        cbgpu<span>↗</span>
      </div>
      <div className="platform-branches">
        <span>GPU COMPUTE</span>
        <span>DEPLOYMENT</span>
        <span>SCHOOL LIFE</span>
      </div>
      <p className="mono">ONE PLATFORM. CONNECTED EVERYDAY SYSTEMS.</p>
    </div>
  );
}
