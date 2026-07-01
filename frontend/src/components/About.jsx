import useReveal from "../hooks/useReveal";
import { profile, education } from "../data/portfolioData";

export default function About() {
  const headRef = useReveal();
  const summaryRef = useReveal();
  const listRef = useReveal();

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">About</p>
          <h2 className="gradient-heading">Who I am</h2>
        </div>

        <div className="about__grid">
          <div className="glass-card about__summary reveal" ref={summaryRef}>
            <p>{profile.summary}</p>
          </div>

          <div className="about__education">
            <h3 className="about__sub-heading">Education</h3>
            <ul className="timeline reveal-stagger" ref={listRef}>
              {education.map((item) => (
                <li key={item.school} className="timeline__item glass-card">
                  <span className="timeline__period">{item.period}</span>
                  <h4>{item.school}</h4>
                  <p>{item.degree}</p>
                  <span className="timeline__detail">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
