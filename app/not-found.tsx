import Link from "next/link";
import { M } from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="section page-top">
      <h1 className="page-title" data-reveal="mask">
        <M>Nothing</M>{" "}
        <M step={2}>
          <em>here.</em>
        </M>
      </h1>
      <p className="page-lede" data-reveal="up" style={{ "--delay": "250ms" } as React.CSSProperties}>
        This page doesn’t exist. <Link className="text-link" href="/">Back to the start</Link>.
      </p>
    </section>
  );
}
