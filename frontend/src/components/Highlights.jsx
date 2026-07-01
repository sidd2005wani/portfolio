import useReveal from "../hooks/useReveal";
import { softSkills, certifications, achievements } from "../data/portfolioData";

export default function Highlights() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">Beyond the code</p>
          <h2 className="gradient-heading">Soft skills, certifications &amp; achievements</h2>
        </div>

        <div className="highlights__grid reveal-stagger" ref={gridRef}>
          <div className="glass-card highlights__card">
            <h3>Soft skills</h3>
            <ul className="check-list">
              {softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="glass-card highlights__card">
            <h3>Certifications</h3>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <span>{cert.title}</span>
                  <span className="cert-list__meta">
                    {cert.issuer} · {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card highlights__card">
            <h3>Achievements</h3>
            <ul className="check-list">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
