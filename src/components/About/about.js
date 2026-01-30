import "./about.css";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { skills } from "./skillsData";
function About() {
  const setRef = useScrollAnimation();

  return (
    <section className="about" id="about">
      <div className="about-content scroll-fade" ref={setRef}>
        <h2>About Me</h2>
        <p className="aboutMe">
          Hi, I'm Naresh Sharma — a passionate Full Stack Developer specializing
          in React, Node.js, and modern web development.
        </p>

        <div className="about-details">
          <div className="scroll-left" ref={setRef}>
            <h2 className="skills-title">My Skills</h2>
            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div className="skill-card" key={index}>
                    <div className="icon-wrapper">
                      <Icon size={28} />
                    </div>

                    <p className="skill-name">{skill.name}</p>

                    <div className="progress-bar">
                      <span
                        className="progress-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>


                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
