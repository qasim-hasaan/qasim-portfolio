import Link from "next/link";
import { profile } from "@/content/profile";
import { Clock } from "./Clock";
import { Nav } from "./Nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        {profile.name}
      </Link>
      <p className="header-meta mono">
        <span className="role">{profile.role}</span>
        <span>
          Bangkok <Clock />
        </span>
      </p>
      <Nav />
    </header>
  );
}
