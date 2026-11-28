import Link from "next/link";
import { formatDate, type Post } from "@/content/blog";
import { cn } from "@/lib/cn";
import { PostCover } from "./PostCover";

export function PostCard({
  post,
  large,
  headingLevel = "h3",
}: {
  post: Post;
  large?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("group grid gap-5", large && "lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-10")}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-card transition-transform duration-600 ease-out-expo group-hover:scale-[.99]",
          large ? "aspect-[16/10]" : "aspect-[16/9]",
        )}
      >
        <PostCover
          post={post}
          sizes={
            large ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          }
        />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
          <span className="text-brand">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>
        <H
          className={cn(
            "mt-3 tracking-[-0.03em] transition-colors group-hover:text-brand",
            large ? "text-[clamp(28px,3.4vw,44px)] leading-[1.08]" : "text-[clamp(20px,1.9vw,24px)] leading-tight",
          )}
        >
          {post.title}
        </H>
        <p className={cn("mt-2.5 text-muted", large ? "max-w-[48ch] text-[17px]" : "text-[15.5px]")}>{post.excerpt}</p>
      </div>
    </Link>
  );
}
