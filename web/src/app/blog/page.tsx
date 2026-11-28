import type { Metadata } from "next";
import { categories, posts } from "@/content/blog";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { BlogList } from "@/components/blog/BlogList";
import { PostCard } from "@/components/blog/PostCard";
import { Eyebrow } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical writing on building software in Nigeria and beyond — engineering, product, compliance and the business of buying software.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <>
      <PageHero
        eyebrow="The Brainum blog"
        title={
          <>
            Notes from <span className="text-brand">the drawing board.</span>
          </>
        }
        lead="Practical, researched writing on building software that works in the real world — for founders, product owners and engineers."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="pb-[clamp(64px,8vw,104px)]">
        <div className="container-site">
          <Reveal>
            <PostCard post={featured} large headingLevel="h2" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line pt-[clamp(56px,7vw,88px)] pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <BlogList
            posts={rest}
            categories={[...new Set(rest.map((p) => p.category))].sort(
              (a, b) => categories.indexOf(a) - categories.indexOf(b),
            )}
          />
        </div>
      </section>

      <section className="pb-[clamp(80px,10vw,140px)]">
        <Reveal className="container-site">
          <div className="grid items-center gap-8 rounded-card bg-ink p-[clamp(28px,5vw,56px)] text-[#a9b4cc] lg:grid-cols-2">
            <div>
              <Eyebrow dark>Newsletter</Eyebrow>
              <h2 className="mt-4 text-[clamp(28px,3.4vw,42px)] text-white">One useful email a month.</h2>
              <p className="mt-3 max-w-[44ch]">
                New posts, a teardown or two, and nothing you&apos;ll want to unsubscribe from.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
