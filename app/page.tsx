import Link from "next/link";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { PrintStack, type Print } from "@/components/PrintStack";
import { ProjectIndex } from "@/components/ProjectIndex";

// prints[0] starts on top
const prints: Print[] = [
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "homepage", image: { src: "/work/carbon-customs/home.webp", width: 2880, height: 1800 } },
  { href: "/work/studyspot", title: "StudySpot", caption: "seat booking", image: { src: "/work/studyspot/home.webp", width: 2880, height: 1800 } },
  { href: "/work/pawpal", title: "PawPal", caption: "app mockups", image: { src: "/work/pawpal/cover.webp", width: 1600, height: 1000 } },
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "3D configurator", image: { src: "/work/carbon-customs/configurator.webp", width: 1600, height: 1000 } },
  { href: "/info", title: "Qasim", caption: "portrait", portrait: true, image: { src: "/info/qasim-portrait.webp", width: 1000, height: 1327 } },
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
          <span className="line l1">
            <span>Qasim</span>
          </span>{" "}
          <span className="line l2">
            <span>Hasaan</span>
          </span>
        </h1>
        <div className="hero-foot">
          <PrintStack prints={prints} />
          <div className="hero-text">
            <p className="hero-intro">
              I’m Qasim, an IT student at Siam University in Bangkok. I build websites and applications, and I’m
              especially interested in how design decisions shape <em>the way people use them.</em>
            </p>
            <ul className="hero-facts mono">
              <li>Studying Information Technology</li>
              <li>Siam University, Bangkok</li>
              <li>
                <a href="#contact">
                  <span className="avail-dot" aria-hidden="true" />
                  Available for internships
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <header className="section-head">
          <h2 id="work-title" className="mono label">
            Selected work ({String(projects.length).padStart(2, "0")})
          </h2>
          <Link className="mono text-link" href="/work">
            All work <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ProjectIndex rows={projects} />
      </section>

      <section className="section grid about" aria-labelledby="about-title">
        <h2 id="about-title" className="mono label">
          About
        </h2>
        <p className="about-lead" data-reveal>
          Curious about how things work, how they look, <em>and how people experience them.</em>
        </p>
        <div className="about-body" data-reveal>
          <p>
            I’m studying Information Technology at Siam University. Most of what I learn starts with that curiosity: so
            far it has led to a full-stack platform with a real-time 3D configurator, a seat-booking prototype, and
            user research for a pet-care app with a university team.
          </p>
          <p>
            Before university I prepared for the GED on my own, largely with Khan Academy, and later taught English and
            mentored GED students in Bangkok.
          </p>
          <p>
            <Link className="text-link" href="/info">
              Education, experience and skills <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
