import { profile } from "@/content/profile";
import { Clock } from "./Clock";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  const [primary, secondary] = [profile.links.slice(0, 2), profile.links.slice(2)];
  return (
    <footer id="contact" className="contact grid" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title">
        Have an internship <em>opportunity?</em>
      </h2>
      <p className="contact-copy">
        I’m looking for an IT internship in Bangkok where I can contribute to real projects, learn from experienced
        developers and keep building my technical skills.
      </p>
      <div className="contact-email">
        <a className="u" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <ul className="contact-links mono">
        {primary.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} ↗
            </a>
          </li>
        ))}
        {secondary.map((l) => (
          <li key={l.href} className="secondary">
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} ↗
            </a>
          </li>
        ))}
        <li className="time">
          Bangkok&nbsp;<Clock />
        </li>
      </ul>
      <p className="colophon mono">
        <span>© 2026 {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </p>
    </footer>
  );
}
