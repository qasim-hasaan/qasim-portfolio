import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, recognition, skills } from "@/content/profile";
import { getProject } from "@/content/projects";

export const metadata: Metadata = {
  title: "Info",
  description: "About Qasim Hasaan: Information Technology at Siam University, experience, skills, recognition and internship availability.",
  alternates: { canonical: "/info" },
};

export default function Info() {
  return (
    <div className="info">
      <header className="section page-top">
        <p className="mono label">Info</p>
        <h1 className="page-title">
          A little more, <em>but not everything.</em>
        </h1>
      </header>

      <section className="section info-intro" aria-label="Introduction">
        <figure className="portrait print-static">
          <Image
            src="/info/qasim-portrait.webp"
            alt="Qasim Hasaan, studio portrait in a black suit and shirt"
            width={1000}
            height={1327}
            sizes="(max-width: 900px) 80vw, 30vw"
            priority
          />
          <figcaption className="mono">Qasim — studio portrait</figcaption>
        </figure>
        <div className="info-copy">
          <p data-reveal>
            I’m Qasim (Qasim Ahmad Hasaan in full). I’m studying for a BSc in Information Technology at Siam University in
            Bangkok, going into my fourth year.
          </p>
          <p data-reveal>
            Most of what I learn starts with something I’m curious about. Sometimes that becomes a website, sometimes an
            application, and sometimes a project that takes longer than I expected.
          </p>
          <p data-reveal>
            I’m interested in how things work, how they look, and how people experience them. Outside university I like
            photography, travelling and seeing things from other perspectives.
          </p>
          <p data-reveal>Right now I’m looking for a place to apply what I’ve learned to practical IT work.</p>
        </div>
      </section>

      <section className="section info-block" aria-labelledby="edu">
        <h2 id="edu" className="mono label">Education</h2>
        <ul className="rows">
          {education.map((e) => (
            <li key={e.title} data-reveal>
              <span className="row-title">{e.title}</span>
              <span>{e.place}</span>
              <span className="mono">{e.period}</span>
              <span className="dim">{e.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section info-block" aria-labelledby="exp">
        <h2 id="exp" className="mono label">Experience & involvement</h2>
        <ul className="rows">
          {experience.map((e) => (
            <li key={e.title} data-reveal>
              <span className="row-title">{e.title}</span>
              <span>{e.place}</span>
              <span className="mono">{e.period}</span>
              <span className="dim">{e.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section info-block" aria-labelledby="cap">
        <h2 id="cap" className="mono label">Capabilities</h2>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skill-group" data-reveal>
              <h3>{g.group}</h3>
              <p className="mono dim">{g.note}</p>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    {s.projects && (
                      <span className="skill-links mono">
                        {s.projects.map((slug) => (
                          <Link key={slug} href={`/work/${slug}`}>
                            {getProject(slug)?.title}
                          </Link>
                        ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section info-block" aria-labelledby="rec">
        <h2 id="rec" className="mono label">Recognition</h2>
        <ul className="rows recognition">
          {recognition.map((r) => (
            <li key={r.title + r.detail} data-reveal>
              <span className="row-title">
                {r.detail}
                <em className="dim"> — {r.title}</em>
              </span>
              <span>{r.issuer}</span>
              <span className="mono">{r.year}</span>
              <span className="mono dim">{r.category}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
