import { useRef } from "react";
import useReveal from "../hooks/useReveal";
import { projects } from "../data/portfolioData";
import { GithubIcon } from "./Icons";

function TiltCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (card) card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <div
      ref={cardRef}
      className="glass-card project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-card__stack">
        {project.stack.map((tech) => (
          <span key={tech} className="badge">
            {tech}
          </span>
        ))}
      </div>
      <div className="project-card__links">
        <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
          <GithubIcon /> Code
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">Projects</p>
          <h2 className="gradient-heading">Things I've shipped</h2>
        </div>

        <div className="projects__grid reveal-stagger" ref={gridRef}>
          {projects.map((project) => (
            <TiltCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
