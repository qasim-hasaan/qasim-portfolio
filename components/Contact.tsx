import { profile } from "@/content/profile";
import { Clock } from "./Clock";
import { CopyEmail } from "./CopyEmail";
import { MotionToggle } from "./MotionToggle";
import { M, Roll } from "./Reveal";

export function Contact() {
  const [primary, secondary] = [profile.links.slice(0, 2), profile.links.slice(2)];
  const link = (l: (typeof profile.links)[number]) => (
    <a href={l.href} target="_blank" rel="noopener noreferrer">
      <Roll>{l.label}</Roll>
      <span className="arrow-ne" aria-hidden="true">
        ↗
      </span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
  return (
    <footer id="contact" className="contact grid" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title" data-reveal="mask">
        <M>Have an internship</M>{" "}
        <M step={2}>
          <em>opportunity?</em>
        </M>
      </h2>
      <p className="contact-copy" data-reveal="up" style={{ "--delay": "260ms" } as React.CSSProperties}>
        I’m looking for an IT internship in Bangkok where I can contribute to real projects, learn from experienced
        developers and keep building my technical skills.
      </p>
      <div className="contact-email" data-reveal="kids" style={{ "--delay": "320ms" } as React.CSSProperties}>
        <a className="u email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <ul className="contact-links mono" data-reveal="kids" style={{ "--delay": "420ms" } as React.CSSProperties}>
        {primary.map((l) => (
          <li key={l.href}>{link(l)}</li>
        ))}
        {secondary.map((l) => (
          <li key={l.href} className="secondary">
            {link(l)}
          </li>
        ))}
        <li className="time">
          Bangkok&nbsp;<Clock />
        </li>
      </ul>
      <p className="colophon mono">
        <span>© 2026 {profile.name}</span>
        <MotionToggle />
        <a href="#top" className="to-top">
          Back to top{" "}
          <span className="arrow-up" aria-hidden="true">
            ↑
          </span>
        </a>
      </p>
    </footer>
  );
}
