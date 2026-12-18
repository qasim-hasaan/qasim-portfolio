import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section page-top">
      <h1 className="page-title">
        Nothing <em>here.</em>
      </h1>
      <p className="page-lede">
        This page doesn’t exist. <Link className="text-link" href="/">Back to the start</Link>.
      </p>
    </section>
  );
}
