import Link from "next/link";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { PrintStack, type Print } from "@/components/PrintStack";
import { ProjectIndex } from "@/components/ProjectIndex";

const prints: Print[] = [
  { href: "/info", title: "Qasim", caption: "studio portrait", image: { src: "/info/qasim-portrait.webp", alt: "", width: 1000, height: 1327 } },
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "3D configurator", image: { src: "/work/carbon-customs/configurator.webp", alt: "", width: 1600, height: 1000 } },
  { href: "/work/pawpal", title: "PawPal", caption: "app mockups", image: { src: "/work/pawpal/cover.webp", alt: "", width: 1600, height: 1000 } },
  { href: "/work/studyspot", title: "StudySpot", caption: "seat booking", image: { src: "/work/studyspot/home.webp", alt: "", width: 1600, height: 1000 } },
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "homepage", image: { src: "/work/carbon-customs/home.webp", alt: "", width: 1600, height: 1000 } },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: "Information Technology student",
  affiliation: { "@type": "CollegeOrUniversity", name: "Siam University" },
  address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
  sameAs: profile.links.map((l) => l.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero" aria-labelledby="hero-name">
        <h1 id="hero-name" className="hero-name">
          <span className="line"><span>Qasim</span></span>
          <span className="line line-2"><span>Hasaan</span></span>
        </h1>
        <PrintStack prints={prints} />
        <div className="hero-foot">
          <p className="hero-intro">
            I’m Qasim, an Information Technology student in Bangkok. I build websites, explore software development, and
            occasionally get carried away <em>with the details.</em>
          </p>
          <ul className="hero-facts mono">
            <li>Studying IT at Siam University</li>
            <li>Based in Bangkok, Thailand</li>
            <li>
              <a href="#contact">Open to internships ↓</a>
            </li>
          </ul>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <header className="section-head">
          <h2 id="work-title" className="mono label">
            Selected work <span className="dim">({String(projects.length).padStart(2, "0")})</span>
          </h2>
          <Link className="mono label" href="/work">
            All work →
          </Link>
        </header>
        <ProjectIndex rows={projects} />
      </section>

      <section className="section statement" aria-label="About">
        <p data-reveal>
          Curious about how things work, how they look, <em>and how people experience them.</em>
        </p>
        <Link className="mono text-link" href="/info" data-reveal>
          More about me, education and recognition →
        </Link>
      </section>
    </>
  );
}
