import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectIndex } from "@/components/ProjectIndex";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Qasim Hasaan: web platforms, an application prototype and university research.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <section className="section page-top" aria-labelledby="work-title">
      <h1 id="work-title" className="page-title">
        Selected <em>work</em>
      </h1>
      <p className="page-lede">
        Three projects, each labelled for what it is: a live platform, a working prototype and a university research
        project. Open one for the full story.
      </p>
      <ProjectIndex rows={projects} />
    </section>
  );
}
