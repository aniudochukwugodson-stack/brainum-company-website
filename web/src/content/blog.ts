// Blog index. Each post's body lives in src/content/posts/<slug>.mdx.
// To publish a post: write the .mdx file, then add an entry here.

export type Category = "Engineering" | "Product" | "Business" | "Compliance";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO date
  readingTime: string;
  author: { name: string; role: string };
  featured?: boolean;
};

// TODO(content): replace "Brainum Team" with real author names once they're confirmed.
const team = { name: "Brainum Team", role: "Engineering & Product" };

export const posts: Post[] = [
  {
    slug: "building-for-nigerian-network-conditions",
    title: "Building apps for Nigerian network conditions",
    excerpt:
      "Half the country is now on broadband — and data just got 50% more expensive. What that means for the way you design, build and ship apps.",
    category: "Engineering",
    date: "2026-11-10",
    readingTime: "8 min read",
    author: team,
    featured: true,
  },
  {
    slug: "ndpa-gaid-2025-what-your-product-must-do",
    title: "The NDPA and GAID 2025: what your product needs to do",
    excerpt:
      "Nigeria's data protection rules now have real teeth. A practical, engineering-first checklist for teams that collect personal data.",
    category: "Compliance",
    date: "2026-10-28",
    readingTime: "9 min read",
    author: team,
  },
  {
    slug: "accepting-payments-in-nigeria",
    title: "Building payments into a Nigerian product, the reliable way",
    excerpt:
      "Nigerians moved over ₦1 quadrillion electronically in 2024. Here's how to make sure none of it goes missing in your app.",
    category: "Engineering",
    date: "2026-10-14",
    readingTime: "8 min read",
    author: team,
  },
  {
    slug: "core-web-vitals-inp-speed-is-a-feature",
    title: "Speed is a feature: Core Web Vitals and INP, explained for founders",
    excerpt:
      "Google now measures how fast your site responds to every tap, not just the first one. What the numbers mean and how to improve them.",
    category: "Engineering",
    date: "2026-09-30",
    readingTime: "7 min read",
    author: team,
  },
  {
    slug: "fixed-price-vs-time-and-materials",
    title: "Fixed price or time and materials? How to buy custom software",
    excerpt:
      "Both models can work, and both can go badly. How to choose, what to put in the contract, and the questions to ask any agency.",
    category: "Business",
    date: "2026-09-16",
    readingTime: "6 min read",
    author: team,
  },
  {
    slug: "what-happens-in-a-discovery-sprint",
    title: "What actually happens in a two-week Discovery Sprint",
    excerpt:
      "A day-by-day look at how we turn a rough idea into a scoped plan, a tested prototype and a fixed estimate.",
    category: "Product",
    date: "2026-09-02",
    readingTime: "6 min read",
    author: team,
  },
];

export const categories: Category[] = ["Engineering", "Product", "Business", "Compliance"];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
