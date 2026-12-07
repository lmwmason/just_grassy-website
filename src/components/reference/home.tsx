"use client";

import dynamic from "next/dynamic";
import { LanguageToggle, useLanguage, useTranslation } from "@/components/language";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiVelog, SiOrcid, SiGooglescholar } from "react-icons/si";
import { MdArrowOutward, MdCopyright, MdDescription } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { techStack } from "@/data/portfolio";
import { config, selectedProjects, projects } from "./config";
import About from "./About";
import Career from "./Career";
import WhatIDo from "./WhatIDo";
import HoverLinks from "./HoverLinks";
import { setAllTimeline } from "./gsap-scroll";
import { CHARACTER_MEDIA, FULL_SCENE_MEDIA } from "./responsive";
import "./original.css";
import "./reference.css";

const Character = dynamic(() => import("./character"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

function AnimatedWords({ text }: { text:string }) {
 return <>{text.split(/(\s+)/).map((word,i)=>word.trim()?<span className="split-word" key={i}>{Array.from(word).map((char,j)=><span className="split-char" key={j}>{char}</span>)}</span>:word)}</>;
}

function ProjectArtifact({
  project,
}: {
  project: (typeof selectedProjects)[number];
}) {
  return (
    <figure className="reference-project-figure">
      <img
        src={project.image}
        alt={
          project.id === "drone-ground-effect"
            ? "GES preprint, original manuscript first page"
            : project.imageCaption || project.title
        }
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function TechStack() {
  const target = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!target.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  const tools = techStack.flatMap((c) => c.items);
  let cursor = 0;
  const rows = [9, 8, 7, 6, 5, 4, 4].map((n) => {
    const row = tools.slice(cursor, cursor + n);
    cursor += n;
    return row;
  });
  return (
    <section className="techstack-new" ref={target} id="toolbox">
      <div className="techstack-video-container">
        {visible && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="techstack-video"
            aria-hidden="true"
          >
            <source src="/reference/tech.webm" type="video/webm" />
          </video>
        )}
        <div className="techstack-overlay" />
      </div>
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        <div className="techstack-pyramid">
          {rows.map((row, i) => (
            <div className="techstack-row" key={i}>
              {row.map((tool) => {
                const Icon = tool.icon;
                return (
                  <a
                    href={config.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="techstack-item"
                    title={tool.name}
                    key={tool.name}
                  >
                    <Icon className="reference-tech-icon" />
                    <span>{tool.name}</span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ReferenceHome() {
  const t = useTranslation();
  const { language } = useLanguage();
  const de = language === "de";
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [fullScene, setFullScene] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const media = matchMedia(CHARACTER_MEDIA);
    const full = matchMedia(FULL_SCENE_MEDIA);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setDesktop(media.matches);
      setFullScene(full.matches);
      setReduced(motion.matches);
    };
    update();
    setLoading(full.matches && !motion.matches);
    media.addEventListener("change", update);
    full.addEventListener("change", update);
    motion.addEventListener("change", update);
    const timeout = window.setTimeout(() => setReady(true), 7000);
    return () => {
      media.removeEventListener("change", update);
      full.removeEventListener("change", update);
      motion.removeEventListener("change", update);
      clearTimeout(timeout);
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, [ready]);
  useEffect(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        setAllTimeline();
        gsap.fromTo(
          ".contact-section h3,.contact-box",
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            scrollTrigger: { trigger: ".contact-section", start: "top 80%" },
          },
        );
      }, root);
      return () => context.revert();
    });
    media.add(
      "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
      () => {
        const rail = root.current!.querySelector<HTMLElement>(".work-flex")!;
        const section =
          root.current!.querySelector<HTMLElement>(".work-section")!;
        const distance = () =>
          Math.max(
            0,
            Array.from(rail.children).reduce(
              (n, e) => n + (e as HTMLElement).offsetWidth,
              0,
            ) -
              rail.clientWidth +
              100,
          );
        const tween = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            id: "reference-work",
          },
        });
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );
    let lenis: Lenis | undefined;
    if (
      matchMedia(FULL_SCENE_MEDIA).matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      lenis = new Lenis({
        duration: 1.7,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1.7,
      });
      lenis.on("scroll", ScrollTrigger.update);
    }
    const ticker = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(ticker);
    const move = (e: MouseEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        const target = e.target as HTMLElement;
        cursor.current.classList.toggle(
          "cursor-disable",
          !!target.closest("a,button"),
        );
      }
    };
    window.addEventListener("mousemove", move, { passive: true });
    const links = root.current.querySelectorAll<HTMLAnchorElement>(
      ".header a[data-href]",
    );
    const navigate = (e: Event) => {
      const link = e.currentTarget as HTMLAnchorElement;
      const selector = link.dataset.href;
      const element = selector
        ? root.current?.querySelector<HTMLElement>(selector)
        : null;
      if (element && lenis) {
        e.preventDefault();
        lenis.scrollTo(element, { duration: 1.5 });
      }
    };
    links.forEach((link) => link.addEventListener("click", navigate));
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      media.revert();
      gsap.ticker.remove(ticker);
      lenis?.destroy();
      window.removeEventListener("mousemove", move);
      links.forEach((link) => link.removeEventListener("click", navigate));
    };
  }, []);
  useEffect(() => {
    if (loading || !root.current || reduced) return;
    const context=gsap.context(()=>{
      const chars=root.current!.querySelectorAll(".landing-intro .split-char,.landing-info h3 .split-char,.landing-h2-info .split-char");
      gsap.fromTo(chars,{opacity:1,y:15},{opacity:1,y:0,duration:1.2,ease:"power3.inOut",stagger:.025});
      root.current!.querySelectorAll<HTMLElement>(".para").forEach(element=>{
        gsap.fromTo(element.querySelectorAll(".split-word"),{opacity:.85},{opacity:1,stagger:.08,scrollTrigger:{trigger:element,start:"top 85%",end:"bottom 55%",scrub:1}});
      });
    },root);
    return()=>context.revert();
  }, [loading, reduced]);
  return (
    <main ref={root} id="main" className="reference-portfolio" data-scene-layout={fullScene ? "full" : "compact"}>
      <div className="cursor-main" ref={cursor} aria-hidden="true" />
      <header className="header">
        <Link href="/" className="navbar-title" aria-label="just_grassy home">
          <img
            src="/identity/github-profile.png"
            alt=""
            width={28}
            height={28}
          />
          <span className="brand-handle">just_grassy<span>.</span></span>
        </Link>
        <a href={`mailto:${config.contact.email}`} className="navbar-connect">
          {config.contact.email}
        </a>
        <div className="home-nav-group"><nav aria-label="Main navigation">
          <ul>
            {[
              ["#about", de ? "ÜBER MICH" : "ABOUT"],
              ["#work", de ? "PROJEKTE" : "WORK"],
              ["#contact", de ? "KONTAKT" : "CONTACT"],
            ].map(([href, text]) => (
              <li key={href}>
                <a href={href} data-href={href}>
                  <HoverLinks text={text} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageToggle /></div>
      </header>
      <div className="landing-circle1" aria-hidden="true" />
      <div className="landing-circle2" aria-hidden="true" />
      <div className="nav-fade" />
      <div className="icons-section">
        <div className="social-icons">
          {[
            [config.contact.github, FaGithub, "GitHub"],
            [config.contact.linkedin, FaLinkedin, "LinkedIn"],
            [config.contact.velog, SiVelog, "Velog"],
            [config.contact.orcid, SiOrcid, "ORCID"],
            [config.contact.scholar, SiGooglescholar, "Google Scholar"],
          ].map(([href, Icon, label]) => (
            <span key={String(label)}>
              <a
                href={String(href)}
                aria-label={String(label)}
                target="_blank"
                rel="noreferrer"
              >
                {typeof Icon !== "string" && <Icon />}
              </a>
            </span>
          ))}
        </div>
        <Link href="/about" className="resume-button">
          PROFILE <MdDescription />
        </Link>
      </div>
      {desktop && <Character key={fullScene ? "full" : "compact"} compact={!fullScene} onReady={onReady} />}
      {loading && (
        <div
          className={`reference-loader ${ready ? "is-complete" : ""}`}
          aria-label="Loading 3D character"
        >
          <div className="reference-loader-brand">just_grassy</div>
          <div className="reference-marquee">
            EMBEDDED ENGINEER · INDEPENDENT RESEARCHER · EMBEDDED ENGINEER ·
            INDEPENDENT RESEARCHER
          </div>
          <div className="reference-loader-pill">
            {ready ? "WELCOME" : "LOADING 3D"}
            <span>{ready ? "100%" : "···"}</span>
          </div>
        </div>
      )}
      <div className="container-main">
        <section className="landing-section" id="landingDiv">
          <div className="landing-container">
            <div className="landing-intro">
              <h2><AnimatedWords text={de ? "Hallo! Ich bin" : "Hello! I’m"}/></h2>
              <h1><AnimatedWords text={"MUWON\nLEE"}/></h1>
              <p className="personal-signature">{de ? "Firmware auf der Werkbank." : "Firmware on the bench."}<br />{de ? "Ideen im Flug." : "Ideas in flight."}</p>
            </div>
            <div className="landing-info">
              <h3><AnimatedWords text={de ? "" : "A"}/></h3>
              <h2 className="landing-info-h2">
                <div className="landing-h2-1">{de ? "FORSCHER" : "RESEARCHER"}</div>
              </h2>
              <h2>
                <div className="landing-h2-info"><AnimatedWords text={de ? "EMBEDDED-ENTWICKLER" : "EMBEDDED ENGINEER"}/></div>
              </h2>
            </div>
            <div className="mobile-photo">
              <img
                src="/identity/field-portrait.jpg"
                alt="Muwon Lee"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>
        <About />
        <WhatIDo />
        <Career />
        <section className="work-section" id="work">
          <div className="work-container section-container">
            <h2>
              {de ? "Meine" : "My"} <span>{de ? "Projekte" : "Work"}</span>
            </h2>
            <div className="work-flex">
              {selectedProjects.map((project, index) => (
                <article className="work-box" key={project.id}>
                  <div className="work-info">
                    <div className="work-title">
                      <h3>0{index + 1}</h3>
                      <div>
                        <h4>
                          <Link href={project.link}>{t(project.title)}</Link>
                        </h4>
                        <p>{t(project.category)}</p>
                      </div>
                    </div>
                    <h4>{de ? "Werkzeuge und Funktionen" : "Tools and features"}</h4>
                    <p>{project.technologies}</p>
                  </div>
                  <div className="work-image">
                    <Link
                      href={project.link}
                      className={`work-image-in ${project.id === "drone-ground-effect" ? "reference-paper" : ""}`}
                    >
                      <div className="work-link">
                        <MdArrowOutward />
                      </div>
                      <ProjectArtifact project={project} />
                    </Link>
                  </div>
                </article>
              ))}
              <div className="work-box work-box-cta">
                <div className="see-all-works">
                  <h3>{de ? "Neugierig auf mehr?" : "Want to see more?"}</h3>
                  <p>{de ? `Entdecke alle ${projects.length} Projekte, Forschungsarbeiten und Publikationen` : `Explore all ${projects.length} projects, research, and publications`}</p>
                  <Link href="/myworks" className="see-all-btn">
                    {de ? "Alle Projekte ansehen →" : "See All Works →"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <TechStack />
        <div className="cta-section">
          <div className="cta-buttons">
            <Link href="/myworks" className="cta-btn cta-btn-play">
              {de ? "Alle Projekte →" : "All Projects →"}
            </Link>
            <a
              href={`mailto:${config.contact.email}`}
              className="cta-btn cta-btn-hire"
            >
              {de ? "Kontakt →" : "Contact Me →"}
            </a>
          </div>
        </div>
        <footer className="contact-section section-container" id="contact">
          <div className="contact-container">
            <div className="contact-identity">
              <img
                src="/identity/portrait.jpg"
                alt="Muwon Lee"
                width={709}
                height={709}
                loading="lazy"
              />
              <h3>{config.developer.fullName}</h3>
            </div>
            <div className="contact-flex">
              <div className="contact-box">
                <h4>Email</h4>
                <p>
                  <a href={`mailto:${config.contact.email}`}>
                    {config.contact.email}
                  </a>
                </p>
                <h4>{de ? "Standort" : "Location"}</h4>
                <p>{de ? "Südkorea" : "South Korea"}</p>
              </div>
              <div className="contact-box">
                <h4>Social</h4>
                {[
                  ["GitHub", config.contact.github],
                  ["LinkedIn", config.contact.linkedin],
                  ["Velog", config.contact.velog],
                  ["ORCID", config.contact.orcid],
                  ["Google Scholar", config.contact.scholar],
                ].map(([name, href]) => (
                  <a
                    href={href}
                    key={name}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social"
                  >
                    {name}
                    <MdArrowOutward />
                  </a>
                ))}
              </div>
              <div className="contact-box">
                <h2>
                  Research & engineering
                  <br />
                  by <span>Muwon Lee</span>
                </h2>
                <h5>
                  <MdCopyright />
                  2026
                </h5>
                <a className="reference-credit" href="/reference/LICENSE.txt">
                  Design source: Redoyanul Haque · MIT
                </a>
                <div className="reference-route-links">
                  <Link href="/research">Research</Link>
                  <Link href="/engineering">Engineering</Link>
                  <Link href="/writing">Writing</Link>
                  <Link href="/about">About</Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

export { ProjectArtifact };
