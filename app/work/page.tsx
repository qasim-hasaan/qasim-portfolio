import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Qasim Hasaan: a full-stack platform, an application prototype and university UX research.",
  alternates: { canonical: "/work" },
};

// one composition per kind of material: a single wide screenshot, a pair of interface details, or a row of phones
const layout = (p: Project) => (p.feature.length === 1 ? "wide" : p.feature[0].height > p.feature[0].width ? "phones" : "pair");

function Facts({ p }: { p: Project }) {
  return (
    <dl className="facts mono">
      <div>
        <dt>Type</dt>
        <dd>{p.type}</dd>
      </div>
      <div>
        <dt>{p.year ? "Year" : "Context"}</dt>
        <dd>{p.year ?? p.context}</dd>
      </div>
      <div className="wide">
        <dt>Status</dt>
        <dd>{p.status}</dd>
      </div>
      <div className="wide">
        <dt>Role</dt>
        <dd>{p.role}</dd>
      </div>
    </dl>
  );
}

export default function Work() {
  return (
    <section className="section page-top" aria-labelledby="work-title">
      <h1 id="work-title" className="page-title">
        Selected <em>work</em>
        <span className="count">({String(projects.length).padStart(2, "0")})</span>
      </h1>
      <div className="collection">
        {projects.map((p, i) => {
          const kind = layout(p);
          const href = `/work/${p.slug}`;
          return (
            <article key={p.slug} className={`grid feature feature-${kind}`} aria-labelledby={`f-${p.slug}`}>
              <div className={`feature-media ${kind}`}>
                {p.feature.map((s, n) => (
                  <Link key={s.src} href={href} tabIndex={-1} aria-hidden="true">
                    <Image
                      src={s.src}
                      alt=""
                      width={s.width}
                      height={s.height}
                      sizes={kind === "wide" ? "(max-width: 1023px) 100vw, 94vw" : kind === "pair" ? "(max-width: 1023px) 100vw, 62vw" : "(max-width: 600px) 44vw, (max-width: 1023px) 22vw, 15vw"}
                      priority={i === 0 && n === 0}
                    />
                  </Link>
                ))}
              </div>
              <div className="feature-text">
                <p className="feature-no mono">
                  {String(i + 1).padStart(2, "0")} — {p.discipline}
                </p>
                <h2 id={`f-${p.slug}`} className="feature-title">
                  <Link href={href}>{p.title}</Link>
                </h2>
                <p className="feature-summary">{p.summary}</p>
                <p>
                  <Link className="text-link" href={href}>
                    Read the case study<span className="visually-hidden">: {p.title}</span> <span aria-hidden="true">→</span>
                  </Link>
                </p>
                <Facts p={p} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
