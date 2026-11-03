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
import type { Project, TimelineEntry, TechCategory, Certificate } from "@/types/content";

/**
 * Core projects, ordered by the priority the author wants surfaced first.
 * `period` and `links` are intentionally left undefined where the exact
 * dates / repo / paper URLs weren't provided — fill in as they're confirmed.
 */
export const coreProjects: Project[] = [
  {
    slug: "drone-ground-effect",
    title: "GES: Ground Effect Stabilizer — Onboard-Sensor-Based Feedforward Estimation of Ground Effect on Irregular Terrain via Machine Learning versus Analytical Models",
    summary:
      "Onboard-sensor-based feedforward estimation of ground effect over irregular terrain, comparing machine learning and analytical models for multirotor flight.",
    role: "Individual Research",
    tags: ["Ground Effect", "Flight Dynamics", "Machine Learning", "Multirotor"],
    status: "research",
    links: {
      paper: "https://doi.org/10.31224/8263",
      preprint: "https://dx.doi.org/10.21203/rs.3.rs-10822671/v1",
    },
    icon: Wind,
  },
  {
    slug: "drone-crash-monte-carlo",
    title: "Rigid-Body Simulation-Based Probabilistic Analysis of Drone Crash Impact Points and Its Embedded System Application",
    summary:
      "Rigid-body simulation-based probabilistic analysis of drone crash impact points, implemented as a Monte Carlo simulator in C99, with an embedded systems application layer.",
    role: "Individual Research",
    tags: ["C99", "Monte Carlo Simulation", "Rigid-Body Dynamics", "Embedded Systems"],
    status: "under-review",
    links: { github: "https://github.com/lmwmason/Drone-Drop-Finder" },
    icon: FileText,
  },
  {
    slug: "extreme-fc",
    title: "Extreme-FC",
    summary:
      "A flight controller and drone platform engineered for reliable operation under extreme environmental conditions.",
    role: "Individual Project",
    tags: ["Flight Controller", "STM32", "Embedded Systems"],
    status: "in-progress",
    icon: Rocket,
  },
  {
    slug: "samara-autorotation",
    title: "Samara Autorotation Descent Research",
    summary:
      "Study of samara-inspired autorotation for controlled, power-free descent, exploring passive stabilization strategies for small flight vehicles.",
    role: "Individual Research",
    tags: ["Autorotation", "Bio-inspired Design", "Aerodynamics"],
    status: "research",
    links: { paper: "https://iesbj.vercel.app/papers/cmq0b42mi000004lbe30trqxb" },
    icon: Feather,
  },
  {
    slug: "pixhawk-docking-station",
    title: "Pixhawk Auto Docking Station",
    summary:
      "An automated docking station concept for Pixhawk-based drones, enabling autonomous landing, charging, and redeployment.",
    role: "Individual Project",
    tags: ["Pixhawk", "Autonomous Docking", "Drone Infrastructure"],
    status: "planning",
    icon: Magnet,
  },
  {
    slug: "cansat",
    title: "CanSat (ELRS + LoRa TDMA)",
    summary:
      "A CanSat platform using ExpressLRS and LoRa TDMA scheduling for redundant, low-latency telemetry links.",
    role: "Individual Project",
    tags: ["CanSat", "ELRS", "LoRa", "TDMA"],
    status: "early-stage",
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
      "An educational platform that fixes the code-review skill gap from AI-assisted (\"vibe\") coding, teaching top-down from real code to review fundamentals.",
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
      "A Korean-language book on register-level MCU development, covering memory maps and GPIO through clocks and interrupts.",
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
      "A student-run technical journal that I built and operate, publishing engineering and science writing by students.",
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
    slug: "delibot",
    title: "Delibot",
    summary:
      "An indoor last-mile delivery robot built on STM32 (mixed LL/HAL) and Raspberry Pi, using BNO080 IMU and encoder-based localization, with elevator integration for multi-floor delivery.",
    role: "Team Project — STM32 Firmware",
    tags: ["STM32", "Raspberry Pi", "BNO080 IMU", "Robotics", "nucode"],
    status: "in-progress",
    links: { github: "https://github.com/delibot-lab" },
    image: "/DeliBot-Lab.png",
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
export const allProjects: Project[] = [...coreProjects, ...ventures, ...writing, ...teamProjects];

/**
 * Finds a project sharing an exact (case-insensitive) tag — used to link
 * tech-stack items and other project cards' own tags to each other.
 * Excludes `excludeSlug` so a project never links to itself.
 */
export function findProjectByTag(tag: string, excludeSlug?: string): Project | undefined {
  const lower = tag.toLowerCase();
  return allProjects.find((p) => p.slug !== excludeSlug && p.tags.some((t) => t.toLowerCase() === lower));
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
