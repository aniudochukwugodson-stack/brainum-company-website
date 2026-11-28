"use client";

import { useState } from "react";
import type { Category, Post } from "@/content/blog";
import { cn } from "@/lib/cn";
import { PostCard } from "./PostCard";

export function BlogList({ posts, categories }: { posts: Post[]; categories: Category[] }) {
  const [active, setActive] = useState<Category | "All">("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);
  const count = (c: Category | "All") => (c === "All" ? posts.length : posts.filter((p) => p.category === c).length);

  return (
    <>
      <div role="group" aria-label="Filter by topic" className="mb-10 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-[14.5px] transition-colors",
              active === c ? "border-ink bg-ink text-white" : "border-line-2 bg-white hover:border-ink",
            )}
          >
            {c}{" "}
            <span className={cn("ml-1 font-mono text-xs", active === c ? "text-signal" : "text-muted-2")}>
              {count(c)}
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <PostCard key={p.slug} post={p} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
