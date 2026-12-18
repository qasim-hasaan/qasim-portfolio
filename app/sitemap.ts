import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/info", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: base + path }));
}
