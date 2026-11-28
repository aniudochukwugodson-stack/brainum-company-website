// Services. Shown on the home page bento, /services and /services/[slug].

export type ServiceId = "software" | "mobile" | "design" | "cloud";

export type Service = {
  id: ServiceId;
  slug: string;
  num: string;
  short: string;
  title: string;
  body: string;
  chips: string[];
  linkLabel?: string;
  /** Detail page */
  headline: string;
  lead: string;
  builds: { title: string; body: string }[];
  signs: string[];
  deliverables: string[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    id: "software",
    slug: "custom-software",
    num: "01",
    short: "Custom Software",
    title: "Custom software & web platforms",
    body: "Internal tools, customer portals and SaaS products engineered around how your business actually works — secure, scalable and easy to change.",
    chips: ["Web apps", "Portals & dashboards", "APIs & integrations", "Legacy modernisation"],
    linkLabel: "Explore custom software",
    headline: "Software shaped around how your business really runs.",
    lead: "Off-the-shelf tools make you change the way you work. We build platforms that fit your operation — then make them fast, secure and simple for your team to change later.",
    builds: [
      {
        title: "Operations platforms",
        body: "Dispatch, inventory, field-service and approval workflows that replace spreadsheets and WhatsApp groups.",
      },
      {
        title: "Customer portals",
        body: "Self-service accounts, onboarding, payments and support — so customers stop calling to ask where things are.",
      },
      {
        title: "SaaS products",
        body: "Multi-tenant products with billing, roles and analytics, ready to sell to your first hundred customers.",
      },
      {
        title: "APIs & integrations",
        body: "Connect banks, payment gateways, ERPs, SMS and WhatsApp into one reliable flow with proper logging and retries.",
      },
      {
        title: "Legacy modernisation",
        body: "Move off an ageing system in stages, without a risky big-bang switch-over or losing years of data.",
      },
      {
        title: "Internal dashboards",
        body: "One source of truth for leadership, pulling live numbers from the tools you already use.",
      },
    ],
    signs: [
      "Your team copies data between three or more tools every day",
      "A key process lives in one person's spreadsheet",
      "Off-the-shelf software forces workarounds you pay for in time",
      "Your current system is slow, fragile or impossible to change",
    ],
    deliverables: [
      "Production web platform on your own cloud account",
      "Source code in your repository, with documentation",
      "Automated tests and CI/CD pipeline",
      "Admin tools, audit logs and role-based access",
      "Handover sessions for your team",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Go", "Python", "PostgreSQL", "Redis"],
    faqs: [
      {
        q: "How long does a typical platform take?",
        a: "A focused first version usually takes 8–16 weeks after Discovery. We'd rather launch a smaller product that works and grow it than spend a year on version one.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. Most of our work connects to something that already exists — an ERP, a bank API, a legacy database. We map those integrations during Discovery so there are no surprises.",
      },
    ],
  },
  {
    id: "mobile",
    slug: "mobile-apps",
    num: "02",
    short: "Mobile",
    title: "Mobile apps",
    body: "iOS and Android apps people keep opening — fast, offline-ready and built for real network conditions.",
    chips: ["iOS", "Android", "React Native", "Flutter"],
    linkLabel: "Explore mobile apps",
    headline: "Mobile apps that work on a bus, in a basement and on a ₦60,000 phone.",
    lead: "Most of your users are on Android, on mobile data, often with a weak signal. We design and build for those conditions first — and the experience on a flagship phone gets better for free.",
    builds: [
      {
        title: "Customer apps",
        body: "Booking, ordering, banking and loyalty apps with fast onboarding and payments built in.",
      },
      {
        title: "Field & driver apps",
        body: "Offline-first tools for teams on the move: jobs, checklists, photos, signatures and GPS.",
      },
      {
        title: "Companion apps",
        body: "A mobile front door to your existing platform, sharing the same API and design system.",
      },
    ],
    signs: [
      "Your customers mostly reach you on their phones",
      "Your field team works with paper or WhatsApp",
      "Your current app has poor reviews or crashes on older devices",
    ],
    deliverables: [
      "iOS and Android apps published under your developer accounts",
      "Offline storage and background sync where it matters",
      "Crash reporting and analytics",
      "Push notifications and deep links",
      "App store listing and release support",
    ],
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "Firebase"],
    faqs: [
      {
        q: "Native or cross-platform?",
        a: "For most products, a cross-platform framework (React Native or Flutter) gives you both stores from one codebase at lower cost. We recommend native only when the app depends heavily on device hardware or platform-specific features.",
      },
      {
        q: "Do you handle App Store and Play Store submission?",
        a: "Yes. We prepare the listings, handle review feedback and publish under your own accounts, so you always own the apps.",
      },
    ],
  },
  {
    id: "design",
    slug: "product-design",
    num: "03",
    short: "Design",
    title: "Product & UX design",
    body: "Research, flows and interfaces — delivered as a design system your team can keep building on.",
    chips: ["UX research", "UI design", "Design systems", "Prototyping"],
    linkLabel: "Explore product design",
    headline: "Design that's tested with real users before it's built.",
    lead: "Good design is the cheapest place to fix a bad idea. We research, prototype and test before engineering starts, and hand over a design system so your product stays consistent as it grows.",
    builds: [
      {
        title: "UX research",
        body: "Interviews, usability tests and analytics reviews that show where users actually struggle.",
      },
      {
        title: "Product & UI design",
        body: "Flows and interfaces for web and mobile, designed in Figma and tested as prototypes.",
      },
      {
        title: "Design systems",
        body: "Tokens, components and guidelines your designers and engineers share — in Figma and in code.",
      },
      { title: "Redesigns", body: "Modernise an existing product without losing the users who already know it." },
    ],
    signs: [
      "Users drop off at the same step every time",
      "Every new screen looks slightly different from the last",
      "You're about to build something and want to test it first",
    ],
    deliverables: [
      "Research findings and prioritised recommendations",
      "Clickable prototype tested with users",
      "Production-ready Figma files",
      "Design system: tokens, components, documentation",
    ],
    stack: ["Figma", "FigJam", "Maze", "Storybook"],
    faqs: [
      {
        q: "Can you design for our in-house developers to build?",
        a: "Yes. We regularly hand designs to client teams. We include developer-ready specs, and we're available for questions during the build.",
      },
    ],
  },
  {
    id: "cloud",
    slug: "cloud-devops",
    num: "04",
    short: "Cloud & DevOps",
    title: "Cloud & DevOps",
    body: "Infrastructure that scales with you, automated pipelines that ship safely every day, and monitoring that catches problems before your customers do.",
    chips: ["AWS & GCP", "CI/CD", "Kubernetes", "Observability", "Cost optimisation"],
    linkLabel: "Explore cloud & DevOps",
    headline: "Infrastructure you never have to think about.",
    lead: "Releases should be boring and outages rare. We set up cloud infrastructure as code, automate every deploy and add monitoring that tells you about problems before your customers do.",
    builds: [
      {
        title: "Cloud architecture",
        body: "AWS or Google Cloud set up properly: networks, environments, backups and access control.",
      },
      { title: "CI/CD pipelines", body: "Every change tested and deployed automatically, with one-click rollbacks." },
      {
        title: "Observability",
        body: "Logs, metrics, traces and alerts that point to the cause, not just the symptom.",
      },
      {
        title: "Cost optimisation",
        body: "Right-sized resources and clear dashboards so your cloud bill stops surprising you.",
      },
      {
        title: "Security hardening",
        body: "Least-privilege access, secret management, patching and audit-ready logs.",
      },
    ],
    signs: [
      "Deploys are manual and everyone is nervous about them",
      "You find out about outages from customers",
      "Your cloud bill keeps growing and nobody knows why",
    ],
    deliverables: [
      "Infrastructure as code (Terraform) in your repository",
      "Automated build, test and deploy pipelines",
      "Monitoring dashboards and on-call alerts",
      "Backup and disaster-recovery plan, tested",
      "Runbooks for your team",
    ],
    stack: ["AWS", "Google Cloud", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Grafana"],
    faqs: [
      {
        q: "Can you take over infrastructure someone else built?",
        a: "Yes. We start with an audit of what's running, what it costs and where the risks are, then fix the urgent issues first.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!;

export const discoverySprint = {
  title: "Discovery Sprint",
  duration: "2 weeks",
  body: "We map the problem, scope the solution and hand you a clear plan, timeline and cost — whether or not you build with us.",
  outputs: [
    "Product brief and prioritised scope",
    "User flows and key screens",
    "Technical architecture and risks",
    "Fixed estimate and delivery timeline",
  ],
};

export const engagementModels = [
  {
    name: "Fixed scope",
    best: "Best for a defined first version",
    body: "After Discovery we agree the scope, timeline and a fixed price. Changes go through a simple, written change process.",
    points: ["Fixed price and timeline", "Weekly demos", "Warranty period after launch"],
  },
  {
    name: "Dedicated team",
    best: "Best for evolving products",
    body: "A stable Brainum team works as an extension of yours, on a monthly rate, with priorities you set every sprint.",
    points: ["Monthly rolling contract", "You set the priorities", "Scale up or down with notice"],
    featured: true,
  },
  {
    name: "Support & growth",
    best: "Best after launch",
    body: "Monitoring, security updates, bug fixes and a set number of improvement hours each month.",
    points: ["SLA-backed response times", "Monthly health report", "Rollover improvement hours"],
  },
];
