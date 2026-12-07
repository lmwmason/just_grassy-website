import { useLanguage } from "@/components/language";
import { config } from "./config";

const About = () => {
  const { language } = useLanguage();
  const paragraphs = language === "de" ? ["Ich bin Muwon Lee, unabhängiger Forscher und Embedded-Entwickler an der Chungbuk Science High School.", "Ich erforsche Bodeneffekt und Flugdynamik, entwickle STM32-Drohnenfirmware und baue elektronische und robotische Systeme. GES ist mein Forschungsschwerpunkt; Delibot und cbgpu sind Teamprojekte.", "Ich schreibe über hardwarenahe Entwicklung und habe ein Buch über MCU-Programmierung auf Registerebene veröffentlicht: 레지스터부터 시작하는 MCU 개발."] : config.about.paragraphs;
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{language === "de" ? "Über mich" : config.about.title}</h3>
        <p className="current-roles">{config.about.currentRoles.join(" · ")}</p>
        <div className="about-paragraphs">
          {paragraphs.map((paragraph,index)=><p className="para" key={index}>{paragraph.split(/(\s+)/).map((word,i)=>word.trim()?<span className="split-word" key={i}>{word}</span>:word)}</p>)}
        </div>
      </div>
    </div>
  );
};

export default About;
