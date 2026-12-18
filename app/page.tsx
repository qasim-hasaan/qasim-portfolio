import Link from "next/link";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { PrintStack, type Print } from "@/components/PrintStack";
import { ProjectIndex } from "@/components/ProjectIndex";
import { TypewriterName } from "@/components/TypewriterName";
import { Words } from "@/components/Reveal";

// prints[0] starts on top
const prints: Print[] = [
  { href: "/info", title: "Qasim", caption: "portrait", portrait: true, image: { src: "/info/qasim-portrait.webp", width: 1000, height: 1327 } },
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "homepage", image: { src: "/work/carbon-customs/home.webp", width: 2880, height: 1800 } },
  { href: "/work/studyspot", title: "StudySpot", caption: "seat booking", image: { src: "/work/studyspot/home.webp", width: 2880, height: 1800 } },
  { href: "/work/pawpal", title: "PawPal", caption: "app mockups", image: { src: "/work/pawpal/cover.webp", width: 1600, height: 1000 } },
  { href: "/work/carbon-customs", title: "Carbon Customs", caption: "3D configurator", image: { src: "/work/carbon-customs/configurator.webp", width: 1600, height: 1000 } },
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
        <TypewriterName first="Qasim" last="Hasaan" />
        <div className="hero-foot">
          <PrintStack prints={prints} />
          <div className="hero-text">
            <p className="hero-intro" data-reveal="lines">
              <Words text="I’m Qasim, an IT student at Siam University in Bangkok. I build websites and applications, and I’m especially interested in how design decisions shape" />{" "}
              <em>
                <Words text="the way people use them." />
              </em>
            </p>
            <ul className="hero-facts mono" data-reveal="kids">
              <li>Studying Information Technology</li>
              <li>Siam University, Bangkok</li>
              <li>
                <a href="#contact">
                  <span className="avail-dot" aria-hidden="true" data-ambient />
                  <span className="avail-text">Available for internships</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <header className="section-head" data-reveal="line-bottom">
          <h2 id="work-title" className="mono label" data-reveal="wipe">
            Selected work <span className="head-count">({String(projects.length).padStart(2, "0")})</span>
          </h2>
          <Link className="mono text-link" href="/work" data-reveal="up" style={{ "--delay": "200ms" } as React.CSSProperties}>
            All work <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ProjectIndex rows={projects} />
      </section>

      <section className="section grid about" aria-labelledby="about-title">
        <h2 id="about-title" className="mono label" data-reveal="wipe">
          About
        </h2>
        {/* phrases ink in with scroll progress (motion.css); fully readable without it */}
        <p className="about-lead">
          <span className="ph" style={{ "--k": 0 } as React.CSSProperties}>Curious about</span>{" "}
          <span className="ph" style={{ "--k": 1 } as React.CSSProperties}>how things work,</span>{" "}
          <span className="ph" style={{ "--k": 2 } as React.CSSProperties}>how they look,</span>{" "}
          <em className="ph" style={{ "--k": 3 } as React.CSSProperties}>and how people experience them.</em>
        </p>
        <div className="about-body" data-reveal="kids">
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
