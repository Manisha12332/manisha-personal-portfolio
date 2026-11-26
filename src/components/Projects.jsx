import { useMemo, useState } from "react";
import { projects } from "../data";

const FILTERS = ["All", "Web App", "E-commerce", "Website"];

// Screenshot image for a project — drop the file in /public/shots/ and set
// `image` on the project in data.js. Falls back to the icon if missing.
function shotUrl(p) {
  return p.image || null;
}

function ProjectMedia({ p }) {
  const [failed, setFailed] = useState(false);
  const src = shotUrl(p);
  return (
    <div className="project-card__media">
      <span className="project-card__cat">{p.category}</span>
      {src && !failed ? (
        <img
          className="project-card__shot"
          src={src}
          alt={`${p.title} — first page screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <i className={`fa-solid ${p.icon}`}></i>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const list = useMemo(
    () => projects.map((p) => ({ ...p, hidden: filter !== "All" && p.category !== filter })),
    [filter]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">Projects I&rsquo;ve shipped</h2>
          <p className="section-lead">
            Web applications and websites — HRMS, bidding platforms and e-commerce.
          </p>
        </div>

        <div className="projects__filters reveal">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " is-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {list.map((p) => (
            <article
              className={`project-card${p.hidden ? " is-hidden" : ""}`}
              key={p.title}
            >
              {p.link ? (
                <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
                  <ProjectMedia p={p} />
                </a>
              ) : (
                <ProjectMedia p={p} />
              )}
              <div className="project-card__body">
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-card__foot">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i> Live site
                    </a>
                  ) : (
                    <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>
                      <i className="fa-solid fa-circle-info"></i> Details
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
