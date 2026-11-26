import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="navbar__mark">{profile.initials}</span>
            <div>
              <div>{profile.name}</div>
              <div style={{ color: "var(--muted)", fontSize: ".8rem", fontWeight: 400 }}>
                {profile.role} / {profile.tagline}
              </div>
            </div>
          </div>
          <div className="footer__socials">
            <a href={`mailto:${profile.email}`} aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} aria-label="Phone"><i className="fa-solid fa-phone"></i></a>
          </div>
        </div>
        <div className="footer__copy">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
