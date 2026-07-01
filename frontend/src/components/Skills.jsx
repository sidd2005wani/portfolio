import useReveal from "../hooks/useReveal";
import { skills } from "../data/portfolioData";

export default function Skills() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">Tech Stack</p>
          <h2 className="gradient-heading">What I build with</h2>
          <p className="lead">
            A MERN-leaning toolkit, sharpened daily with problem solving on LeetCode.
          </p>
        </div>

        <div className="skills__grid reveal-stagger" ref={gridRef}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass-card skills__card">
              <h3>{category}</h3>
              <div className="skills__badges">
                {items.map((item) => (
                  <span key={item} className="badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
