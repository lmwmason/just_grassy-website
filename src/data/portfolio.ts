import {
  FileText,
  Rocket,
  Wind,
  Feather,
  Bot,
  Magnet,
  Satellite,
  Timer,
  CircuitBoard,
  Zap,
  Flame,
  Code2,
  BookOpen,
  Newspaper,
  Server,
  Blocks,
  Building2,
  Gamepad2,
  Cpu,
  Wrench,
  Terminal,
  TerminalSquare,
  Layers,
  Joystick,
  Box,
  Navigation2,
  Compass,
  Activity,
  Fan,
  Radio,
  Antenna,
  BrainCircuit,
  Sigma,
  Factory,
  Plane,
} from "lucide-react";
import {
  SiC,
  SiCplusplus,
  SiRust,
  SiPython,
  SiStmicroelectronics,
  SiEspressif,
  SiArduino,
  SiRaspberrypi,
  SiKicad,
  SiDji,
  SiNvidia,
  SiJupyter,
  SiClaudecode,
  SiGit,
  SiDocker,
  SiClion,
  SiPycharm,
  SiAndroidstudio,
  SiPlatformio,
  SiLatex,
  SiReact,
  SiFlutter,
  SiNotion,
  SiObsidian,
  SiUbuntu,
  SiArchlinux,
  SiFedora,
  SiKalilinux,
} from "react-icons/si";
import { FaSlack } from "react-icons/fa6";
import type {
  Project,
  TimelineEntry,
  TechCategory,
  Certificate,
} from "@/types/content";

/**
 * Core projects, ordered by the priority the author wants surfaced first.
 * `period` and `links` are intentionally left undefined where the exact
 * dates / repo / paper URLs weren't provided — fill in as they're confirmed.
 */
export const coreProjects: Project[] = [
  {
    slug: "drone-ground-effect",
    title:
      "GES: Ground Effect Stabilizer — Onboard-Sensor-Based Feedforward Estimation of Ground Effect on Irregular Terrain via Machine Learning versus Analytical Models",
    summary:
      "Onboard-sensor-based feedforward estimation of ground effect over irregular terrain, comparing machine learning and analytical models for multirotor flight.",
    role: "Individual Research",
    tags: [
      "Ground Effect",
      "Flight Dynamics",
      "Machine Learning",
      "Multirotor",
    ],
    status: "research",
    links: {
      paper: "https://doi.org/10.31224/8263",
      preprint: "https://dx.doi.org/10.21203/rs.3.rs-10822671/v1",
    },
    icon: Wind,
  },
  {
    slug: "drone-crash-monte-carlo",
    image: "/research/ddf-engrxiv-first-page.png",
    title:
      "Rigid-Body Simulation-Based Probabilistic Analysis of Drone Crash Impact Points and Its Embedded System Application",
    summary:
      "Probabilistic drone crash analysis using a C# / .NET rigid-body simulator and a C99 lookup-table library for embedded prediction.",
    role: "Individual Research",
    tags: [
      "C99",
      "C# / .NET",
      "Monte Carlo Simulation",
      "Rigid-Body Dynamics",
      "Embedded Systems",
    ],
    status: "research",
    statusNote: "EngrXiv preprint · 8 November 2026 · DOI 10.31224/8747",
    links: {
      github: "https://github.com/lmwmason/DDF",
      paper: "https://doi.org/10.31224/8747",
      preprint: "https://engrxiv.org/preprint/view/8747",
    },
    icon: FileText,
  },
  {
    slug: "extreme-environment-drone-firmware",
    title: "Extreme Environment Drone Firmware",
    image: "/projects/extreme-fc-flight.jpg",
    summary:
      "STM32-based drone firmware developed for extreme-environment research experiments, including embedded sensing and experiment integration.",
    role: "Individual Project",
    tags: ["Drone Firmware", "STM32", "C", "Embedded Systems"],
    status: "in-progress",
    icon: Rocket,
  },
  {
    slug: "samara-autorotation",
    title: "Samara Autorotation Descent Research",
    summary:
      "Samara-inspired emergency descent with asymmetric blade pitch, cyclic flap guidance, a C/Python simulator, and an STM32 control-circuit design.",
    role: "Individual Research",
    tags: ["Autorotation", "C / Python", "Cyclic Control", "STM32", "SolidWorks"],
    status: "report",
    links: {
      paper: "https://iesbj.vercel.app/papers/cmq0b42mi000004lbe30trqxb",
    },
    icon: Feather,
  },
  {
    slug: "imu-integration",
    title: "IMU Integration & Accumulated Error",
    summary: "C quadrotor simulation comparing Euler, trapezoidal, and Simpson integration under an MPU6050-inspired noise model, with Python Monte Carlo analysis.",
    role: "Individual Research",
    tags: ["C", "Python", "IMU", "Numerical Methods", "Monte Carlo"],
    status: "report",
    image: "/research/imu-first-page.png",
    links: {github: "https://github.com/lmwmason/IMU-Simulator", paper: "https://github.com/lmwmason/IMU-Simulator/blob/8c54c1a09023d8dbb9f37901d77fd3ef3752b393/docs/Report_EN.pdf"},
    icon: Wind,
  },
  {
    slug: "lipo-thermal-guard",
    title: "FPV LiPo Thermal Runaway Guard",
    summary: "Battery-state estimation and adaptive output-limiting research using a 1RC equivalent circuit, five-state EKF, Arrhenius model, NASA discharge data, and an FPV simulator.",
    role: "Individual Research",
    tags: ["C11", "Python", "EKF", "Battery Modeling", "Simulation"],
    status: "report",
    image: "/research/thermal-first-page.png",
    links: {github: "https://github.com/lmwmason/FPV-LiPo-Thermal-Runaway-Guard", paper: "https://github.com/lmwmason/FPV-LiPo-Thermal-Runaway-Guard/blob/7e56aae2a2ebd159286890073b2f1e25665321a5/docs/Report_EN.pdf"},
    icon: Rocket,
  },
  {
    slug: "cansat",
    title: "CanSat — PCB & Firmware",
    image: "/projects/cansat-parent-pcb.png",
    summary:
      "PCB and firmware development for a two-tier CanSat system, including STM32 mother-unit control and ATmega328 child-unit firmware.",
    role: "Team Project — PCB & Firmware",
    tags: ["CanSat", "KiCad", "STM32", "C", "C++", "CRSF"],
    links: { github: "https://github.com/lmwmason/CanSat-childish" },
    status: "in-progress",
    icon: Satellite,
  },
  {
    slug: "cutist",
    title: "Cutist",
    summary:
      "An adaptive Pomodoro-style study assistant that adjusts session timing to focus patterns, presented at the IEEE SSCS Arduino Contest.",
    role: "Individual Project",
    tags: ["Arduino", "IEEE SSCS", "Embedded Systems"],
    status: "completed",
    links: {
      github: "https://github.com/lmwmason/Cutist",
      demo: "https://youtu.be/mxRx_EhtYyg",
    },
    logo: "/logos/cutist-logo.png",
    logoInvertDark: true,
    icon: Timer,
  },
  {
    slug: "custom-bec-pcb",
    title: "Custom BEC PCB",
    summary:
      "A custom battery eliminator circuit (BEC) board designed in KiCad and fabricated through JLCPCB for regulated power delivery in flight systems.",
    role: "Individual Project",
    tags: ["KiCad", "PCB Design", "JLCPCB", "Power Electronics"],
    status: "completed",
    icon: CircuitBoard,
  },
  {
    slug: "y-zipper-wireless-charging",
    title: "Y-Zipper Drone Wireless Charging Alignment",
    summary:
      "A Y-zipper-based mechanical alignment guide for drone wireless charging pads, built for the Nobel 100x100 competition.",
    role: "Individual Project",
    tags: ["Wireless Charging", "Mechanical Design", "Drone Infrastructure"],
    status: "completed",
    icon: Zap,
  },
];

export const ventures: Project[] = [
  {
    slug: "safe-fire",
    title: "Safe Fire",
    summary:
      "An IoT device that automatically removes a fire extinguisher's safety pin in an emergency, cutting critical response time during a fire.",
    role: "Founder",
    tags: ["IoT", "Fire Safety", "Startup"],
    status: "completed",
    statusNote:
      "Originally built with a teammate for a middle school startup competition, where it won the Ministry of SMEs and Startups Minister's Award (grand prize) and a mock funding round reached ₩270M in simulated pledges. Now being developed solo into an actual startup product.",
    links: { press: "https://www.inews365.com/news/article.html?no=789148" },
    icon: Flame,
  },
  {
    slug: "buildit",
    title: "BuildIt",
    summary:
      'An educational platform that fixes the code-review skill gap from AI-assisted ("vibe") coding, teaching top-down from real code to review fundamentals.',
    role: "Founder",
    tags: ["EdTech", "Web Platform", "Code Review"],
    status: "in-progress",
    statusNote: "Launched publicly on Product Hunt and X on August 6, 2026.",
    links: {
      live: "https://www.builditcode.com/",
      press: "https://www.producthunt.com/products/buildit-2?launch=buildit-2",
    },
    logo: "/logos/buildit-logo.png",
    icon: Code2,
  },
];

export const writing: Project[] = [
  {
    slug: "register-level-mcu-development",
    title: "레지스터부터 시작하는 MCU 개발",
    summary:
      "A book on register-level MCU development, covering memory maps and GPIO through clocks and interrupts.",
    role: "Author — 이무원",
    tags: ["MCU", "Embedded Systems", "Technical Writing"],
    status: "completed",
    links: { book: "https://bookk.co.kr/bookStore/6ae49f317492140f131e6cbd" },
    bookCover: "/mcu-register-book.jpg",
    icon: BookOpen,
  },
  {
    slug: "stm32-ll-driver-series",
    title: "STM32 LL Driver Article Series",
    summary:
      "A technical article series on writing low-level (LL) drivers for STM32 microcontrollers, from register-level fundamentals to practical peripheral drivers.",
    role: "Author",
    tags: ["STM32", "Technical Writing", "LL Drivers"],
    status: "completed",
    icon: BookOpen,
  },
  {
    slug: "iesbj",
    title: "IESBJ",
    summary:
      "An open-access publishing platform for embedded systems, hardware design, and low-level software research, built and operated by just_grassy.",
    role: "Founder & Operator",
    tags: ["Technical Journal", "Community", "Publishing"],
    status: "completed",
    links: { demo: "https://iesbj.vercel.app/" },
    icon: Newspaper,
  },
];

/** Every project here is a team collaboration, grouped together for that reason. */
export const teamProjects: Project[] = [
  {
    slug: "borderless",
    title: "Borderless",
    summary:
      "A hackathon prototype bringing market-entry research, scenario comparison, bilingual workflows, and expert collaboration into a workspace for Korean startups exploring international expansion.",
    role: "Team Project — Hackathon",
    tags: ["Hackathon", "AI", "Product Development", "Bilingual Workflows"],
    status: "completed",
    statusNote:
      "Working hackathon prototype; further improvement remains. Included as an additional project, outside the main research focus.",
    links: {
      press:
        "https://www.linkedin.com/feed/update/urn:li:activity:7522323885586046977/",
      demo: "https://lnkd.in/gRrca2D5",
    },
    icon: Code2,
  },
  {
    slug: "delibot",
    title: "Delibot",
    summary:
      "An indoor last-mile delivery robot built on STM32 (mixed LL/HAL) and Raspberry Pi, using BNO080 IMU and encoder-based localization, with elevator integration for multi-floor delivery.",
    role: "Team Project — STM32 Firmware",
    tags: ["STM32", "Raspberry Pi", "BNO080 IMU", "Robotics", "nucode"],
    status: "in-progress",
    links: { github: "https://github.com/delibot-lab" },
    image: "/projects/delibot-controller.jpg",
    icon: Bot,
  },
  {
    slug: "ftc-decode",
    title: "FTC Decode",
    summary:
      "Competing in the FIRST Tech Challenge (FTC) Decode season, building and programming a competition robot.",
    role: "Team Project",
    tags: ["FTC", "Robotics", "Competition"],
    status: "in-progress",
    icon: Gamepad2,
  },
  {
    slug: "cbgpu",
    image: "/projects/cbgpu-home.png",
    title: "cbgpu",
    summary:
      "An all-in-one school life platform — GPU rental and server deployment alongside class timetables, self-study room applications, meal menus, discussion boards, study groups, and voting, all in one place.",
    role: "Team Project",
    tags: ["Platform Engineering", "GPU Infrastructure", "School Life"],
    status: "completed",
    links: { demo: "https://cbgpu.vercel.app/" },
    logo: "/logos/cbgpu.png",
    icon: Server,
  },
];

/** All linkable project cards, used to cross-reference by shared tag or slug. */
export const allProjects: Project[] = [
  ...coreProjects,
  ...ventures,
  ...writing,
  ...teamProjects,
];

/**
 * Finds a project sharing an exact (case-insensitive) tag — used to link
 * tech-stack items and other project cards' own tags to each other.
 * Excludes `excludeSlug` so a project never links to itself.
 */
export function findProjectByTag(
  tag: string,
  excludeSlug?: string,
): Project | undefined {
  const lower = tag.toLowerCase();
  return allProjects.find(
    (p) =>
      p.slug !== excludeSlug && p.tags.some((t) => t.toLowerCase() === lower),
  );
}

export function findProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export const middleSchoolTimeline: TimelineEntry[] = [
  {
    title: "Object-Picking Robot",
    description:
      "Built a robot that extends a leg-like arm into tight, hard-to-reach spaces to pull out objects stuck deep inside — an early hands-on introduction to mechanical actuation.",
    relatedSlug: "ftc-decode",
    relatedLabel: "See where this led: FTC Decode",
    icon: Blocks,
  },
  {
    title: "IMU-Based Seismic Building Model",
    description:
      "Learned IMU fundamentals and applied drone gimbal stabilization principles to a numerically-integrated seismic response model for earthquake-resistant building design. Won a Merit Award in the Physics category at the 69th Chungbuk Science Exhibition.",
    link: "https://www.inews365.com/news/article.html?no=777778",
    relatedSlug: "delibot",
    relatedLabel: "See where this led: Delibot",
    icon: Building2,
  },
];

/**
 * Ordered newest first (left) to oldest (right) — the strip is left-aligned
 * by default, so the most recent certificate is what's seen first. Prepend
 * new entries to the front of this array as they're earned.
 */
export const certificates: Certificate[] = [
  {
    slug: "ralphthon-physical-2026",
    title: "Ralphthon Physical — Track 01 Completion",
    issuer: "Team Attention",
    date: "Dec 2026",
    image: "/certificates/ralphthon-physical-2026.jpg",
  },
  {
    slug: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Aug 2026",
    image: "/certificates/claude-code-in-action.jpg",
  },
  {
    slug: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    date: "Aug 2026",
    image: "/certificates/claude-101.jpg",
  },
  {
    slug: "nypc-2025-round-2",
    title: "NYPC 2025 — Round 2 Special Award",
    issuer: "NEXON",
    date: "Oct 2025",
    image: "/certificates/nypc-2025-round2.jpg",
  },
  {
    slug: "nypc-2025-round-1",
    title: "NYPC 2025 — Round 1",
    issuer: "NEXON",
    date: "Oct 2025",
    image: "/certificates/nypc-2025-round1.jpg",
  },
  {
    slug: "sw-ai-education-essay-2023",
    title: "SW·AI Education Essay Contest — Grand Prize",
    issuer: "Ministry of Science and ICT / KOFAC",
    date: "Oct 2023",
    image: "/certificates/sw-ai-education-essay-2023.jpg",
  },
];

export const techStack: TechCategory[] = [
  {
    title: "Languages",
    icon: Terminal,
    items: [
      { name: "Rust", icon: SiRust },
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    title: "Embedded",
    icon: Cpu,
    items: [
      { name: "STM32", icon: SiStmicroelectronics },
      { name: "ESP32", icon: SiEspressif },
      { name: "Arduino", icon: SiArduino },
      { name: "Raspberry Pi", icon: SiRaspberrypi },
      { name: "REV Control Hub", icon: Joystick },
    ],
  },
  {
    title: "Hardware Design",
    icon: Layers,
    items: [
      { name: "KiCad", icon: SiKicad },
      { name: "JLCPCB", icon: Factory },
      { name: "Onshape", icon: Box },
    ],
  },
  {
    title: "Flight & Autonomy",
    icon: Plane,
    items: [
      { name: "Pixhawk", icon: Navigation2 },
      { name: "ArduPilot", icon: Compass },
      { name: "Betaflight", icon: Activity },
      { name: "DJI", icon: SiDji },
      { name: "T-Motor", icon: Fan },
      { name: "TBS", icon: Radio },
      { name: "FrSky", icon: Antenna },
      { name: "FPV Drone Builds", icon: Rocket },
    ],
  },
  {
    title: "AI & Compute",
    icon: BrainCircuit,
    items: [
      { name: "NVIDIA RTX 5000", icon: SiNvidia },
      { name: "CUDA", icon: CircuitBoard },
      { name: "JupyterHub", icon: SiJupyter },
      { name: "Claude Code", icon: SiClaudecode },
      { name: "Codex CLI", icon: TerminalSquare },
      { name: "MATLAB & Simulink", icon: Sigma },
    ],
  },
  {
    title: "Dev Tools",
    icon: Wrench,
    items: [
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
      { name: "VS Code", icon: Code2 },
      { name: "CLion", icon: SiClion },
      { name: "PyCharm", icon: SiPycharm },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "PlatformIO", icon: SiPlatformio },
      { name: "LaTeX", icon: SiLatex },
    ],
  },
  {
    title: "Frameworks & Collab",
    icon: Blocks,
    items: [
      { name: "React", icon: SiReact },
      { name: "Flutter", icon: SiFlutter },
      { name: "Notion", icon: SiNotion },
      { name: "Slack", icon: FaSlack },
      { name: "Obsidian", icon: SiObsidian },
    ],
  },
  {
    title: "Linux & Systems",
    icon: TerminalSquare,
    items: [
      { name: "Ubuntu", icon: SiUbuntu },
      { name: "Ubuntu Server", icon: SiUbuntu },
      { name: "Arch Linux", icon: SiArchlinux },
      { name: "Fedora Linux", icon: SiFedora },
      { name: "Kali Linux", icon: SiKalilinux },
    ],
  },
];
