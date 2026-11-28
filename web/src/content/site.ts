// Global site facts. Update contact details here and they change everywhere.
// TODO(content): confirm the real phone number, email domain and social URLs.

export const site = {
  name: "Brainum",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://brainum.dev",
  title: "Brainum — We blueprint and build software",
  description:
    "Brainum is a software studio in Enugu, Nigeria. We design, engineer and ship custom software, mobile apps and cloud infrastructure for ambitious teams worldwide.",
  tagline: "A software studio in Enugu, Nigeria. We blueprint and build products for ambitious teams worldwide.",
  announcement: { text: "Now booking new projects for Q1 2027", href: "/contact" },
  contact: {
    email: "hello@brainum.dev",
    phone: "+234 01 234 5678",
    phoneHref: "tel:+234012345678",
    whatsapp: "https://wa.me/234012345678",
    address: "Enugu, Enugu State, Nigeria",
    hours: "Mon–Fri · 8:00–18:00 WAT",
  },
  travelUrl: "#", // Brainum Travel lives on its own sub-site
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Services",
    items: [
      { label: "Custom software", href: "/services/custom-software" },
      { label: "Mobile apps", href: "/services/mobile-apps" },
      { label: "Product & UX design", href: "/services/product-design" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Discovery sprint", href: "/services#discovery" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const socials = [
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "X", href: "#", icon: "x" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "GitHub", href: "#", icon: "github" },
  { label: "WhatsApp", href: site.contact.whatsapp, icon: "whatsapp" },
] as const;

export type SocialIcon = (typeof socials)[number]["icon"];
