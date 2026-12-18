"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Roll } from "./Reveal";

// Main navigation with the current section marked. Contact is an anchor to
// the footer, which every page has, so it works from any route. The accent
// mark under the current item is one named element, so a page transition
// carries it from one item to the next.
export function Nav() {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined);
  const item = (href: string, label: string) => {
    const on = current(href);
    return (
      <li>
        <Link href={href} aria-current={on}>
          <Roll>{label}</Roll>
          {/* always rendered, only shown when current: the prerendered 404 can't know the path, so the
              element must not appear or disappear between server and browser */}
          <span className="nav-mark" aria-hidden="true" hidden={!on} />
        </Link>
      </li>
    );
  };
  return (
    <nav aria-label="Main">
      <ul>
        {item("/work", "Work")}
        {item("/info", "Info")}
        <li>
          <a href="#contact">
            <Roll>Contact</Roll>
          </a>
        </li>
      </ul>
    </nav>
  );
}
