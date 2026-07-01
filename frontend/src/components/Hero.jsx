import DeveloperAnimation from "./DeveloperAnimation";
import { profile } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, LeetcodeIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy reveal is-visible">
          <p className="eyebrow">Frontend Developer · Open to opportunities</p>
          <h1 className="hero__title">
            Hi, I'm <span className="gradient-heading hero__name">{profile.name}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-glow">
              View Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>

          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <LeetcodeIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className="hero__art reveal is-visible">
          <DeveloperAnimation />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <span />
      </a>
    </section>
  );
}
