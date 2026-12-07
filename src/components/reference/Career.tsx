import { useLanguage } from "@/components/language";
import { config } from "./config";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

const Career = () => {
  const { language } = useLanguage();
  const descriptions = ["Ich bin NANDA SHAPERS Ambassador und Seeed Techsmith und arbeite an Forschung und Embedded-Systemen.", "Forschung zur Schätzung des Bodeneffekts über unebenem Gelände anhand bordeigener Sensoren, veröffentlicht als Preprint.", "Drohnenfirmware für extreme Umgebungen, eine eigene BEC-Platine und autonome Drohneninfrastruktur.", "Ein Buch über MCU-Entwicklung auf Registerebene und eine Artikelserie über STM32-LL-Treiber.", "STM32-Firmware für Delibot, Beiträge zu cbgpu und Teilnahme an FTC-Robotik.", "Gründung von Safe Fire und BuildIt sowie Entwicklung und Betrieb der Forschungsplattform IESBJ."];
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          {language === "de" ? "Mein Weg" : "My career"} <span>&</span>
          <br /> {language === "de" ? "Erfahrung" : "experience"}
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                </div>
                <h3>{getDisplayYear(exp.period)}</h3>
              </div>
              <p>{language === "de" ? descriptions[index] : exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
