"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { RotatingTagline } from "@/components/rotating-tagline";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { Timeline } from "@/components/timeline";
import { DragScroll } from "@/components/drag-scroll";
import { CertificateCard } from "@/components/certificate-card";
import { ScrollDrone } from "@/components/scroll-drone";
import { MotionDiv, MotionSection, MotionA } from "@/components/motion";
import { useScroll, useTransform, motion } from "framer-motion";
import { revealUp, springSnappy, springSoft } from "@/lib/motion-presets";
import {
  Mail,
  Cpu,
  GraduationCap,
  ChevronDown,
  FolderGit2,
  Rocket,
  Users,
  Github,
  MoveHorizontal,
} from "lucide-react";
import {
  coreProjects,
  ventures,
  writing,
  platformProjects,
  middleSchoolTimeline,
  techStack,
  certificates,
} from "@/data/portfolio";

const stats = [
  { label: "Core Projects", val: String(coreProjects.length), icon: <FolderGit2 className="text-primary" /> },
  { label: "Ventures", val: String(ventures.length), icon: <Rocket className="text-primary" /> },
  {
    label: "Team Collaborations",
    val: String(
      [...coreProjects, ...ventures, ...platformProjects].filter((p) => p.role.startsWith("Team")).length
    ),
    icon: <Users className="text-primary" />,
  },
  { label: "IEEE Submission", val: "RA-L", icon: <Cpu className="text-primary" /> },
];

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.97]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main
      ref={containerRef}
      className="min-h-screen pt-24 pb-12 px-6 sm:px-10 md:px-20 lg:px-40 xl:px-64 bg-background text-foreground transition-colors duration-500 overflow-x-hidden relative"
    >
      {/* Interactive Background Gradient */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.08] z-0"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, var(--primary) 0%, transparent 40%)`,
          transition: "background 0.2s ease-out",
        }}
      />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 h-[3px] bg-primary z-[60]"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />

      <ScrollDrone />

      <div className="relative z-10">
        <Navbar />

        {/* Profile / Hero Section */}
        <MotionSection
          style={{ opacity, scale }}
          className="flex flex-col items-center justify-center text-center space-y-8 py-28 md:py-40 min-h-[85vh]"
        >
          <MotionDiv
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
            whileHover={{ scale: 1.04 }}
            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 mb-2 rounded-[28px] overflow-hidden border border-border shadow-elevate cursor-pointer"
          >
            <Image
              src="/image.png"
              alt="just_grassy"
              fill
              sizes="(min-width: 768px) 176px, 160px"
              className="object-cover"
              priority
            />
          </MotionDiv>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.2 }}
            className="w-full space-y-4"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter">
              just_<span className="text-primary">grassy</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-foreground-muted font-semibold text-sm sm:text-base">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              Chungbuk Science High School
            </div>
            <RotatingTagline />
          </motion.div>

          <p className="max-w-xl text-sm sm:text-base md:text-lg text-foreground-muted leading-relaxed px-4">
            I design and build embedded systems for flight and robotics — from circuit board to firmware to
            flight dynamics — and publish the process along the way.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
            <MotionDiv
              whileHover={{ y: -3 }}
              transition={springSnappy}
              className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-card border border-border text-primary text-[10px] sm:text-sm font-bold uppercase tracking-widest shadow-elevate"
            >
              <Cpu className="w-4 h-4 sm:w-5 sm:h-5" /> Embedded Systems Engineer
            </MotionDiv>
            <MotionA
              href="https://github.com/lmwmason"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={springSnappy}
              className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-card border border-border text-foreground text-[10px] sm:text-sm font-bold uppercase tracking-widest shadow-elevate"
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" /> GitHub
            </MotionA>
            <MotionA
              href="mailto:lmw.hpc@gmail.com"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={springSnappy}
              className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-primary text-white text-[10px] sm:text-sm font-bold uppercase tracking-widest shadow-elevate"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" /> lmw.hpc@gmail.com
            </MotionA>
          </div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-6"
          >
            <ChevronDown className="w-8 h-8 opacity-30 text-primary" />
          </motion.div>
        </MotionSection>

        {/* Stats Section */}
        <MotionSection {...revealUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 py-10 sm:py-12">
          {stats.map((stat, i) => (
            <MotionDiv
              key={i}
              whileHover={{ y: -4 }}
              transition={springSoft}
              className="flex flex-col items-center gap-2 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-elevate"
            >
              <div className="p-2 sm:p-3 rounded-xl bg-primary/5 mb-1">{stat.icon}</div>
              <span className="text-2xl sm:text-3xl font-black tracking-tight">{stat.val}</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-foreground-muted font-bold text-center">
                {stat.label}
              </span>
            </MotionDiv>
          ))}
        </MotionSection>

        {/* Core Projects */}
        <MotionSection id="projects" {...revealUp} className="py-24 sm:py-32 space-y-12">
          <SectionHeader
            eyebrow="01 — Core Projects"
            title={
              <>
                Selected <span className="text-primary">Work</span>
              </>
            }
            description="Flight systems, embedded platforms, and research projects, ordered by priority. Status badges reflect where each project actually stands today."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {coreProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </MotionSection>

        {/* Ventures */}
        <MotionSection id="ventures" {...revealUp} className="py-24 sm:py-32 space-y-12">
          <SectionHeader
            eyebrow="02 — Ventures"
            title={
              <>
                Startups & <span className="text-primary">Products</span>
              </>
            }
            description="Ideas taken from competition prototype to a product being actively developed."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {ventures.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </MotionSection>

        {/* Writing & Community */}
        <MotionSection id="writing" {...revealUp} className="py-24 sm:py-32 space-y-12">
          <SectionHeader
            eyebrow="03 — Writing & Community"
            title={
              <>
                Sharing What I <span className="text-primary">Learn</span>
              </>
            }
            description="Technical writing and community projects built to make hard-won knowledge easier for others to find."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {writing.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </MotionSection>

        {/* Platform / Team Projects */}
        <MotionSection id="platform" {...revealUp} className="py-24 sm:py-32 space-y-12">
          <SectionHeader
            eyebrow="04 — Platform & Team Projects"
            title={
              <>
                Building <span className="text-primary">With Others</span>
              </>
            }
            description="Infrastructure and tooling built collaboratively for the school community."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {platformProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </MotionSection>

        {/* Middle School Journey */}
        <MotionSection id="journey" {...revealUp} className="py-24 sm:py-32 space-y-12">
          <SectionHeader
            eyebrow="05 — Where It Started"
            title={
              <>
                Middle School <span className="text-primary">Journey</span>
              </>
            }
            description="The earlier projects that built the foundation for everything above."
          />
          <div className="max-w-2xl">
            <Timeline entries={middleSchoolTimeline} />
          </div>
        </MotionSection>

        {/* Tech Stack */}
        <MotionSection id="stack" {...revealUp} className="py-24 sm:py-32 space-y-16">
          <SectionHeader
            eyebrow="06 — Tech Stack"
            title={
              <>
                Tools I <span className="text-primary">Build With</span>
              </>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {techStack.map((category, idx) => (
              <MotionDiv
                key={idx}
                whileHover={{ y: -6 }}
                transition={springSoft}
                className="space-y-4 sm:space-y-6 p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-elevate"
              >
                <div className="p-3 sm:p-4 rounded-xl bg-primary/5 w-fit text-primary">
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg sm:text-xl tracking-tight">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-primary text-[8px] sm:text-[10px] font-bold uppercase tracking-widest"
                    >
                      <item.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      {item.name}
                    </span>
                  ))}
                </div>
              </MotionDiv>
            ))}
          </div>
        </MotionSection>

        {/* Certificates */}
        <MotionSection id="certificates" {...revealUp} className="py-24 sm:py-32 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeader
              eyebrow="07 — Certificates"
              title={
                <>
                  Always <span className="text-primary">Learning</span>
                </>
              }
            />
            {certificates.length > 1 && (
              <div className="flex items-center gap-2 text-foreground-muted text-xs font-bold uppercase tracking-widest shrink-0">
                <MoveHorizontal className="w-4 h-4" /> Drag to browse
              </div>
            )}
          </div>
          <DragScroll>
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.slug} certificate={certificate} />
            ))}
          </DragScroll>
        </MotionSection>

        {/* Connect Section */}
        <footer id="connect" className="py-24 sm:py-32 mt-16 border-t border-border text-center space-y-12">
          <MotionDiv {...revealUp} className="space-y-6">
            <MotionDiv
              whileHover={{ scale: 1.05 }}
              transition={springSoft}
              className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden border border-border shadow-elevate"
            >
              <Image src="/profile.jpg" alt="just_grassy" fill sizes="112px" className="object-cover" />
            </MotionDiv>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter">
              Let&apos;s <span className="text-primary">Talk</span>
            </h2>
            <p className="text-foreground-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4">
              Open to research collaboration, hardware engineering opportunities, and questions about any of the
              projects above.
            </p>
          </MotionDiv>

          <MotionA
            href="mailto:lmw.hpc@gmail.com"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={springSnappy}
            className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-primary text-white text-base sm:text-lg font-bold shadow-elevate"
          >
            <Mail className="w-5 h-5" /> lmw.hpc@gmail.com
          </MotionA>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 px-4 pt-4">
            {[
              { name: "Medium", href: "https://medium.com/@just_grassy" },
              { name: "YouTube", href: "https://www.youtube.com/@grassy-person" },
              { name: "Discord", href: "https://discord.gg/p9UcFdbx" },
            ].map((link, i) => (
              <MotionA
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={springSnappy}
                className="text-xs sm:text-sm font-semibold text-foreground-muted hover:text-primary transition-colors uppercase tracking-widest"
              >
                {link.name}
              </MotionA>
            ))}
          </div>

          <div className="pt-16 sm:pt-20 flex flex-col items-center gap-4">
            <p className="text-[8px] sm:text-[10px] text-foreground-muted/70 px-4">
              © {new Date().getFullYear()} just_grassy.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
