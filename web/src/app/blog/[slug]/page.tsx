import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts } from "@/content/blog";
import { blogPhotos } from "@/content/images";
import { site } from "@/content/site";
import { Figure } from "@/components/ui/Photo";
import { PostCard } from "@/components/blog/PostCard";
import { PostCover } from "@/components/blog/PostCover";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: blogPhotos[post.slug]
        ? [{ url: blogPhotos[post.slug].banner.src.src, alt: blogPhotos[post.slug].banner.alt }]
        : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { default: Body } = await import(`@/content/posts/${post.slug}.mdx`);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const url = `${site.url}/blog/${post.slug}`;
  const photos = blogPhotos[post.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article>
        <header className="relative overflow-hidden pt-[clamp(40px,6vw,80px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)] opacity-70"
          />
          <div className="relative container-site">
            <Reveal className="mx-auto max-w-[820px]">
              <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-muted">
                <Link href="/blog" className="hover:text-ink">
                  ← All posts
                </Link>
              </nav>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                <span className="text-brand">{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>
              <h1 className="mt-5 text-[clamp(36px,5.4vw,68px)] leading-[1.04]">{post.title}</h1>
              <p className="mt-5 text-[clamp(18px,1.6vw,21px)] leading-relaxed text-muted">{post.excerpt}</p>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-ink font-logo text-lg text-white"
                >
                  B
                </span>
                <div>
                  <b className="block font-semibold">{post.author.name}</b>
                  <span className="text-sm text-muted">{post.author.role}</span>
                </div>
              </div>
            </Reveal>
            <Reveal
              delay={1}
              className="relative mx-auto mt-10 aspect-[21/9] max-w-[1080px] overflow-hidden rounded-card"
            >
              <PostCover post={post} sizes="(min-width: 1120px) 1080px, 100vw" hero />
            </Reveal>
          </div>
        </header>

        <div className="container-site">
          <div className="mx-auto max-w-[720px] py-[clamp(40px,6vw,72px)] text-[clamp(17px,1.3vw,18.5px)] leading-[1.75] text-ink-3">
            <Body
              components={{
                // Inline detail photo for this post: <PostImage caption="…" /> in the MDX.
                PostImage: ({ caption }: { caption?: string }) =>
                  photos ? <Figure photo={photos.detail} caption={caption} /> : null,
              }}
            />

            <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm">
              <span className="font-mono text-xs text-muted">SHARE</span>
              <a
                className="rounded-full border border-line-2 px-3.5 py-1.5 hover:border-ink"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="rounded-full border border-line-2 px-3.5 py-1.5 hover:border-ink"
                href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
              <a
                className="rounded-full border border-line-2 px-3.5 py-1.5 hover:border-ink"
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line py-[clamp(64px,8vw,104px)]">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 className="mt-4 text-[clamp(28px,3.4vw,42px)]">More from the blog.</h2>
            </div>
            <Link href="/blog" className="font-medium text-brand">
              All posts →
            </Link>
          </div>
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i as 0 | 1 | 2}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
