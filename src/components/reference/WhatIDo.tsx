import { useLanguage } from "@/components/language";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { config } from "./config";

export default function WhatIDo() {
  const { language } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();
  return (
    <section id="workbench" className="whatIDO" aria-label="Areas of work">
      <div className="what-box">
        <h2 className="title">
          {language === "de" ? "WAS" : <>W<span className="hat-h2">HAT</span></>}
          <div>
            {" "}
            {language === "de" ? "ICH TUE" : <>I<span className="do-h2"> DO</span></>}
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in" onMouseLeave={() => setActive(null)}>
          <div className="what-border2" aria-hidden="true">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {[config.skills.develop, config.skills.design].map((skill, index) => (
            <article
              className={`what-content ${active === index ? "what-content-active" : ""}`}
              key={skill.title}
              onPointerEnter={(e) => { if(e.pointerType === "mouse") setActive(index); }}
            >
              <div className="what-border1" aria-hidden="true">
                <svg height="100%">
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner" aria-hidden="true" />
              <div className="what-content-in">
                <h3>
                  <button
                    className="what-toggle"
                    aria-expanded={active === index}
                    aria-controls={`skill-detail-${index}`}
                                        onClick={() => setActive(active === index ? null : index)}
                  >
                    {skill.title}
                    <span className="what-arrow" aria-hidden="true" />
                  </button>
                </h3>
                <h4>{language === "de" ? ["Firmware, Elektronik & Flugsysteme", "Flugdynamik, Simulation & Regelung"][index] : skill.description}</h4>
                <AnimatePresence initial={false}>
                  {active === index && (
                    <motion.div
                      key="detail"
                      className="what-details"
                      id={`skill-detail-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.36,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ overflow: "hidden" }}
                    >
                      <p>{language === "de" ? ["Ich entwickle STM32-Firmware, entwerfe Leistungselektronik und baue Flug- und Robotersysteme.", "Ich untersuche Bodeneffekt, Drohnenabstürze und passive Autorotation und vergleiche Modelle in Simulationen."][index] : skill.details}</p>
                      <h5>{language === "de" ? "Kenntnisse & Werkzeuge" : "Skillset & tools"}</h5>
                      <div className="what-content-flex">
                        {skill.tools.map((tool) => (
                          <span className="what-tags" key={tool}>
                            {tool}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
