import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Technical skills</span>
          <h2 className="section-title">Tools I use daily</h2>
          <p className="section-lead">
            Languages, frameworks, UI libraries, databases, APIs and tools I reach for on every build.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((s) => (
            <div className="skill-card reveal" key={s.title}>
              <div className="skill-card__icon">
                <i className={`${s.brand ? "fa-brands" : "fa-solid"} ${s.icon}`}></i>
              </div>
              <h3 className="skill-card__title">{s.title}</h3>
              <div className="skill-card__tags">
                {s.items.map((it) => (
                  <span className="tag" key={it}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
