import "./projects.css";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
function Projects() {
  const ref = useScrollAnimation()
  const projectList = [
    {
      title: "Portfolio Website",
      description: "A modern personal portfolio built using React.",
      tech: ["React", "CSS"],
      link: "#"
    },
    {
      title: "MERN Blog App",
      description: "Full-stack blog application with authentication.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      link: "#"
    },
    {
      title: "Weather App",
      description: "Live weather updates using public API.",
      tech: ["JavaScript", "API", "CSS"],
      link: "#"
    }
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="projects-grid scroll-fade" ref={ref}>
        {projectList.map((project, index) => (
          <div className="project-card scroll-left" key={index} ref={ref}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tech-list">
              {project.tech.map((item, i) => (
                <span key={i} className="tech-item">{item}</span>
              ))}
            </div>

            <a href={project.link} className="btn" target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};


export default Projects;




