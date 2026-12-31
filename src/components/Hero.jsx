import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
        <p className="hero-kicker">Hello, I'm</p>
        <h1>{profile.name}<span className="accent">.</span><br /><span className="muted-heading">{profile.role}</span></h1>
        <p className="hero-description">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href={profile.resume} download>Download resume ↓</a>
        </div>
        <div className="social-row">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
          <span className="social-location">{profile.location}</span>
        </div>
      </div>
      <div className="hero-visual" aria-label="Developer illustration">
        <div className="visual-glow" />
        <div className="code-card">
          <div className="code-card-top"><span /><span /><span /><small>developer.js</small></div>
          <pre><code><span className="code-purple">const</span> developer = {"{"}{"\n"}  name: <span className="code-green">"{profile.name}"</span>,{"\n"}  role: <span className="code-green">"Full Stack"</span>,{"\n"}  skills: [<span className="code-green">"React"</span>,{"\n"}    <span className="code-green">"Node.js"</span>],{"\n"}  passion: <span className="code-orange">true</span>{"\n"}{"}"};{"\n\n"}<span className="code-purple">export default</span> developer;</code></pre>
        </div>
        <div className="floating-chip chip-one">⚛ React.js</div>
        <div className="floating-chip chip-two">⌘ Node.js</div>
        <div className="floating-chip chip-three">✦ Building for the web</div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}