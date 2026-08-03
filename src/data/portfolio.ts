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
  Layers,
} from "lucide-react";
import type { Project, TimelineEntry, TechCategory } from "@/types/content";

/**
 * Core projects, ordered by the priority the author wants surfaced first.
 * `period` and `links` are intentionally left undefined where the exact
 * dates / repo / paper URLs weren't provided — fill in as they're confirmed.
 */
export const coreProjects: Project[] = [
  {
    slug: "drone-crash-monte-carlo",
    title: "Probabilistic Analysis of Drone Crash Impact Points",
    summary:
      "Rigid-body simulation-based probabilistic analysis of drone crash impact points, implemented as a Monte Carlo simulator in C99, with an embedded systems application layer.",
    role: "Individual Research",
    tags: ["C99", "Monte Carlo Simulation", "Rigid-Body Dynamics", "Embedded Systems"],
    status: "under-review",
    statusNote:
      "Submitted to IEEE Robotics and Automation Letters (RA-L); received an editor reject and is being revised with additional experiments for resubmission.",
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
    slug: "drone-ground-effect",
    title: "Drone Ground Effect Research",
    summary:
      "Research into aerodynamic ground effect behavior in multirotor drones and its implications for low-altitude flight control.",
    role: "Individual Research",
    tags: ["Aerodynamics", "Flight Dynamics", "Multirotor"],
    status: "research",
    icon: Wind,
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
    slug: "delibot",
    title: "Delibot",
    summary:
      "An indoor last-mile delivery robot built on STM32 (mixed LL/HAL) and Raspberry Pi, using BNO080 IMU and encoder-based localization, with elevator integration for multi-floor delivery.",
    role: "Team Project — STM32 Firmware",
    tags: ["STM32", "Raspberry Pi", "BNO080 IMU", "Robotics"],
    status: "in-progress",
    links: { github: "https://github.com/delibot-lab" },
    image: "/DeliBot-Lab.png",
    icon: Bot,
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
];

export const ventures: Project[] = [
  {
    slug: "safe-fire",
    title: "Safe Fire",
    summary:
      "An IoT device that automatically removes a fire extinguisher's safety pin in an emergency, cutting critical response time during a fire.",
    role: "Founder",
    tags: ["IoT", "Fire Safety", "Startup"],
    status: "in-progress",
    statusNote:
      "Originally built with a teammate for a middle school startup competition, where it won the Ministry of SMEs and Startups Minister's Award (grand prize) and a mock funding round reached ₩270M in simulated pledges. Now being developed solo into an actual startup product.",
    links: { press: "https://www.inews365.com/news/article.html?no=789148" },
    icon: Flame,
  },
  {
    slug: "buildit",
    title: "BuildIt",
    summary:
      "An educational platform that trains code-review skills for developers who rely heavily on AI-assisted (\"vibe\") coding.",
    role: "Founder",
    tags: ["EdTech", "Web Platform", "Code Review"],
    status: "in-development",
    icon: Code2,
  },
];

export const writing: Project[] = [
  {
    slug: "stm32-ll-driver-series",
    title: "STM32 LL Driver Article Series",
    summary:
      "An ongoing technical article series on writing low-level (LL) drivers for STM32 microcontrollers, from register-level fundamentals to practical peripheral drivers.",
    role: "Author",
    tags: ["STM32", "Technical Writing", "LL Drivers"],
    status: "ongoing",
    icon: BookOpen,
  },
  {
    slug: "iesbj",
    title: "IESBJ",
    summary:
      "A student-run technical journal that I built and operate, publishing engineering and science writing by students.",
    role: "Founder & Operator",
    tags: ["Technical Journal", "Community", "Publishing"],
    status: "ongoing",
    links: { demo: "https://iesbj.vercel.app/" },
    icon: Newspaper,
  },
];

export const platformProjects: Project[] = [
  {
    slug: "cbgpu",
    title: "cbgpu",
    summary:
      "A unified platform for GPU rental and server deployment for school use, consolidating provisioning and access into a single workflow.",
    role: "Team Project",
    tags: ["Platform Engineering", "GPU Infrastructure", "DevOps"],
    status: "in-progress",
    links: { demo: "https://cbgpu.vercel.app/" },
    icon: Server,
  },
];

export const middleSchoolTimeline: TimelineEntry[] = [
  {
    title: "Object-Picking Robot",
    description:
      "Built a robot that extends a leg-like arm into tight, hard-to-reach spaces to pull out objects stuck deep inside — an early hands-on introduction to mechanical actuation.",
    icon: Blocks,
  },
  {
    title: "IMU-Based Seismic Building Model",
    description:
      "Learned IMU fundamentals and applied drone gimbal stabilization principles to a numerically-integrated seismic response model for earthquake-resistant building design. Won a Merit Award (우수상) in the Physics category at the 69th Chungbuk Science Exhibition.",
    link: "https://www.inews365.com/news/article.html?no=777778",
    icon: Building2,
  },
];

export const techStack: TechCategory[] = [
  {
    title: "Languages",
    icon: Terminal,
    items: ["C", "C++", "Python", "LaTeX"],
  },
  {
    title: "Embedded",
    icon: Cpu,
    items: ["STM32 (LL Drivers)", "STM32 HAL", "ESP32", "Raspberry Pi", "Arduino"],
  },
  {
    title: "Hardware Design",
    icon: Layers,
    items: ["KiCad", "JLCPCB", "Onshape"],
  },
  {
    title: "Flight & Build",
    icon: Wrench,
    items: ["FPV Drone Builds", "CubeIDE", "PlatformIO"],
  },
];
