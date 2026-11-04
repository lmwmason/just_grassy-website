import { config } from "./config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="current-roles">{config.about.currentRoles.join(" · ")}</p>
        <div className="about-paragraphs">
          {config.about.paragraphs.map((paragraph,index)=><p className="para" key={index}>{paragraph.split(/(\s+)/).map((word,i)=>word.trim()?<span className="split-word" key={i}>{word}</span>:word)}</p>)}
        </div>
      </div>
    </div>
  );
};

export default About;
