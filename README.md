# Qasim Hasaan — Selected Works

Personal portfolio of Qasim Hasaan, Information Technology student at Siam University, Bangkok.

An editorial, mostly typographic site: an oversized name with a stack of draggable project prints, a typographic project index with a cursor-following preview, case studies with their own palette (dark for Carbon Customs, paper for StudySpot, warm for PawPal), and an Info page.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, every route prerendered), React 19, TypeScript |
| Styling | One hand-written stylesheet, `app/globals.css`; no UI library |
| Fonts | Archivo, Instrument Serif, IBM Plex Mono through `next/font` (self-hosted at build, SIL OFL) |
| Motion | CSS transitions plus a small IntersectionObserver (`components/Motion.tsx`); no animation library. Everything is visible without JS and under reduced motion |
| Images | `next/image` (AVIF/WebP, responsive sizes) |
| Hosting | Vercel |

## Run locally

Needs Node 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type checks included)
npm start          # serve the build
npm run typecheck
```

Browser checks (use an installed Microsoft Edge through `playwright-core`), against a running build:

```bash
npm run build && npx next start -p 3100
node tests/interact.mjs http://localhost:3100            # drag, next print, click, hover preview, keyboard, axe, LCP/CLS
node tests/shots.mjs http://localhost:3100 tests/shots 360,390,768,1440   # screenshots, console errors, failed requests, overflow
```

## Structure

```
app/                  routes: / (home), /work, /work/[slug], /info, sitemap, robots, icon, Open Graph image
components/           SiteHeader, Contact (footer), PrintStack, ProjectIndex, Clock, Motion
content/projects.ts   every project: copy, facts, links, screenshots, section layout
content/profile.ts    name, email, links, education, experience, skills, recognition
public/work/<slug>/   project screenshots
public/info/          portrait
tests/                browser checks
```

## Updating content

- **New project:** add an entry to `projects` in `content/projects.ts` and put its screenshots in `public/work/<slug>/`. The home index, `/work`, the case-study route, the next-project link and the sitemap pick it up. A case study is a list of sections: `text`, `list`, `images` (`wide`, `pair`, `phones`), `figures` and `flow`. Without a `cover` image the project is shown typographically.
- **New certificate or award:** add it to `recognition` in `content/profile.ts` with its image in `public/info/certificates/`. Only add what a document supports.
- **New skill:** add it to a group in `skills`; `projects` links it to case studies by slug.
- **Home prints:** the `prints` list at the top of `app/page.tsx`; the last one starts on top.

## Deploy

Pushes to `main` deploy to production through the Vercel Git integration; other branches get preview deployments. Canonical URLs, the sitemap and robots.txt use `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets at build time.

## Content and privacy

- Every claim on the site comes from Qasim's CV, certificates, his repositories or his own description. Projects are labelled for what they are (concept business, working prototype, unbuilt research).
- No CV, phone number or address is in this repository. Certificates are shown as web copies in `public/info/certificates/`, published at Qasim's request.

## Credits

- Project screenshots are of Qasim's own projects, [Carbon Customs](https://github.com/qasim-hasaan/carbon-customs) and [StudySpot](https://github.com/qasim-hasaan/StudySpot-App). Photos and 3D assets visible inside those screenshots belong to their sources, credited in each project (Carbon Customs: its `/credits` page; StudySpot: its README).
- Typefaces: Archivo (Omnibus-Type), Instrument Serif (Instrument), IBM Plex Mono (IBM), all SIL Open Font License.
