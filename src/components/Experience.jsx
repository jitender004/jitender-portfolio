import { BriefcaseBusiness } from "lucide-react";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section section-wrap" id="experience">
      <div className="section-heading"><span className="section-index">03 / JOURNEY</span><h2>Where I've <span className="accent">worked.</span></h2></div>
      <div className="timeline">
        {experience.map((job, index) => <article className="experience-card" key={job.company}>
          <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
          <div className="experience-top"><div><h3>{job.role}</h3><p className="company-name">{job.company}</p></div><span className="period">{job.period}</span></div>
          <p className="body-copy">{job.description}</p>
          <ul>{job.highlights.map(point => <li key={point}>{point}</li>)}</ul>
        </article>)}
      </div>
    </section>
  );
}