// Case studies. Shown on the home page, /work and /work/[slug].
// PLACEHOLDER: every project below is sample content. Replace with real, client-approved case studies.

import type { ServiceId } from "./services";

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  /** Headline on the case study page */
  headline: string;
  summary: string;
  industry: string;
  tags: string[];
  services: ServiceId[];
  year: string;
  duration: string;
  team: string;
  stat: { value: string; label: string };
  cover: "fleet" | "kora" | "ledger";
  featured?: boolean;
  challenge: string[];
  approach: { title: string; body: string }[];
  results: { value: string; label: string }[];
  stack: string[];
  quote?: { text: string; name: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fleetline",
    client: "Fleetline",
    title: "Fleetline — logistics operations platform",
    headline: "A live dispatch platform for a growing logistics network.",
    summary: "Replaced spreadsheets and phone calls with a live dispatch system and driver app across two hubs.",
    industry: "Logistics",
    tags: ["Logistics", "Web platform", "Mobile", "Cloud"],
    services: ["software", "mobile", "cloud"],
    year: "2025",
    duration: "16 weeks to launch",
    team: "Product lead, designer, 3 engineers",
    stat: { value: "−38%", label: "late deliveries" },
    cover: "fleet",
    featured: true,
    challenge: [
      "Fleetline moved about 1,200 parcels a day between Enugu and Lagos. Dispatch ran on a shared spreadsheet, a WhatsApp group and a lot of phone calls. Nobody could say where a delivery was without ringing the driver.",
      "Late deliveries were climbing, and every new client added another person to the dispatch desk. They needed a system that could grow without adding headcount at the same rate.",
    ],
    approach: [
      {
        title: "Two weeks on the dispatch floor",
        body: "We sat with dispatchers and rode along with drivers before drawing a single screen. The biggest delays came from re-assigning jobs mid-route, so that became the first thing we designed for.",
      },
      {
        title: "A driver app built for bad signal",
        body: "The driver app works fully offline and syncs when it can. Proof of delivery, photos and signatures queue on the phone, so a dead zone never loses a job.",
      },
      {
        title: "Live dispatch board",
        body: "Dispatchers drag jobs between drivers on a live map. Customers get an SMS with a tracking link, which cut 'where is my parcel' calls almost overnight.",
      },
      {
        title: "Infrastructure they can afford to run",
        body: "Containerised services on AWS with autoscaling, nightly backups and alerting. Monthly cloud costs were agreed before launch and have stayed inside budget.",
      },
    ],
    results: [
      { value: "−38%", label: "late deliveries in the first quarter" },
      { value: "−60%", label: "inbound customer calls" },
      { value: "2 → 5", label: "hubs on the same platform" },
      { value: "99.95%", label: "uptime over 12 months" },
    ],
    stack: ["Next.js", "React Native", "Node.js", "PostgreSQL", "Redis", "AWS", "Terraform"],
    quote: {
      text: "For the first time we can see the whole operation on one screen. Our dispatchers stopped firefighting and started planning.",
      name: "Client Name",
      role: "COO, Fleetline",
    },
  },
  {
    slug: "kora-health",
    client: "Kora Health",
    title: "Kora Health",
    headline: "Booking and follow-ups that patients actually use.",
    summary: "Patient booking and follow-up app for a network of clinics.",
    industry: "Healthtech",
    tags: ["Healthtech", "Mobile", "UX"],
    services: ["mobile", "design"],
    year: "2025",
    duration: "12 weeks to launch",
    team: "Designer, researcher, 2 engineers",
    stat: { value: "3.2×", label: "repeat bookings" },
    cover: "kora",
    challenge: [
      "Kora runs a network of outpatient clinics. Patients booked by phone, often forgot follow-ups, and clinics had no simple way to remind them.",
      "Patient data is sensitive, so the app had to meet Nigerian data-protection requirements from day one rather than as an afterthought.",
    ],
    approach: [
      {
        title: "Research with patients, not just staff",
        body: "We interviewed 24 patients across three clinics. Most wanted fewer screens and reminders on WhatsApp, not more features.",
      },
      {
        title: "Booking in under a minute",
        body: "Three taps to book, with the next available slot suggested first. The flow was tested on low-end Android phones before a line of production code was written.",
      },
      {
        title: "Privacy by design",
        body: "Consent screens written in plain language, health data encrypted at rest, and role-based access so front-desk staff only see what they need.",
      },
    ],
    results: [
      { value: "3.2×", label: "repeat bookings" },
      { value: "41%", label: "fewer missed appointments" },
      { value: "4.7★", label: "average app store rating" },
    ],
    stack: ["Flutter", "Firebase", "Node.js", "PostgreSQL", "Figma"],
  },
  {
    slug: "ledgerly",
    client: "Ledgerly",
    title: "Ledgerly",
    headline: "Getting small businesses paid 11 days faster.",
    summary: "Invoicing and collections for SMEs, with bank and payment-gateway integrations.",
    industry: "Fintech",
    tags: ["Fintech", "SaaS", "Integrations"],
    services: ["software", "design", "cloud"],
    year: "2024",
    duration: "20 weeks to launch",
    team: "Product lead, designer, 4 engineers",
    stat: { value: "11 days", label: "faster payments" },
    cover: "ledger",
    challenge: [
      "Small businesses using Ledgerly waited an average of 34 days to get paid. Invoices went out as PDFs, and matching transfers to invoices was done by hand at month end.",
    ],
    approach: [
      {
        title: "Pay links on every invoice",
        body: "Each invoice carries a payment link with card, transfer and USSD options through a payment gateway, so customers pay the way they already do.",
      },
      {
        title: "Automatic reconciliation",
        body: "Incoming transfers are matched to invoices using virtual account numbers and webhooks, with a daily job that flags anything that doesn't line up.",
      },
      {
        title: "Built for audit",
        body: "Every money movement is recorded in an append-only ledger, so the finance team can trace any balance back to its source.",
      },
    ],
    results: [
      { value: "11 days", label: "faster average payment" },
      { value: "92%", label: "of payments reconciled automatically" },
      { value: "₦4bn+", label: "invoiced through the platform" },
    ],
    stack: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Google Cloud", "GitHub Actions"],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
