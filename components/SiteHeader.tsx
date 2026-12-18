import Link from "next/link";
import { profile } from "@/content/profile";
import { Clock } from "./Clock";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        {profile.name}
      </Link>
      <p className="header-meta mono">
        <span>{profile.role}</span>
        <span className="hide-sm">
          Bangkok <Clock />
        </span>
      </p>
      <nav aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/info">Info</Link>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
