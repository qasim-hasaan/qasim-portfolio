# Qasim Hasaan — Portfolio

Personal portfolio of Qasim Hasaan, Information Technology student at Siam University, Bangkok.

[Visit the portfolio](https://qasim-portfolio-seven.vercel.app) · [Browse the case studies](https://qasim-portfolio-seven.vercel.app/work)

An editorial archive: an oversized name beside a deck of photographic prints (counter, previous/next, swipe and arrow keys), a project index with a preview that stays inside the viewport, a visual Work collection, case studies with their own palette (dark for Carbon Customs, paper for StudySpot, warm for PawPal) and enlargeable screenshots, and an Info page.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, every route prerendered), React 19, TypeScript |
| Styling | One hand-written stylesheet, `app/globals.css`: tokens (palette, spacing scale, type scale, motion), a 4 / 8 / 12-column grid at 0 / 600 / 1024px, no UI library |
| Fonts | Archivo, Instrument Serif, IBM Plex Mono through `next/font` (self-hosted at build, SIL OFL) |
| Motion | CSS with one easing, `cubic-bezier(0.22, 1, 0.36, 1)`, plus a small IntersectionObserver (`components/Motion.tsx`); no animation library. Nothing is hidden without JS, and reduced motion turns movement off |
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
node tests/interact.mjs http://localhost:3100   # print stack, preview, nav, contact, copy email, viewers, history, 404, axe, LCP/CLS
node tests/shots.mjs http://localhost:3100 tests/shots 320,390,768,1280x720,1440   # screenshots, console errors, failed requests, overflow
```

## Structure

```
app/                  routes: / (home), /work, /work/[slug], /info, sitemap, robots, icon, Open Graph image
components/           SiteHeader, Nav, Contact (footer), CopyEmail, PrintStack, ProjectIndex, Zoomable (image viewer), Clock, Motion
content/projects.ts   every project: copy, facts, links, screenshots, section layout
content/profile.ts    name, email, links, education, experience, skills, recognition
public/work/<slug>/   project screenshots
public/info/          portrait and certificates
tests/                browser checks
```

## Updating content

- **New project:** add an entry to `projects` in `content/projects.ts` and put its screenshots in `public/work/<slug>/`. The home index, `/work`, the case-study route, the next-project link and the sitemap pick it up. Give `year` only when it is known; `context` names the institution or setting. `feature` picks the images for `/work` (one wide screenshot, two interface details, or phone screens). A case study is a list of sections: `text`, `list`, `images` (`wide`, `pair`, `phones`, `strip`), `figures` and `flow`; `tech` is shown after the section labelled "My role".
- **New certificate or award:** add it to `recognition` in `content/profile.ts` with its image in `public/info/certificates/`. Only add what a document supports.
- **New skill:** add it to a group in `skills`; `projects` links it to case studies by slug, otherwise `source` says where it comes from (coursework, this site).
- **Home prints:** the `prints` list at the top of `app/page.tsx`; the first one starts on top. Mark a portrait with `portrait: true`.

## Deploy

Pushes to `main` deploy to production through the Vercel Git integration; other branches get preview deployments. Canonical URLs, the sitemap and robots.txt use `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets at build time.

## Content and privacy

- Every claim on the site comes from Qasim's CV, certificates, his repositories or his own description. Where they disagree the site says less: the degree is given as "Information Technology, Siam University" because the CV and Qasim's own wording differ on the designation. Projects are labelled for what they are (concept business, working prototype, university project).
- No CV, phone number or address is in this repository. Certificates are shown as web copies in `public/info/certificates/`, published at Qasim's request.

## Credits

- Project screenshots are of Qasim's own projects, [Carbon Customs](https://github.com/qasim-hasaan/carbon-customs), [StudySpot](https://github.com/qasim-hasaan/StudySpot-App) and [PawPal](https://github.com/qasim-hasaan/PawPal). Photos and 3D assets visible inside those screenshots belong to their sources, credited in each project (Carbon Customs: its `/credits` page; StudySpot: its README; PawPal: its `ASSET_CREDITS.md`).
- Typefaces: Archivo (Omnibus-Type), Instrument Serif (Instrument), IBM Plex Mono (IBM), all SIL Open Font License.
