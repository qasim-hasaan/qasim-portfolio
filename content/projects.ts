// All project copy lives here. Add a project by appending to `projects`;
// the home index, the work page, the case-study route and the sitemap pick it up.

export type Shot = { src: string; alt: string; width: number; height: number; caption?: string };

export type Section =
  | { kind: "text"; label: string; title?: string; body: string[] }
  | { kind: "list"; label: string; title?: string; items: { term: string; text: string }[] }
  | { kind: "images"; layout: "wide" | "pair" | "phones" | "strip"; shots: Shot[] }
  | { kind: "figures"; label: string; items: { value: string; label: string; note: string }[] }
  | { kind: "flow"; label: string; title?: string; steps: { name: string; detail: string }[] };

export type Project = {
  slug: string;
  title: string;
  discipline: string;
  type: string; // honest classification
  status: string;
  year?: string; // only when verified
  context?: string; // institution or setting
  role: string;
  summary: string; // one or two sentences, used everywhere
  theme: "dark" | "paper" | "warm";
  tech: { group: string; items: string[] }[];
  links: { label: string; href: string }[];
  cover: Shot;
  feature: Shot[]; // images for the work page
  sections: Section[];
};

const desktop = (dir: string, name: string, alt: string, caption?: string, w = 1600, h = 1000): Shot => ({
  src: `/work/${dir}/${name}.webp`,
  alt,
  caption,
  width: w,
  height: h,
});
const phone = (dir: string, name: string, alt: string, caption?: string): Shot => {
  const large = dir === "pawpal" || dir === "studyspot";
  return desktop(dir, name, alt, caption, large ? 780 : 600, large ? 1688 : 1298);
};

export const ccHome = desktop("carbon-customs", "home-studio", "Carbon Customs homepage showing a red Ferrari 458 Spider, the Engineered Obsession headline and an Enter Studio button", undefined, 1440, 900);
const ccConfig = desktop("carbon-customs", "studio-paint", "Carbon Customs studio showing the Ferrari 458 Spider in the green Verde 27 livery with ivory stripes and a 27 roundel, beside livery, paint and finish options", "The 3D studio: six livery editions, paint swatches and camera controls", 1440, 900);
export const ssHome = desktop("studyspot", "campus-map", "StudySpot homepage with a search box and a campus map showing simulated open seats in each room", undefined, 1440, 900);
const ssList = desktop("studyspot", "study-spaces", "Study spaces cards with seat plans, open-seat counts and individual update times", "Each study space shows its own seat count and update time", 1440, 900);
const ssDetail = desktop("studyspot", "room-seats", "Business School Atrium details with simulated seats, opening hours, facilities and the booking panel", "Room details and the booking panel", 1440, 900);
const ppToday = phone("pawpal", "a1-today", "Today screen: Milo's day with a vertical timeline of care tasks, the morning walk up next", "Today");
const ppWellness = phone("pawpal", "d1-wellness-overview", "Wellness overview with a 30-day weight trend and recent signals", "Wellness");
const ppBooking = phone("pawpal", "f4-appointment", "Choosing a date and time for a bath and brush appointment", "Booking");
const ppRoutine = phone("pawpal", "b5-routine", "Onboarding step three: a suggested starter routine and an option to enable gentle reminders", "Starter routine");

export const projects: Project[] = [
  {
    slug: "carbon-customs",
    title: "Carbon Customs",
    discipline: "Full-stack & creative development",
    type: "Personal project",
    status: "Live platform for a concept automotive business",
    year: "2026",
    role: "Design and development, solo, with Claude Code",
    summary:
      "A showroom and workshop platform for a concept automotive business, with a real-time Ferrari 458 configurator, service booking and a staff dashboard.",
    theme: "dark",
    tech: [
      { group: "Front end", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "three.js", "GSAP"] },
      { group: "Back end & data", items: ["Vercel Functions", "Postgres (Neon)", "Vercel Blob", "zod"] },
      { group: "Testing", items: ["node:test", "PGlite", "Playwright", "axe"] },
    ],
    links: [
      { label: "Live site", href: "https://carbon-customs-iota.vercel.app" },
      { label: "Try the 3D studio", href: "https://carbon-customs-iota.vercel.app/configurator" },
      { label: "Repository", href: "https://github.com/qasim-hasaan/carbon-customs" },
    ],
    cover: ccHome,
    feature: [ccHome],
    sections: [
      {
        kind: "text",
        label: "Objective",
        title: "The business is fictional. The platform is not.",
        body: [
          "Carbon Customs is a concept vehicle showroom and workshop. The company, its people and its prices are invented, and the site says so. What sits behind the pages is real: inquiries, service bookings and custom-build requests are validated, stored in Postgres and handled by staff in a protected admin.",
          "It covers both sides of web development: a cinematic, image-led front end, and the less visible work of data, permissions and tests behind it.",
        ],
      },
      {
        kind: "text",
        label: "My role",
        body: [
          "I built Carbon Customs on my own: design, front end, API, database, tests and deployment, working with Claude Code as an AI pair programmer. The repository’s CLAUDE.md is the working brief: content rules, design tokens, image and motion conventions, and the checks that must pass before a change is done.",
        ],
      },
      { kind: "images", layout: "wide", shots: [ccConfig] },
      {
        kind: "list",
        label: "What is built",
        items: [
          { term: "3D studio", text: "Configure the Ferrari 458 Spider’s livery, paint, carbon-fibre trim, wheels and interior. Six livery editions bring their paint and graphics in one step, and the four featured on the homepage open in the studio as chosen. Paint swatches preview each finish. Switch camera angles, toggle the lights, or open the doors and bonnet. A shareable link restores the selected finishes." },
          { term: "Showroom", text: "Browse vehicle galleries and narrow the inventory with server-side search, filters and sorting." },
          { term: "Booking", text: "Pick services, see free times per day, request a slot. The request holds a bay and stays pending until staff confirm it." },
          { term: "Custom builds", text: "Categories, budget, target date and up to five reference photos, resized in the browser before upload." },
          { term: "Staff admin", text: "Bookings, inquiries, quotes, customers, inventory, opening hours, staff, email outbox and an audit log." },
          { term: "Roles", text: "Super administrator, administrator, sales and workshop. The server checks the permission on every request and scopes what sales and workshop staff can see." },
        ],
      },
      {
        kind: "images",
        layout: "pair",
        shots: [
          desktop("carbon-customs", "showroom", "Showroom page headed The Collection, with a spotlighted Lamborghini Huracán", "Showroom"),
          desktop("carbon-customs", "book", "Book a service: a checklist of workshop services with descriptions", "Booking"),
        ],
      },
      {
        kind: "flow",
        label: "Technical implementation",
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
        label: "Challenges & solutions",
        items: [
          { term: "A model without UVs", text: "The car model had no usable texture coordinates, so carbon fibre and leather are projected onto it in the shader (triplanar mapping). Livery graphics are projected too, from a three-view atlas sampled in the body’s own coordinates, so they stay on the doors and bonnet when they open. It also had no brake calipers; those are generated in code." },
          { term: "Loading the viewer", text: "The studio shows a render first and loads the 3D viewer on request. If WebGL is unavailable or the viewer fails, the render stays visible and the interface explains the issue." },
          { term: "Local development", text: "No environment variables needed: the same API runs locally against PGlite, Postgres compiled to WebAssembly, and the tests use it in memory." },
          { term: "Honesty", text: "Every form says the business is a concept and nothing is sold. Sample inventory is labelled, external photos are credited on a credits page." },
        ],
      },
      {
        kind: "images",
        layout: "phones",
        shots: [phone("carbon-customs", "home-m", "Carbon Customs homepage on a phone", "Home on a phone"), phone("carbon-customs", "showroom-m", "Carbon Customs showroom on a phone", "Showroom on a phone")],
      },
      {
        kind: "text",
        label: "Result",
        body: [
          "The site is live and deploys from GitHub. Every pull request runs type checks, linting, logic and API tests against an in-memory database, and browser tests with axe accessibility checks on every route.",
        ],
      },
      { kind: "images", layout: "wide", shots: [desktop("carbon-customs", "workshop", "Workshop page with a large headline beside a photo of service bays", "Workshop — editorial layout with credited photography")] },
      {
        kind: "list",
        label: "What I learned",
        items: [
          { term: "Load heavy things on demand", text: "A poster and a button cost almost nothing; a 3D engine on first load costs everyone, including people who never open it." },
          { term: "Draw only when something changes", text: "The studio first redrew every frame, even standing still. Now it draws only while something moves, so an idle page leaves the graphics card alone, and the browser tests pass on build machines that have none." },
          { term: "Write the rules down", text: "Conventions written in CLAUDE.md give every AI-assisted change the same starting point." },
          { term: "Test against the real thing", text: "The API tests run on a real Postgres engine, so they exercise the same SQL the live site runs." },
        ],
      },
    ],
  },
  {
    slug: "studyspot",
    title: "StudySpot",
    discipline: "Application development",
    type: "Working prototype",
    status: "Public prototype",
    year: "2026",
    role: "Design and development, solo",
    summary:
      "A campus seat finder with a map that shows simulated availability, a 90-minute booking flow with QR passes, and tools for staff to manage spaces.",
    theme: "paper",
    tech: [
      { group: "Front end", items: ["HTML", "CSS", "JavaScript modules", "Vite"] },
      { group: "Data & accounts", items: ["Supabase Auth", "Postgres", "Row-level security", "Realtime"] },
      { group: "Other", items: ["qrcode", "node:test", "Vercel (CSP headers)"] },
    ],
    links: [
      { label: "Try StudySpot", href: "https://studyspot-app-seven.vercel.app" },
      { label: "Repository", href: "https://github.com/qasim-hasaan/StudySpot-App" },
    ],
    cover: ssHome,
    feature: [ssList, ssDetail],
    sections: [
      {
        kind: "text",
        label: "The problem",
        title: "Walking from library to library, looking for a desk.",
        body: [
          "At busy times students wander between study spaces hoping one has room, and the people who run those spaces have no simple way to say “we’re full” or “the atrium has space”.",
          "StudySpot brings availability, opening hours and booking into one view so students can compare spaces before they leave. Staff can manage seat counts and closures in the staff portal.",
        ],
      },
      {
        kind: "text",
        label: "My role",
        body: [
          "I built StudySpot on my own: the pages, the Supabase schema and security rules, the booking logic and its tests. The work was planned as user stories on a Trello board: accounts, search and staff seat updates first, then booking and the staff portal.",
        ],
      },
      { kind: "images", layout: "pair", shots: [ssList, desktop("studyspot", "room-booking", "The Business School Atrium page beside a booking panel with day and time choices", "Choose a day and a 90-minute slot", 1440, 900)] },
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
        label: "Technical implementation",
        items: [
          { term: "No framework", text: "Plain HTML, CSS and JavaScript modules, one script per page, built by Vite as a multi-page site." },
          { term: "Security in the database", text: "Every sign-up is a student. Supabase row-level security refuses student writes to seat counts and spaces; only SQL can make an account staff." },
          { term: "Simulated availability", text: "Each space changes by one seat at a time on its own schedule. The map, list, and room page use the same time-based calculation, so they agree across tabs and reloads." },
          { term: "Staff updates", text: "When the staff database is configured, Supabase Realtime delivers recorded availability changes to the site." },
          { term: "Tested logic", text: "Node tests cover filters, opening hours, bookings and the timing and capacity limits of simulated seat updates. CI runs the tests and the production build." },
          { term: "Headers", text: "A strict Content-Security-Policy and anti-framing headers on Vercel." },
        ],
      },
      { kind: "images", layout: "phones", shots: [phone("studyspot", "campus-map-mobile", "StudySpot search and the campus map on a phone", "Search and campus availability"), phone("studyspot", "room-mobile", "The Business School Atrium page on a phone", "Room page on a phone")] },
      {
        kind: "text",
        label: "Result",
        title: "What the public prototype shows",
        body: [
          "The public prototype uses fictional study spaces, opening hours and simulated availability. Bookings and QR passes are saved in the browser.",
          "The repository includes the database migration for shared bookings and staff-managed availability.",
        ],
      },
      { kind: "images", layout: "wide", shots: [ssDetail] },
      {
        kind: "list",
        label: "What I learned",
        items: [
          { term: "Put security where it can’t be skipped", text: "Hiding a button is not access control; row-level security in the database is." },
          { term: "Keep logic pure", text: "Filtering, slots and bookings as plain functions made them easy to test without a browser or a database." },
          { term: "Say what is simulated", text: "The site shows which seat counts are simulated and explains where it saves a booking before visitors confirm it." },
        ],
      },
    ],
  },
  {
    slug: "pawpal",
    title: "PawPal",
    discipline: "Product research & UX",
    type: "University team project",
    status: "Research and design concept",
    context: "Siam University",
    role: "Developer, in a team of six",
    summary:
      "A pet-care companion for busy young owners, researched and designed by a six-person university team: surveys and interviews first, then 38 high-fidelity mobile mockups.",
    theme: "warm",
    tech: [
      { group: "Research", items: ["Surveys", "Interviews", "Personas"] },
      { group: "Design", items: ["Design system", "Mobile mockups", "Google Stitch"] },
    ],
    links: [],
    cover: {
      src: "/work/pawpal/cover.webp",
      alt: "Five PawPal mockup screens: welcome, today's care timeline, wellness weight trend, community feed and a pet groomer's page",
      width: 1600,
      height: 1000,
    },
    feature: [ppToday, ppWellness, ppBooking, ppRoutine],
    sections: [
      {
        kind: "text",
        label: "The problem",
        title: "Looking after a pet’s health, in one place.",
        body: [
          "PawPal is a concept for managing a pet’s health, wellbeing and everyday care. The team set out to understand what owners and professionals need before deciding what an app should do.",
          "The brief we arrived at: a warm pet journal crossed with an organised daily planner, for owners in their twenties who treat their pets as family.",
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
        kind: "text",
        label: "My role",
        body: [
          "I was a developer in a six-person team. The research, the personas and the product planning were team work; this page describes what the team produced.",
        ],
      },
      {
        kind: "list",
        label: "From research to screens",
        items: [
          { term: "Requirements", text: "Research into pet-care requirements: what managing a pet’s health and wellbeing needs to cover." },
          { term: "Personas", text: "User personas developed from the research, explored through two ownership scenarios: a cat and a husky." },
          { term: "Design system", text: "Warm ivory ground, deep pine for actions, pale mint, apricot and lilac to tell categories apart; Fraunces with DM Sans. A curved leash line runs through the logo and becomes the timeline of the day’s tasks." },
          { term: "38 screens", text: "Eight flows: today, onboarding, reminders, wellness and records, community, booking local services, account, and system states such as offline, errors and loading." },
        ],
      },
      {
        kind: "images",
        layout: "strip",
        shots: [
          ppToday,
          phone("pawpal", "a2-task-detail", "Task sheet for the morning walk with time, repeat and notes", "Task detail"),
          phone("pawpal", "a4-snooze", "Snooze sheet offering 10 or 30 minutes or a custom time", "Snooze"),
          phone("pawpal", "c2-new-reminder", "New reminder form with category, date, repeat and a duplicate warning", "New reminder"),
        ],
      },
      {
        kind: "images",
        layout: "phones",
        shots: [phone("pawpal", "b3-meet-your-pet", "Onboarding step one: who are we caring for, with pet photo, name and species", "Onboarding"), ppRoutine],
      },
      {
        kind: "images",
        layout: "strip",
        shots: [ppWellness, phone("pawpal", "d3-records", "Records list of vet visits, vaccinations and medications", "Records"), phone("pawpal", "f2-results", "Grooming results near the user with prices and next free times", "Services"), ppBooking],
      },
      {
        kind: "text",
        label: "Result",
        body: [
          "The mockups and their design system were produced with Google Stitch, an AI design tool, and shaped by the research. Pet photos, names and businesses in them are placeholders.",
          "PawPal is not a working app: bookings, payments and notifications exist only as screens.",
        ],
      },
      {
        kind: "list",
        label: "What I learned",
        items: [
          { term: "Questions before screens", text: "Surveys and interviews decided what the app should cover before anyone drew a layout." },
          { term: "Be clear about who did what", text: "Separating team work from my own part, and naming the tools used, keeps a project honest." },
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
