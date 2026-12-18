import { profile } from "@/content/profile";
import { Clock } from "./Clock";

export function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <p className="mono label">Contact</p>
      <h2 id="contact-title" className="contact-title" data-reveal>
        Let’s see where <em>this goes.</em>
      </h2>
      <div className="contact-grid">
        <p className="contact-copy" data-reveal>
          I’m looking for internship opportunities in Bangkok where I can contribute to real projects, learn from experienced
          people and keep developing my technical skills. Any industry.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`} data-reveal>
          {profile.email}
        </a>
        <ul className="contact-links mono">
          {profile.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            </li>
          ))}
          <li>
            Bangkok, <Clock /> ICT
          </li>
        </ul>
      </div>
      <p className="colophon mono">
        <span>© 2026 {profile.name}</span>
        <span>Set in Archivo, Instrument Serif and IBM Plex Mono</span>
      </p>
    </footer>
  );
}
