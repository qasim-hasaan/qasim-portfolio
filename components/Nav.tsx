"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Main navigation with the current section marked. Contact is an anchor to
// the footer, which every page has, so it works from any route.
export function Nav() {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined);
  return (
    <nav aria-label="Main">
      <ul>
        <li>
          <Link href="/work" aria-current={current("/work")}>
            Work
          </Link>
        </li>
        <li>
          <Link href="/info" aria-current={current("/info")}>
            Info
          </Link>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
