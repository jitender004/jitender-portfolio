import { Code2, Database, Wrench, Monitor } from "lucide-react";
import { skills } from "../data/portfolioData";

const icons = [Monitor, Code2, Database, Wrench];
export default function Skills() {
  return (
    <section className="section section-wrap" id="skills">
      <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Skills & <span className="accent">technologies.</span></h2><p className="body-copy">Tools I use to turn ideas into reliable digital experiences.</p></div>
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index] || Code2;
          return <article className="skill-card" key={group.category}><div className="skill-card-head"><span className="info-icon"><Icon /></span><h3>{group.category}</h3></div><div className="tag-list">{group.items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div></article>;
        })}
      </div>
    </section>
  );
}