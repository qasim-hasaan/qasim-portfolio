// All project copy lives here. Add a project by appending to `projects`;
// the index, case-study route, sitemap and home print stack pick it up.

export type Shot = { src: string; alt: string; width: number; height: number; caption?: string };

export type Section =
  | { kind: "text"; label: string; title?: string; body: string[] }
  | { kind: "list"; label: string; title?: string; items: { term: string; text: string }[] }
  | { kind: "images"; layout: "wide" | "pair" | "phones"; shots: Shot[] }
  | { kind: "figures"; label: string; items: { value: string; label: string; note: string }[] }
  | { kind: "flow"; label: string; title?: string; steps: { name: string; detail: string }[] };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  type: string; // honest classification: concept, prototype, team project...
  status: string;
  summary: string;
  theme: "dark" | "paper" | "warm";
  stack: string[];
  links: { label: string; href: string }[];
  cover?: Shot; // projects without real imagery stay typographic
  sections: Section[];
};

const cc = (name: string, alt: string, caption?: string): Shot => ({
  src: `/work/carbon-customs/${name}.webp`,
  alt,
  caption,
  ...(name.endsWith("-m") ? { width: 600, height: 1298 } : { width: 1600, height: 1000 }),
});
const ss = (name: string, alt: string, caption?: string): Shot => ({
  src: `/work/studyspot/${name}.webp`,
  alt,
  caption,
  ...(name.endsWith("-m") ? { width: 600, height: 1298 } : { width: 1600, height: 1000 }),
});

export const projects: Project[] = [
  {
    slug: "carbon-customs",
    title: "Carbon Customs",
    category: "Creative development",
    year: "2026",
    type: "Personal project · concept business",
    status: "Live, deployed from GitHub",
    summary:
      "A showroom, workshop booking and staff platform for an invented automotive business, with a real-time 3D configurator and a working backend.",
    theme: "dark",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "three.js", "GSAP", "Postgres (Neon)", "Vercel Functions", "Vercel Blob", "zod", "Playwright"],
    links: [
      { label: "Live site", href: "https://carbon-customs-iota.vercel.app" },
      { label: "Repository", href: "https://github.com/qasim-hasaan/carbon-customs" },
    ],
    cover: cc("home", "Carbon Customs homepage: a real-time render of a red Ferrari 458 behind the headline Engineered Obsession"),
    sections: [
      {
        kind: "text",
        label: "Overview",
        title: "The business is fictional. The platform is not.",
        body: [
          "Carbon Customs is a concept vehicle showroom and workshop. The company, its people and its prices are invented, and the site says so. What sits behind the pages is real: inquiries, service bookings and custom-build requests are validated, stored in Postgres and handled by staff in a protected admin.",
          "It covers both sides of web development: a cinematic, image-led front end, and the less visible work of data, permissions and tests behind it.",
        ],
      },
      { kind: "images", layout: "wide", shots: [cc("configurator", "Customization studio: the 3D Ferrari 458 with exterior colour, paint finish and carbon-fibre part options", "Studio — real-time 3D configurator: paint, finish, wheels, interior")] },
      {
        kind: "list",
        label: "What is built",
        items: [
          { term: "Showroom", text: "Search, filters, sort and paging run on the server. Vehicle pages with gallery and the 3D configurator." },
          { term: "Booking", text: "Pick services, see free times per day, request a slot. The request holds a bay and stays pending until staff confirm it." },
          { term: "Custom builds", text: "Categories, budget, target date and up to five reference photos, resized in the browser before upload." },
          { term: "Staff admin", text: "Bookings, inquiries, quotes, customers, inventory, opening hours, staff, email outbox and an audit log." },
          { term: "Roles", text: "Super administrator, administrator, sales and workshop. The server checks the permission on every request and scopes what sales and workshop staff can see." },
        ],
      },
      { kind: "images", layout: "pair", shots: [cc("showroom", "Showroom page headed The Collection, with a spotlighted Lamborghini Huracán", "Showroom"), cc("book", "Book a service: a checklist of workshop services with descriptions", "Booking")] },
      {
        kind: "flow",
        label: "Architecture",
        title: "One function, one database, no servers to look after.",
        steps: [
          { name: "Browser", detail: "React SPA, routes lazy-loaded; three.js only loads when the visitor asks for 3D" },
          { name: "/api", detail: "A single Vercel Function routes every request; zod validates bodies and drops unknown keys" },
          { name: "Postgres", detail: "Neon over HTTP, parameterised SQL only, plain SQL migrations applied at build" },
          { name: "Files & mail", detail: "Private Vercel Blob served through the API; email queued in an outbox table" },
        ],
      },
      {
        kind: "list",
        label: "Problems worth solving",
        items: [
          { term: "A model without UVs", text: "The car model had no usable texture coordinates, so carbon fibre and leather are projected onto it in the shader (triplanar mapping). It also had no brake calipers; those are generated in code." },
          { term: "Weight", text: "three.js and the model are about 700 KB. The page shows a rendered poster first and only loads the viewer after a click, keeping it off the initial bundle." },
          { term: "Local development", text: "No environment variables needed: the same API runs locally against PGlite, Postgres compiled to WebAssembly, and the tests use it in memory." },
          { term: "Honesty", text: "Every form says the business is a concept and nothing is sold. Sample inventory is labelled, external photos are credited on a credits page." },
        ],
      },
      { kind: "images", layout: "phones", shots: [cc("home-m", "Carbon Customs homepage on a phone"), cc("showroom-m", "Carbon Customs showroom on a phone")] },
      {
        kind: "text",
        label: "How it was made",
        body: [
          "I built Carbon Customs with Claude Code as an AI pair programmer. The repository's CLAUDE.md is the working brief: content rules, design tokens, image and motion conventions, and the commands that must pass before a change is done.",
          "It is checked by type checks, linting, logic and API tests on an in-memory database, and browser tests with axe accessibility checks on every route. GitHub Actions runs them on every pull request.",
        ],
      },
      { kind: "images", layout: "wide", shots: [cc("workshop", "Workshop page with a large headline beside a photo of service bays", "Workshop — editorial layout with credited photography")] },
    ],
  },
  {
    slug: "studyspot",
    title: "StudySpot",
    category: "Application development",
    year: "2026",
    type: "Working prototype",
    status: "Live in demo mode",
    summary:
      "Find a free study seat on campus before walking there, and book it. Live seat counts, 90-minute bookings with a QR pass, and a staff portal.",
    theme: "paper",
    stack: ["HTML", "CSS", "JavaScript modules", "Vite", "Supabase", "Postgres + RLS", "Realtime", "node:test"],
    links: [
      { label: "Live demo", href: "https://studyspot-app-seven.vercel.app" },
      { label: "Repository", href: "https://github.com/qasim-hasaan/StudySpot-App" },
    ],
    cover: ss("home", "StudySpot homepage: the headline Find a seat before you leave the lecture hall, a search box and a live campus map of open seats"),
    sections: [
      {
        kind: "text",
        label: "The problem",
        title: "Walking from library to library, looking for a desk.",
        body: [
          "At busy times students wander between study spaces hoping one has room, and the people who run those spaces have no simple way to say “we’re full” or “the atrium has space”.",
          "StudySpot puts a live open-seat count on every space, lets students book a seat ahead, and gives staff a quick way to keep the numbers honest. It was built against user stories on a Trello board: accounts, search, staff seat updates, then booking and the staff portal.",
        ],
      },
      { kind: "images", layout: "pair", shots: [ss("home-2", "Study spaces list with type, open seats, Wi-Fi and outlet filters and cards with seat plans", "Filters, sort and seat plans"), ss("space", "A space page with photo and the Book a seat panel with day and time choices", "Day and 90-minute slot picker")] },
      {
        kind: "flow",
        label: "Booking flow",
        steps: [
          { name: "Find", detail: "Open a space from the map, the list or a shared link" },
          { name: "Pick", detail: "Today or the next two days, one free 90-minute slot; full and started slots are blocked" },
          { name: "Confirm", detail: "Log in if needed; a pass with QR code and booking code appears under My bookings" },
          { name: "Arrive", detail: "Show the code at the desk within 15 minutes; cancel any time before the start" },
        ],
      },
      {
        kind: "list",
        label: "Technical notes",
        items: [
          { term: "No framework", text: "Plain HTML, CSS and JavaScript modules, one script per page, built by Vite as a multi-page site." },
          { term: "Security in the database", text: "Every sign-up is a student. Supabase row-level security refuses student writes to seat counts and spaces; only SQL can make an account staff." },
          { term: "Live counts", text: "Seat changes reach open pages through Supabase Realtime." },
          { term: "Tested logic", text: "Filtering, sorting, opening hours, slots and bookings are pure functions covered by 11 node:test tests, run in CI with the build." },
          { term: "Headers", text: "A strict Content-Security-Policy and anti-framing headers on Vercel." },
        ],
      },
      { kind: "images", layout: "phones", shots: [ss("home-m", "StudySpot homepage on a phone"), ss("space-m", "A StudySpot space page on a phone")] },
      {
        kind: "text",
        label: "Status",
        title: "A prototype, described as one.",
        body: [
          "The live site runs in demo mode: the bookings tables have not been set up on its database, so bookings stay in that browser and slot availability is simulated. The campuses, spaces and hours are made up, and seat counts are entered by staff rather than measured by sensors.",
          "The next step is running the bookings migration on the live database, so passes and staff changes are shared between users.",
        ],
      },
      { kind: "images", layout: "wide", shots: [ss("space-2", "Space details: live seats, today's hours, noise level, facilities and directions beside the booking panel", "Live seats, hours, noise, facilities and directions")] },
    ],
  },
  {
    slug: "pawpal",
    title: "PawPal",
    category: "Product research & UX",
    year: "Siam University",
    type: "University team project · concept",
    status: "Research and planning; not built",
    summary:
      "A pet health and wellbeing app, researched and planned by a six-person university team. Surveys, interviews and personas before any screen.",
    theme: "warm",
    stack: ["User research", "Surveys", "Interviews", "Personas", "Information architecture"],
    links: [],
    sections: [
      {
        kind: "text",
        label: "The problem",
        title: "Looking after a pet’s health, in one place.",
        body: [
          "PawPal is a concept for managing a pet’s health, wellbeing and everyday care. The team set out to understand what owners and professionals need before deciding what an app should do.",
        ],
      },
      {
        kind: "figures",
        label: "Research",
        items: [
          { value: "06", label: "Team members", note: "A six-person university project team" },
          { value: "04", label: "Surveys", note: "Four surveys into pet-care requirements" },
          { value: "03", label: "Interviews", note: "Three interviews with professionals" },
        ],
      },
      {
        kind: "list",
        label: "Approach",
        items: [
          { term: "Requirements", text: "Research into pet-care requirements: what managing a pet’s health and wellbeing needs to cover." },
          { term: "Personas", text: "User personas developed from the research, explored through two ownership scenarios: a cat and a husky." },
          { term: "Planned screens", text: "Login, Home, Pets, Medical and Profile: the structure the research pointed to. They were planned, not built." },
        ],
      },
      {
        kind: "text",
        label: "Why it is here",
        body: [
          "PawPal has no code and no deployed app. It is here as research and planning done as a team: questions first, screens second.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
