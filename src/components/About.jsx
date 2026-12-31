import { GraduationCap, BriefcaseBusiness } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section section-wrap" id="about">
      <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>A little about <span className="accent">me.</span></h2></div>
      <div className="about-grid">
        <div><p className="large-copy">{profile.about}</p><p className="body-copy">I enjoy learning new technologies, collaborating with teams and solving real-world problems through software.</p></div>
        <div className="info-stack">
          <div className="info-card"><span className="info-icon"><BriefcaseBusiness /></span><div><small>EXPERIENCE</small><strong>Nearly 2 years</strong><span>Software development</span></div></div>
          <div className="info-card"><span className="info-icon"><GraduationCap /></span><div><small>EDUCATION</small><strong>{profile.education}</strong><span>Computer Applications</span></div></div>
        </div>
      </div>
    </section>
  );
}