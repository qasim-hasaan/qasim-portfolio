import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { projects, getProject, type Project, type Section, type Shot } from "@/content/projects";
import { Zoomable } from "@/components/Zoomable";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { images: [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] },
  };
}

const SIZES = {
  wide: "(max-width: 1023px) 100vw, 94vw",
  pair: "(max-width: 1023px) 92vw, 62vw",
  phones: "(max-width: 600px) 46vw, 24vw",
  strip: "(max-width: 600px) 46vw, 22vw",
};

function Figure({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <figure>
      <Zoomable src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} caption={shot.caption}>
        <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes={sizes} />
      </Zoomable>
      {shot.caption && <figcaption className="mono">{shot.caption}</figcaption>}
    </figure>
  );
}

function Tech({ p }: { p: Project }) {
  return (
    <section className="cs-block grid">
      <h2 className="mono label">{p.slug === "pawpal" ? "Methods & tools" : "Technologies"}</h2>
      <div className="tech">
        {p.tech.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul className="mono">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Block({ s }: { s: Section }) {
  switch (s.kind) {
    case "text":
      return (
        <section className="cs-block cs-text grid">
          <h2 className="mono label">{s.label}</h2>
          <div className="cs-body">
            {s.title && <p className="cs-title">{s.title}</p>}
            {s.body.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="cs-block cs-list grid">
          <h2 className="mono label">{s.label}</h2>
          <dl className="cs-body">
            {s.items.map((it) => (
              <div key={it.term}>
                <dt>{it.term}</dt>
                <dd>{it.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "figures":
      return (
        <section className="cs-block cs-figures grid">
          <h2 className="mono label">{s.label}</h2>
          <ul>
            {s.items.map((f) => (
              <li key={f.label}>
                <span className="figure-value" aria-hidden="true">
                  {f.value}
                </span>
                <span className="figure-label">
                  <span className="visually-hidden">{Number(f.value)} </span>
                  {f.label}
                </span>
                <span className="figure-note">{f.note}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "flow":
      return (
        <section className="cs-block cs-flow grid">
          <h2 className="mono label">{s.label}</h2>
          {s.title && <p className="cs-title cs-flow-title">{s.title}</p>}
          <ol>
            {s.steps.map((st, i) => (
              <li key={st.name}>
                <span className="mono dim">{String(i + 1).padStart(2, "0")}</span>
                <strong>{st.name}</strong>
                <span>{st.detail}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "images":
      return (
        <div className={`cs-images cs-${s.layout} grid`} data-reveal>
          {s.shots.map((shot) => (
            <Figure key={shot.src} shot={shot} sizes={SIZES[s.layout]} />
          ))}
        </div>
      );
  }
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  // the technologies block follows "My role"
  const roleAt = p.sections.findIndex((s) => s.kind === "text" && s.label === "My role");

  return (
    <article className="case" data-theme={p.theme}>
      <header className="cs-head grid">
        <p className="cs-crumb mono label">
          <Link href="/work">Work</Link> / {String(i + 1).padStart(2, "0")} — {p.discipline}
        </p>
        <h1 className="cs-name">{p.title}</h1>
        <p className="cs-summary">{p.summary}</p>
        <dl className="facts mono">
          <div>
            <dt>Type</dt>
            <dd>{p.type}</dd>
          </div>
          {p.year && (
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
          )}
          {p.context && (
            <div>
              <dt>Context</dt>
              <dd>{p.context}</dd>
            </div>
          )}
          <div className="wide">
            <dt>Status</dt>
            <dd>{p.status}</dd>
          </div>
          <div className="wide">
            <dt>My role</dt>
            <dd>{p.role}</dd>
          </div>
          {p.links.length > 0 && (
            <div className="wide">
              <dt>Links</dt>
              <dd>
                {p.links.map((l) => (
                  <a key={l.href} className="u" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <figure className="cs-cover">
        <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} sizes="(max-width: 1023px) 100vw, 94vw" priority />
      </figure>

      {p.sections.map((s, n) => (
        <Fragment key={n}>
          <Block s={s} />
          {n === roleAt && <Tech p={p} />}
        </Fragment>
      ))}
      {roleAt < 0 && <Tech p={p} />}

      <Link href={`/work/${next.slug}`} className="cs-next">
        <span className="mono label">Next project</span>
        <span className="cs-next-title">{next.title} →</span>
      </Link>
    </article>
  );
}
