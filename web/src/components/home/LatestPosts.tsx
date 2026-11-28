import { posts } from "@/content/blog";
import { ArrowLink } from "@/components/ui/Button";
import { Lead, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/blog/PostCard";

export function LatestPosts() {
  return (
    <section id="insights" className="border-t border-line py-[clamp(80px,10vw,140px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="From the blog"
          title="Notes from the drawing board."
          aside={
            <div className="flex flex-col items-start gap-5">
              <Lead>Practical, researched writing on building software that works in the real world.</Lead>
              <ArrowLink href="/blog">Read the blog</ArrowLink>
            </div>
          }
        />
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i as 0 | 1 | 2}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
