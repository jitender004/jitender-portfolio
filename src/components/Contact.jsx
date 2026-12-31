import { ArrowUpRight, Mail, MapPin, Linkedin, Github } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Contact() {
  return (
    <section className="section section-wrap contact-section" id="contact">
      <div className="section-heading"><span className="section-index">05 / GET IN TOUCH</span><h2>Have a project in <span className="accent">mind?</span></h2></div>
      <div className="contact-panel"><div><p className="large-copy">I'm open to discussing full-stack development opportunities and interesting projects.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Portfolio%20enquiry`}>Send me an email <ArrowUpRight size={17} /></a></div>
        <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={18} /><span><small>EMAIL</small>{profile.email}</span></a><div><MapPin size={18} /><span><small>LOCATION</small>{profile.location}</span></div><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LINKEDIN</small>Connect with me</span></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GITHUB</small>View my repositories</span></a></div>
      </div>
    </section>
  );
}