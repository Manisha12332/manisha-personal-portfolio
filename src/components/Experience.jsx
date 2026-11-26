import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Professional experience</span>
          <h2 className="section-title">Shipping across teams & domains</h2>
          <p className="section-lead">
            Building scalable, responsive web applications with React.js and modern frontend tooling.
          </p>
        </div>

        <div className="timeline">
          {experience.map((x) => (
            <div className="tl-item reveal" key={x.company + x.period}>
              <div className="tl-item__period">{x.period}</div>
              <h3 className="tl-item__role">{x.role}</h3>
              <div className="tl-item__company">
                {x.company} <span className="loc">· {x.location}</span>
              </div>
              <p className="tl-item__desc">{x.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
