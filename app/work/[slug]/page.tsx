import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, type Section, type Shot } from "@/content/projects";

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
    openGraph: p.cover ? { images: [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] } : undefined,
  };
}

function Figure({ shot, sizes, className }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <figure className={className} data-reveal="image">
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} />
      {shot.caption && <figcaption className="mono">{shot.caption}</figcaption>}
    </figure>
  );
}

function Block({ s }: { s: Section }) {
  switch (s.kind) {
    case "text":
      return (
        <section className="cs-block cs-text">
          <h2 className="mono label">{s.label}</h2>
          <div className="cs-body">
            {s.title && <p className="cs-title" data-reveal>{s.title}</p>}
            {s.body.map((t) => (
              <p key={t.slice(0, 24)} data-reveal>{t}</p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="cs-block cs-list">
          <h2 className="mono label">{s.label}</h2>
          <dl className="cs-body">
            {s.items.map((it) => (
              <div key={it.term} data-reveal>
                <dt>{it.term}</dt>
                <dd>{it.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "figures":
      return (
        <section className="cs-block cs-figures" aria-label={s.label}>
          <h2 className="mono label">{s.label}</h2>
          <ul>
            {s.items.map((f) => (
              <li key={f.label} data-reveal>
                <span className="figure-value" aria-hidden="true">{f.value}</span>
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
        <section className="cs-block cs-flow">
          <h2 className="mono label">{s.label}</h2>
          {s.title && <p className="cs-title cs-flow-title" data-reveal>{s.title}</p>}
          <ol>
            {s.steps.map((st, i) => (
              <li key={st.name} data-reveal style={{ "--i": i } as React.CSSProperties}>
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
        <div className={`cs-images cs-${s.layout}`}>
          {s.shots.map((shot) => (
            <Figure
              key={shot.src}
              shot={shot}
              sizes={s.layout === "wide" ? "(max-width: 900px) 100vw, 92vw" : s.layout === "pair" ? "(max-width: 900px) 100vw, 46vw" : s.layout === "strip" ? "(max-width: 900px) 62vw, 22vw" : "(max-width: 900px) 46vw, 24vw"}
            />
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

  return (
    <article className={`case theme-${p.theme}`} data-theme={p.theme}>
      <header className="cs-head">
        <p className="mono label">
          <Link href="/work">Work</Link> / {String(i + 1).padStart(2, "0")} — {p.category}
        </p>
        <h1 className="cs-name">{p.title}</h1>
        <p className="cs-summary">{p.summary}</p>
        <dl className="cs-facts mono">
          <div>
            <dt>When</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt>What</dt>
            <dd>{p.type}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{p.status}</dd>
          </div>
          {p.role && (
            <div>
              <dt>My role</dt>
              <dd>{p.role}</dd>
            </div>
          )}
          <div className="cs-stack">
            <dt>Tools & methods</dt>
            <dd>{p.stack.join(", ")}</dd>
          </div>
          {p.links.length > 0 && (
            <div>
              <dt>Links</dt>
              <dd>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {p.cover && (
        <figure className="cs-cover">
          <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} sizes="(max-width: 900px) 100vw, 96vw" priority />
        </figure>
      )}

      {p.sections.map((s, n) => (
        <Block key={n} s={s} />
      ))}

      <Link href={`/work/${next.slug}`} className="cs-next">
        <span className="mono label">Next project</span>
        <span className="cs-next-title">{next.title} →</span>
      </Link>
    </article>
  );
}
