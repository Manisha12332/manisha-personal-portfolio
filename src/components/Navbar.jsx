import { useEffect, useState } from "react";
import { profile, navLinks } from "../data";

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container">
        <nav className="navbar__inner">
          <a className="navbar__brand" href="#home" onClick={(e) => go(e, "home")}>
            <span className="navbar__mark">{profile.initials}</span>
            <span className="navbar__brand-text">
              <span className="navbar__name">{profile.name}</span>
              <span className="navbar__role">{profile.role} / {profile.tagline}</span>
            </span>
          </a>

          <div className={`navbar__menu${open ? " is-open" : ""}`}>
            <div className="navbar__links">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className={`navbar__link${active === l.id ? " is-active" : ""}`}
                  onClick={(e) => go(e, l.id)}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <a className="navbar__cta" href={profile.resumeUrl} download="Manisha_Kumari_Resume.pdf">
              Download CV
            </a>
          </div>

          <button
            className={`navbar__toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </nav>
      </div>
      {open && <button className="navbar__backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
