import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section className="section section-wrap" id="projects">
      <div className="section-heading"><span className="section-index">04 / SELECTED WORK</span><h2>Things I've <span className="accent">built.</span></h2><p className="body-copy">A selection of products and features I've contributed to.</p></div>
      <div className="projects-grid">
        {projects.map((project, index) => <article className="project-card" key={project.name}>
          <div className={`project-art art-${index + 1}`}><span>0{index + 1}</span><div className="project-art-symbol">{index === 0 ? "✈" : index === 1 ? "＋" : "▦"}</div><span className="project-type">{project.type}</span></div>
          <div className="project-content"><h3>{project.name}</h3><p className="body-copy">{project.description}</p><div className="tag-list">{project.stack.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
            <div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source</a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live website <ArrowUpRight size={16} /></a>}</div>
          </div>
        </article>)}
      </div>
    </section>
  );
}