import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { caseStudies } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page("/work", 0.9),
    page("/services", 0.9),
    page("/process"),
    page("/about"),
    page("/blog", 0.8),
    page("/contact", 0.8),
    page("/careers", 0.5),
    page("/privacy", 0.2),
    page("/terms", 0.2),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...caseStudies.map((c) => page(`/work/${c.slug}`)),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`), lastModified: p.date })),
  ];
}
