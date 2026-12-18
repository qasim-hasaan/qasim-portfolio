import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { Digits, M } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Qasim Hasaan: a full-stack platform, an application prototype and university UX research.",
  alternates: { canonical: "/work" },
};

// the overlay of each image retracts along the composition: a wide spread opens left to right,
// the offset detail of a pair rises into place, phones come up one after another
const wipe = (kind: string, n: number) => (kind === "wide" ? "to-right" : kind === "pair" ? (n ? "to-top" : "to-right") : "to-top");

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
      <h1 id="work-title" className="page-title" data-reveal="mask">
        <M>Selected</M>{" "}
        <M step={1}>
          <em>work</em>
        </M>
        <span className="count">
          (<Digits value={String(projects.length).padStart(2, "0")} />)
        </span>
      </h1>
      <div className="collection">
        {projects.map((p, i) => {
          const kind = layout(p);
          const href = `/work/${p.slug}`;
          const shared = p.feature[0].src === p.cover.src; // same image opens the case study: it travels there
          return (
            <article key={p.slug} className={`grid feature feature-${kind}`} aria-labelledby={`f-${p.slug}`}>
              <div className={`feature-media ${kind}`}>
                {p.feature.map((s, n) => (
                  <Link
                    key={s.src}
                    href={href}
                    tabIndex={-1}
                    aria-hidden="true"
                    data-reveal={`image ${wipe(kind, n)}`}
                    style={{ "--delay": `${n * 110}ms` } as React.CSSProperties}
                    {...(shared && n === 0 ? { "data-vt-cover": p.slug } : {})}
                  >
                    <Image
                      style={shared && n === 0 ? { viewTransitionName: `cover-${p.slug}` } : undefined}
                      src={s.src}
                      alt=""
                      width={s.width}
                      height={s.height}
                      sizes={kind === "wide" ? "(max-width: 1023px) 100vw, 94vw" : kind === "pair" ? "(max-width: 1023px) 100vw, 62vw" : "(max-width: 600px) 44vw, (max-width: 1023px) 22vw, 15vw"}
                      priority={i === 0 && n === 0}
                    />
                    {n === 0 && <span className="view-chip mono">View project</span>}
                  </Link>
                ))}
              </div>
              <div className="feature-text" data-reveal="kids" style={{ "--delay": "180ms" } as React.CSSProperties}>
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
