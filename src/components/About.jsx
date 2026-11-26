import { profile, quickFacts, education, certifications } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">About</span>
          <h2 className="section-title">Crafted for frontend product work</h2>
          <p className="section-lead">
            Responsive, user-focused web applications — HRMS, e-commerce and business platforms.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__text reveal">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div style={{ marginTop: "1.6rem", display: "grid", gap: ".9rem" }}>
              <span className="eyebrow">Education</span>
              {education.map((ed) => (
                <div className="fact" key={ed.degree}>
                  <i className="fa-solid fa-graduation-cap"></i>
                  <span>
                    <strong>{ed.degree}</strong><br />
                    {ed.school} · {ed.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="about__facts reveal">
            {quickFacts.map((f) => (
              <div className="fact" key={f.label}>
                <i className={`fa-solid ${f.icon}`}></i>
                <span><strong>{f.value}</strong> · {f.label}</span>
              </div>
            ))}

            <span className="eyebrow" style={{ marginTop: ".6rem" }}>Certifications</span>
            {certifications.map((c) => (
              <div className="fact" key={c}>
                <i className="fa-solid fa-certificate"></i>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
