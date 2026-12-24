// Personal and professional facts. Only what is verified goes here (see README "Content").

export const profile = {
  name: "Qasim Hasaan",
  role: "IT student & creative developer",
  location: "Bangkok, Thailand",
  timeZone: "Asia/Bangkok",
  email: "qasimhasaan1@gmail.com",
  // primary professional links first; Instagram is a secondary, personal one
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/qasim-h-55a774424/" },
    { label: "GitHub", href: "https://github.com/qasim-hasaan" },
    { label: "Instagram", href: "https://www.instagram.com/zantder_hasaan/" },
  ],
  description:
    "Qasim Hasaan is an Information Technology student at Siam University in Bangkok who builds websites and applications. Open to IT internships.",
};

export const education = [
  {
    // CV says "Bachelor of Information Technology", Qasim said "BSc IT": unconfirmed, so no designation
    title: "Information Technology",
    place: "Siam University, Bangkok",
    period: "2024 — 2027 (expected)",
    note: "GPA 3.71",
  },
  {
    title: "General Educational Development (GED)",
    place: "Bangkok",
    period: "2020",
    note: "Total score 691. Prepared independently, largely with Khan Academy.",
  },
];

export const experience = [
  {
    title: "Organizer, International Cultural Night",
    place: "Siam University International College Student Club (SUICSC)",
    period: "Nov 2024",
    text: "Helped organize the college’s International Cultural Night with the student club that supports international students and events.",
  },
  {
    title: "Academic Instructor & Student Development Assistant",
    place: "Private work, Bangkok",
    period: "2022",
    text: "Supported Thai and international students through English instruction, GED mentoring and classroom communication, in diverse learning environments.",
  },
  {
    title: "Content Creation & Management",
    place: "Private work, Bangkok",
    period: "2020",
    text: "Made and managed multimedia content for academic and creative projects, using design tools and shared, organised workflows.",
  },
];

// `projects` are slugs from content/projects.ts; `source` says where a skill
// comes from when it is not (yet) part of a published project.
export type Skill = { name: string; projects?: string[]; source?: string };
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Frontend development",
    items: [
      { name: "HTML & CSS", projects: ["carbon-customs", "studyspot"] },
      { name: "React", projects: ["carbon-customs"] },
      { name: "three.js / WebGL", projects: ["carbon-customs"] },
      { name: "Next.js", source: "this site" },
      { name: "Flutter & Dart", projects: ["pawpal"] },
    ],
  },
  {
    group: "Backend & databases",
    items: [
      { name: "SQL & PostgreSQL", projects: ["carbon-customs", "studyspot"] },
      { name: "API on Vercel Functions, zod validation", projects: ["carbon-customs"] },
      { name: "Supabase Auth & row-level security", projects: ["studyspot"] },
    ],
  },
  {
    group: "Programming languages",
    items: [
      { name: "TypeScript & JavaScript", projects: ["carbon-customs", "studyspot", "pawpal"] },
      { name: "Python, object-oriented programming", source: "coursework" },
      { name: "C#", source: "coursework" },
    ],
  },
  {
    group: "Design & prototyping",
    items: [
      { name: "User research & personas", projects: ["pawpal"] },
      { name: "Design systems & mobile mockups", projects: ["pawpal"] },
      { name: "Video editing & computer-aided design", source: "earlier work" },
    ],
  },
  {
    group: "Development tools",
    items: [
      { name: "Git, GitHub & Vercel", projects: ["carbon-customs", "studyspot"] },
      { name: "Testing: node:test, Playwright, axe", projects: ["carbon-customs", "studyspot"] },
      { name: "Claude Code (AI-assisted development)", projects: ["carbon-customs", "pawpal"] },
      { name: "Docker, networking fundamentals", source: "coursework" },
    ],
  },
];

export const recognition = [
  {
    title: "Certificate of Appreciation",
    detail: "Organizer, International Cultural Night",
    issuer: "Siam University International College",
    year: "2024",
    image: { src: "/info/certificates/suicsc-cultural-night-2024.webp", width: 1500, height: 1049 },
  },
  {
    title: "Certificate of Participation",
    detail: "Story writing contest",
    issuer: "Language Center, International College, Siam University",
    year: "2024",
    image: { src: "/info/certificates/lcic-story-writing-2024.webp", width: 1273, height: 898 },
  },
];

