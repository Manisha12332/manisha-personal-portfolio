import { profile, stats } from "../data";
import CountUp from "./CountUp";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__intro reveal">
            <span className="hero__status">
              <span className="dot"></span> Available for work
            </span>
            <h1 className="hero__title">
              Building <span className="text-grad">web experiences</span> that scale
            </h1>
            <p className="hero__lead">{profile.heroLead}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects"
                 onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
                <i className="fa-solid fa-layer-group"></i> View projects
              </a>
              <a className="btn btn--ghost" href={profile.resumeUrl} download="Manisha_Kumari_Resume.pdf">
                <i className="fa-solid fa-download"></i> Download CV
              </a>
            </div>
            <div className="hero__meta">
              <span><i className="fa-solid fa-location-dot"></i>{profile.location}</span>
              <span><i className="fa-brands fa-react"></i>React.js · JavaScript</span>
              <span><i className="fa-solid fa-code-branch"></i>Web Apps · E-commerce · HRMS</span>
            </div>
          </div>

          <div className="hero__side reveal">
            <div className="hero__stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <CountUp end={s.value} suffix={s.suffix} />
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="hero__card-visual">
              <i className="fa-solid fa-rocket"></i>
              <div>
                <strong>Design to Deployment</strong>
                <span>From concept to fast, responsive, shipped web apps.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
