import { useState } from "react";
import { profile } from "../data";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [note, setNote] = useState("");

  const keyReady =
    profile.web3formsAccessKey && profile.web3formsAccessKey !== "YOUR_ACCESS_KEY_HERE";

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    // Fallback if no Web3Forms key is configured yet: open the visitor's mail app.
    if (!keyReady) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    setNote("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey,
          subject: `Portfolio inquiry from ${data.get("name")}`,
          from_name: data.get("name"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck"), // honeypot
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        setNote("Thanks! Your message has been sent — I'll get back to you soon.");
        form.reset();
      } else {
        setStatus("error");
        setNote(result.message || "Something went wrong. Please email me directly.");
      }
    } catch {
      setStatus("error");
      setNote("Network error. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Get in touch</span>
          <h2 className="section-title">Let&rsquo;s talk about your next app</h2>
          <p className="section-lead">
            Whether it&rsquo;s a new React app, a responsive UI, or scaling an existing product — drop a message.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__aside reveal">
            <p>Open to full-time roles and freelance frontend projects. I usually reply within a day.</p>
            <div className="contact__links">
              <a className="contact-link" href={`mailto:${profile.email}`}>
                <i className="fa-solid fa-envelope"></i>
                <span><small>Email</small>{profile.email}</span>
              </a>
              <a className="contact-link" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <i className="fa-solid fa-phone"></i>
                <span><small>Phone</small>{profile.phone}</span>
              </a>
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <i className="fa-brands fa-linkedin-in"></i>
                <span><small>LinkedIn</small>Connect with me</span>
              </a>
              <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
                <i className="fa-brands fa-github"></i>
                <span><small>GitHub</small>See my code</span>
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={onSubmit}>
            {/* Honeypot field — hidden from humans, catches bots */}
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
              tabIndex="-1"
              autoComplete="off"
            />
            <div className="row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" placeholder="Jane Doe" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@company.com" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about the role or project…" required></textarea>
            </div>
            <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
              <i className={`fa-solid ${status === "sending" ? "fa-spinner fa-spin" : "fa-paper-plane"}`}></i>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            {note && (
              <p className={`form-note form-note--${status}`} role="status">
                <i className={`fa-solid ${status === "success" ? "fa-circle-check" : "fa-circle-exclamation"}`}></i>
                {note}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
