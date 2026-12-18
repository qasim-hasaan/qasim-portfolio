import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { projects, getProject, type Project, type Section, type Shot } from "@/content/projects";
import { Zoomable } from "@/components/Zoomable";
import { M } from "@/components/Reveal";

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

// how each image's overlay retracts, by layout: wide spreads open sideways (the dark
// theme lifts them like a showroom shutter, in motion.css), pairs open toward each
// other, phones and strips rise in a short cascade
const WIPE = { wide: "to-right", pair: ["to-right", "to-left"], phones: "to-top", strip: "to-top" } as const;

function Figure({ shot, sizes, layout, n }: { shot: Shot; sizes: string; layout: keyof typeof WIPE; n: number }) {
  const w = WIPE[layout];
  return (
    <figure style={{ "--i": n } as React.CSSProperties}>
      <Zoomable
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        caption={shot.caption}
        reveal={`image ${typeof w === "string" ? w : w[n % 2]}`}
      >
        <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes={sizes} />
      </Zoomable>
      {shot.caption && <figcaption className="mono">{shot.caption}</figcaption>}
    </figure>
  );
}

function Tech({ p }: { p: Project }) {
  return (
    <section className="cs-block grid">
      <h2 className="mono label" data-reveal="wipe">
        {p.slug === "pawpal" ? "Methods & tools" : "Technologies"}
      </h2>
      <div className="tech" data-reveal="kids line-top">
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
          <h2 className="mono label" data-reveal="wipe">
            {s.label}
          </h2>
          <div className="cs-body" data-reveal="kids">
            {s.title && (
              <p className="cs-title">
                <M>{s.title}</M>
              </p>
            )}
            {s.body.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="cs-block cs-list grid">
          <h2 className="mono label" data-reveal="wipe">
            {s.label}
          </h2>
          <dl className="cs-body" data-reveal="rows line-top">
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
          <h2 className="mono label" data-reveal="wipe">
            {s.label}
          </h2>
          <ul data-reveal="kids line-top">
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
          <h2 className="mono label" data-reveal="wipe">
            {s.label}
          </h2>
          {s.title && (
            <p className="cs-title cs-flow-title" data-reveal="mask">
              <M>{s.title}</M>
            </p>
          )}
          <ol data-reveal="flow">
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
        <div className={`cs-images cs-${s.layout} grid`}>
          {s.shots.map((shot, n) => (
            <Figure key={shot.src} shot={shot} sizes={SIZES[s.layout]} layout={s.layout} n={n} />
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
      <div className="read-progress" aria-hidden="true" />
      <header className="cs-head grid">
        <p className="cs-crumb mono label" data-reveal="wipe">
          <Link href="/work">Work</Link> / {String(i + 1).padStart(2, "0")} — {p.discipline}
        </p>
        <h1 className="cs-name" data-reveal="mask">
          <M>{p.title}</M>
        </h1>
        <p className="cs-summary" data-reveal="up" style={{ "--delay": "260ms" } as React.CSSProperties}>
          {p.summary}
        </p>
        <dl className="facts mono" data-reveal="kids line-top" style={{ "--delay": "380ms" } as React.CSSProperties}>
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
                    {l.label}{" "}
                    <span className="arrow-ne" aria-hidden="true">
                      ↗
                    </span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <figure className="cs-cover" data-vt-cover={p.slug}>
        <div className="cover-frame" data-reveal="image to-right" style={{ "--delay": "300ms" } as React.CSSProperties}>
          <Image
          src={p.cover.src}
          alt={p.cover.alt}
          width={p.cover.width}
          height={p.cover.height}
          sizes="(max-width: 1023px) 100vw, 94vw"
          priority
            style={{ viewTransitionName: `cover-${p.slug}` }}
          />
        </div>
      </figure>

      {p.sections.map((s, n) => (
        <Fragment key={n}>
          <Block s={s} />
          {n === roleAt && <Tech p={p} />}
        </Fragment>
      ))}
      {roleAt < 0 && <Tech p={p} />}

      <Link href={`/work/${next.slug}`} className="cs-next" data-reveal="line-top">
        <span className="mono label">Next project</span>
        <span className="cs-next-title">
          {next.title}{" "}
          <span className="arrow-e" aria-hidden="true">
            →
          </span>
        </span>
      </Link>
    </article>
  );
}
