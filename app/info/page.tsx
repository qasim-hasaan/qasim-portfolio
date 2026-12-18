import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, recognition, skills } from "@/content/profile";
import { getProject } from "@/content/projects";
import { Zoomable } from "@/components/Zoomable";
import { M } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Info",
  description: "About Qasim Hasaan: Information Technology at Siam University, experience, skills, recognition and internship availability.",
  alternates: { canonical: "/info" },
};

export default function Info() {
  return (
    <div className="info">
      <header className="section page-top">
        <p className="mono label" data-reveal="wipe">
          Info
        </p>
        <h1 className="page-title" data-reveal="mask">
          <M>About</M>{" "}
          <M step={2}>
            <em>Qasim.</em>
          </M>
        </h1>
      </header>

      <section className="section grid info-intro" aria-label="Introduction">
        <figure className="info-portrait" data-reveal="print">
          <Image
            src="/info/qasim-portrait.webp"
            alt="Qasim Hasaan, studio portrait in a black suit and shirt"
            width={1000}
            height={1327}
            sizes="(max-width: 600px) 60vw, (max-width: 1023px) 34vw, 30vw"
            priority
          />
          <figcaption className="mono">Qasim — studio portrait</figcaption>
        </figure>
        <div className="info-copy" data-reveal="kids" style={{ "--delay": "200ms" } as React.CSSProperties}>
          <p className="lead">
            I’m Qasim, an Information Technology student at Siam University in Bangkok.
          </p>
          <p>
            Most of what I learn starts with something I’m curious about. Sometimes that becomes a website, sometimes an
            application, and sometimes a project that takes longer than I expected.
          </p>
          <p>
            I’m interested in how things work, how they look, and how people experience them. Outside university I like
            photography, travelling and seeing things from other perspectives.
          </p>
        </div>
      </section>

      <section className="section grid info-block" aria-labelledby="edu">
        <h2 id="edu" className="mono label" data-reveal="wipe">
          Education
        </h2>
        <ul className="rows" data-reveal="rows line-top">
          {education.map((e) => (
            <li key={e.title}>
              <span className="row-title">{e.title}</span>
              <span>{e.place}</span>
              <span className="when mono">{e.period}</span>
              <span className="note">{e.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section grid info-block" aria-labelledby="exp">
        <h2 id="exp" className="mono label" data-reveal="wipe">
          Experience
        </h2>
        <ul className="rows" data-reveal="rows line-top">
          {experience.map((e) => (
            <li key={e.title}>
              <span className="row-title">{e.title}</span>
              <span>{e.place}</span>
              <span className="when mono">{e.period}</span>
              <span className="note">{e.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section grid info-block" aria-labelledby="cap">
        <h2 id="cap" className="mono label" data-reveal="wipe">
          Capabilities
        </h2>
        <div className="skills" data-reveal="kids line-top">
          {skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h3>
                <M>{g.group}</M>
              </h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    <span className="skill-src mono">
                      {s.projects?.map((slug) => (
                        <Link key={slug} href={`/work/${slug}`} className="u-in">
                          {getProject(slug)?.title}
                          <span className="arrow-e" aria-hidden="true">
                            {" "}→
                          </span>
                        </Link>
                      ))}
                      {s.source}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section grid info-block" aria-labelledby="rec">
        <h2 id="rec" className="mono label" data-reveal="wipe">
          Recognition
        </h2>
        <ul className="rows" data-reveal="rows line-top">
          {recognition.map((r) => (
            <li key={r.detail}>
              <span className="row-title">{r.detail}</span>
              <span>
                <em>{r.title}</em>, {r.issuer}
              </span>
              <span className="when mono">{r.year}</span>
              <span className="note mono">
                <Zoomable
                  className="zoom-cert"
                  src={r.image.src}
                  alt={`${r.title}: ${r.detail}, ${r.issuer}, ${r.year}`}
                  width={r.image.width}
                  height={r.image.height}
                  caption={`${r.title} — ${r.detail}, ${r.year}`}
                  label={`View certificate: ${r.detail}`}
                >
                  <Image src={r.image.src} alt="" width={r.image.width} height={r.image.height} sizes="180px" />
                  <span>
                    View certificate{" "}
                    <span className="arrow-ne" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </Zoomable>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section grid info-block" aria-labelledby="avail">
        <h2 id="avail" className="mono label" data-reveal="wipe">
          Availability
        </h2>
        <p className="avail" data-reveal="up">
          Open to IT internships in Bangkok.{" "}
          <a className="u" href="#contact">
            Get in touch
          </a>
          .
        </p>
      </section>
    </div>
  );
}
