// Landing-page copy and data.
// Items marked PLACEHOLDER must be replaced with real, approved content before launch.

export const industries = [
  "Fintech",
  "Logistics",
  "Healthtech",
  "Oil & Gas",
  "Real Estate",
  "Edtech",
  "Retail & Commerce",
  "Public Sector",
  "Startups",
];

export const heroPoints = ["Fixed-scope or dedicated team", "You own 100% of the code", "Reply within 24 hours"];

export const processSteps = [
  {
    num: "01",
    when: "Week 1–2",
    title: "Discover",
    body: "Workshops with your team and users to understand the problem, the constraints and what success looks like.",
    gets: ["Product brief & scope", "Timeline and fixed estimate"],
  },
  {
    num: "02",
    when: "Week 2–5",
    title: "Design",
    body: "User flows, interface design and a clickable prototype — tested with real users before we build.",
    gets: ["Clickable prototype", "Design system"],
  },
  {
    num: "03",
    when: "Week 5–14",
    title: "Build",
    body: "Two-week sprints with a live demo at the end of each one. You see progress, not status reports.",
    gets: ["Working software every sprint", "Staging environment"],
  },
  {
    num: "04",
    when: "Launch → ongoing",
    title: "Launch & grow",
    body: "Production launch, monitoring and a support plan that keeps your product fast, secure and improving.",
    gets: ["Full code & documentation", "SLA-backed support"],
  },
];

// PLACEHOLDER: replace with Brainum's real numbers.
export const stats: { value: string; count?: number; suffix?: string; label: string }[] = [
  { value: "40+", count: 40, suffix: "+", label: "Products shipped" },
  { value: "6 yrs", count: 6, suffix: " yrs", label: "Building software" },
  { value: "99.9%", label: "Uptime on platforms we run" },
  { value: "<24h", label: "Average reply time" },
];

export const stack = [
  { num: "01", label: "Frontend", items: ["React", "Next.js", "TypeScript", "Vue", "Tailwind CSS"] },
  { num: "02", label: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { num: "03", label: "Backend", items: ["Node.js", "Python", "Go", "Java", "GraphQL"] },
  { num: "04", label: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "BigQuery"] },
  {
    num: "05",
    label: "Cloud & DevOps",
    items: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  { num: "06", label: "Design", items: ["Figma", "FigJam", "Maze"] },
];

// PLACEHOLDER: replace with a real, attributed client quote.
export const testimonial = {
  before: "Brainum didn't just build what we asked for — they questioned it, ",
  highlight: "simplified it",
  after: ", and shipped something our team actually wanted to use. It felt like having a CTO in the room.",
  name: "Client Name",
  role: "Head of Operations, Company",
  initials: "AO",
};

export const briefOptions = {
  type: [
    "a web platform",
    "a mobile app",
    "an internal tool",
    "a customer portal",
    "a SaaS product",
    "an AI-powered tool",
  ],
  industry: ["logistics", "fintech", "healthcare", "real estate", "education", "oil & gas", "retail", "our startup"],
  goal: ["save our team time", "grow revenue", "delight customers", "replace old software", "launch something new"],
};

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope, but we always give a fixed estimate after Discovery, so there are no surprises. Most first versions land between a focused 8-week build and a 4-month platform. We'll tell you honestly if something can be done for less.",
  },
  {
    q: "Do we own the code?",
    a: "Yes — 100%. You own the source code, designs and infrastructure accounts from day one. We document everything so your own team, or anyone else, can take over.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. We're based in Enugu and work with teams across Africa, Europe and North America, with overlap on UK and US working hours.",
  },
  {
    q: "Can you take over an existing product?",
    a: "Often, yes. We start with a short technical audit, then give you a clear plan to stabilise, improve or rebuild — whichever makes the most sense for the business.",
  },
  {
    q: "What happens after launch?",
    a: "We offer monthly support and growth plans covering monitoring, security updates, bug fixes and new features — or a clean handover to your team.",
  },
];
