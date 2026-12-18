import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { SiteHeader } from "@/components/SiteHeader";
import { Contact } from "@/components/Contact";
import { Motion } from "@/components/Motion";
import { PageTransitions } from "@/components/PageTransitions";
import "./globals.css";
import "./motion.css";

const sans = Archivo({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap", preload: false });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap", preload: false });

// Vercel sets this at build time; locally it falls back to the dev server.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${profile.name} — IT Student & Creative Developer in Bangkok`, template: `%s — ${profile.name}` },
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: profile.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

const HEAD = `(function(){var c=document.documentElement.classList;try{if(localStorage.getItem("calm"))c.add("calm")}catch(e){}
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;c.add("motion");
try{if(location.pathname==="/"&&!sessionStorage.getItem("typed"))c.add("intro","type-intro")}catch(e){}
setTimeout(function(){if(!window.__motion)c.remove("motion","intro","type-intro")},4000)})()`;

export const viewport: Viewport = { themeColor: "#F3F1EB", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint, so nothing flashes: html.motion turns the entrance states on (not under
            reduced motion), html.intro + type-intro mark the first homepage visit of the session (typed
            name), html.calm is the saved "pause decorative motion" choice. If the app script has not
            started within 4s, motion is switched off so every element shows as written. */}
        <script dangerouslySetInnerHTML={{ __html: HEAD }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <Contact />
        <Motion />
        <PageTransitions />
      </body>
    </html>
  );
}
