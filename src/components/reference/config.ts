import { allProjects, writing } from "@/data/portfolio";
import { displayTitle, projectPath } from "@/lib/projects";

const projectImages: Record<string, { src: string; caption?: string }> = {
  "samara-autorotation": { src: "/projects/samara-paper.png" },
  delibot: {
    src: "/projects/delibot-controller.jpg",
    caption: "Delibot controller — author-confirmed photograph",
  },
  cbgpu: { src: "/projects/cbgpu-home.png" },
  cansat: { src: "/projects/cansat-parent-pcb.png" },
  "custom-bec-pcb": {
    src: "/projects/bec-pcb.png",
    caption: "Original BEC PCB layout",
  },
  "y-zipper-wireless-charging": { src: "/projects/y-zipper-experiment.svg" },
  "safe-fire": { src: "/projects/safe-fire-presentation.jpg" },
  borderless: {
    src: "/projects/borderless-demo.jpg",
    caption: "Original hackathon prototype screenshot",
  },
  "ftc-decode": {
    src: "/projects/robotics-competition.jpg",
    caption: "Author-supplied robotics competition photograph",
  },
  "stm32-ll-driver-series": {
    src: "/projects/firmware-workspace.jpg",
    caption: "Embedded-development workspace",
  },
  iesbj: { src: "/projects/iesbj-home.png" },
};
export const projects = allProjects.map((p) => ({
  id: p.slug,
  title: displayTitle(p),
  category: p.role,
  technologies: p.tags.join(", "),
  description: p.summary,
  link: projectPath(p),
  image:
    p.slug === "drone-ground-effect"
      ? "/research/ges-first-page.png"
      : projectImages[p.slug]?.src ||
        p.bookCover ||
        p.image ||
        p.logo ||
        "/identity/github-profile.png",
  imageCaption: projectImages[p.slug]?.caption,
  status: p.status,
  resources: p.links,
}));
export const selectedProjects = [
  "drone-ground-effect",
  "extreme-environment-drone-firmware",
  "cbgpu",
  "drone-crash-monte-carlo",
  writing[0].slug,
].map((slug) => projects.find((p) => p.id === slug)!);
export const config = {
  developer: { fullName: "Muwon Lee", name: "just_grassy" },
  social: { location: "South Korea" },
  contact: {
    email: "contact@just-grassy.com",
    github: "https://github.com/lmwmason",
    linkedin: "https://www.linkedin.com/in/lee-muwon/",
    velog: "https://velog.io/@lmwmason/",
    orcid: "https://orcid.org/0009-0007-9707-6384",
    scholar: "https://scholar.google.com/citations?user=kRgGfhIAAAAJ&hl=ko",
  },
  about: {
    title: "About Me",
    currentRoles: ["NANDA SHAPERS Ambassador", "Seeed Techsmith"],
    paragraphs: [
      "I’m Muwon Lee, an independent researcher and embedded systems engineer at Chungbuk Science High School.",
      "I study ground-effect estimation and flight dynamics, develop STM32 drone firmware, and build electronics and robotic systems. GES is my main research focus; Delibot and cbgpu are part of my team engineering work.",
      "I also write about low-level development and authored 레지스터부터 시작하는 MCU 개발, a book on register-level MCU programming.",
    ],
    description:
      "I’m Muwon Lee, an independent researcher and embedded systems engineer at Chungbuk Science High School. I study ground-effect estimation and flight dynamics, write STM32 firmware, and build electronics and robotic systems. My work includes GES, Extreme Environment Drone Firmware, drone crash simulation, and the team projects Delibot and cbgpu. I also write about low-level development and published 레지스터부터 시작하는 MCU 개발, a book on register-level MCU programming.",
  },
  skills: {
    develop: {
      title: "EMBEDDED ENGINEER",
      description: "Firmware, electronics & flight systems",
      details:
        "Developing STM32 firmware, designing power electronics, and building flight and robotic systems. Projects include Extreme Environment Drone Firmware, a custom BEC PCB, and Delibot firmware using LL/HAL.",
      tools: [
        "C",
        "C++",
        "STM32",
        "ESP32",
        "Arduino",
        "Raspberry Pi",
        "KiCad",
        "JLCPCB",
      ],
    },
    design: {
      title: "RESEARCHER",
      description: "Flight dynamics, simulation & control",
      details:
        "Investigating ground effect over irregular terrain, probabilistic drone crash impact, and passive autorotation. Comparing learned models and analytical baselines through simulation.",
      tools: [
        "Python",
        "Simulation",
        "Flight Dynamics",
        "Machine Learning",
        "MATLAB",
        "LaTeX",
        "Git",
      ],
    },
  },
  experiences: [
    {
      position: "Ambassador & Techsmith",
      company: "NANDA SHAPERS · Seeed",
      period: "NOW",
      description: "Currently a NANDA SHAPERS Ambassador and a Seeed Techsmith, alongside independent research and embedded-systems development.",
    },
    {
      position: "Independent Research",
      company: "GES · Flight dynamics",
      period: "GES",
      description:
        "Researching onboard-sensor-based ground-effect estimation over irregular terrain. Published as a preprint, with separate offline prediction and closed-loop control evaluations.",
    },
    {
      position: "Embedded Engineering",
      company: "Individual projects",
      period: "MCU",
      description:
        "Developing drone firmware for extreme-environment experiments, designing a custom BEC PCB in KiCad, and exploring autonomous drone infrastructure.",
    },
    {
      position: "Technical Author",
      company: "레지스터부터 시작하는 MCU 개발",
      period: "BOOK",
      description:
        "Published a book covering register-level MCU development, from memory maps and GPIO to clocks and interrupts. Also wrote a series on STM32 LL drivers.",
    },
    {
      position: "Team Engineering",
      company: "Delibot · cbgpu · FTC",
      period: "TEAM",
      description:
        "Working on STM32 firmware for Delibot, contributing to the cbgpu school platform, and participating in FTC robotics. Individual responsibilities are described in each case study.",
    },
    {
      position: "Products & Publishing",
      company: "Safe Fire · BuildIt · IESBJ",
      period: "BUILD",
      description:
        "Founded Safe Fire and BuildIt, and built and operate the embedded-systems research platform IESBJ. Borderless is a separate team hackathon prototype.",
    },
  ],
};
