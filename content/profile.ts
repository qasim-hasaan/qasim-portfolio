// Personal and professional facts. Only what is verified goes here (see README "Content").

export const profile = {
  name: "Qasim Hasaan",
  shortName: "Qasim",
  role: "IT student & creative developer",
  location: "Bangkok, Thailand",
  timeZone: "Asia/Bangkok",
  email: "qasimhasaan1@gmail.com",
  fullName: "Qasim Ahmad Hasaan",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/qasim-h-55a774424/" },
    { label: "GitHub", href: "https://github.com/qasim-hasaan" },
    { label: "Instagram", href: "https://www.instagram.com/zantder_hasaan/" },
  ],
  description:
    "Qasim Hasaan is an Information Technology student at Siam University in Bangkok, building websites and applications. Open to internships.",
};

export const education = [
  {
    title: "BSc in Information Technology",
    place: "Siam University, Bangkok",
    period: "Jan 2024 — Dec 2027 (expected)",
    note: "GPA 3.71. Starting my fourth year in January 2027.",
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

// `projects` are slugs from content/projects.ts, linked from the capabilities list.
export const skills: { group: string; note: string; items: { name: string; projects?: string[] }[] }[] = [
  {
    group: "Used in projects",
    note: "Shipped in work you can open",
    items: [
      { name: "TypeScript & JavaScript", projects: ["carbon-customs", "studyspot"] },
      { name: "React", projects: ["carbon-customs"] },
      { name: "HTML & CSS", projects: ["carbon-customs", "studyspot"] },
      { name: "SQL & Postgres", projects: ["carbon-customs", "studyspot"] },
      { name: "Supabase & row-level security", projects: ["studyspot"] },
      { name: "three.js / WebGL", projects: ["carbon-customs"] },
      { name: "Testing with node:test & Playwright", projects: ["carbon-customs", "studyspot"] },
      { name: "Git, GitHub & Vercel", projects: ["carbon-customs", "studyspot"] },
      { name: "User research & personas", projects: ["pawpal"] },
      { name: "Mobile UI mockups & design systems", projects: ["pawpal"] },
    ],
  },
  {
    group: "Coursework & training",
    note: "Learned at university and on my own",
    items: [
      { name: "Python & object-oriented programming" },
      { name: "C# in Visual Studio" },
      { name: "Networking fundamentals" },
      { name: "Docker" },
    ],
  },
  {
    group: "Creative",
    note: "Where the visual side comes from",
    items: [{ name: "Video editing" }, { name: "Visual communication & UI/UX principles" }, { name: "Computer-aided design" }],
  },
  {
    group: "Exploring",
    note: "Currently learning",
    items: [{ name: "AI-assisted development with Claude Code", projects: ["carbon-customs"] }, { name: "Next.js (this site)" }],
  },
];

export const recognition = [
  {
    title: "Certificate of Appreciation",
    detail: "Organizer, International Cultural Night",
    issuer: "Siam University International College",
    year: "2024",
    category: "Involvement",
    image: { src: "/info/certificates/suicsc-cultural-night-2024.webp", width: 1500, height: 1049 },
  },
  {
    title: "Certificate of Participation",
    detail: "Story writing contest",
    issuer: "Language Center, International College, Siam University",
    year: "2024",
    category: "Writing",
    image: { src: "/info/certificates/lcic-story-writing-2024.webp", width: 1273, height: 898 },
  },
];
