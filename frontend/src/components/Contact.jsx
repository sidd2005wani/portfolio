import { useState } from "react";
import useReveal from "../hooks/useReveal";
import { profile } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, LeetcodeIcon, MailIcon, PhoneIcon } from "./Icons";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const headRef = useReveal();
  const gridRef = useReveal();

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus({ state: "success", message: data.message });
      setForm(initialForm);
    } catch (err) {
      setStatus({ state: "error", message: err.message || "Could not send message. Try again." });
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <p className="eyebrow">Contact</p>
          <h2 className="gradient-heading">Let's build something</h2>
          <p className="lead">
            Have a role, project or just want to say hi? My inbox (and this public form) is always open.
          </p>
        </div>

        <div className="contact__grid reveal" ref={gridRef}>
          <div className="glass-card contact__info">
            <a href={`mailto:${profile.email}`} className="contact__row">
              <MailIcon /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="contact__row">
              <PhoneIcon /> {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact__row">
              <GithubIcon /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__row">
              <LinkedinIcon /> LinkedIn
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" className="contact__row">
              <LeetcodeIcon /> LeetCode
            </a>
          </div>

          <form className="glass-card contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} required maxLength={100} />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required maxLength={150} />
            </div>
            <div className="contact__field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" value={form.subject} onChange={handleChange} maxLength={150} placeholder="Optional" />
            </div>
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required maxLength={2000} />
            </div>

            <button type="submit" className="btn btn-glow" disabled={status.state === "loading"}>
              {status.state === "loading" ? "Sending..." : "Send message"}
            </button>

            {status.state === "success" && <p className="contact__status contact__status--ok">{status.message}</p>}
            {status.state === "error" && <p className="contact__status contact__status--error">{status.message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
