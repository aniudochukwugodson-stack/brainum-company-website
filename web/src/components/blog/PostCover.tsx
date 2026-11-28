import type { Category, Post } from "@/content/blog";
import { blogPhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";

// Generated, on-brand cover art per category — no stock photos needed.
const themes: Record<Category, { bg: string; fg: string; accent: string }> = {
  Engineering: { bg: "bg-bp", fg: "text-[#dce6ff]", accent: "text-signal" },
  Product: { bg: "bg-brand", fg: "text-white", accent: "text-signal" },
  Business: { bg: "bg-ink", fg: "text-[#dce6ff]", accent: "text-signal" },
  Compliance: { bg: "bg-brand-100", fg: "text-bp", accent: "text-brand" },
};

const glyphs: Record<Category, React.ReactNode> = {
  // signal bars
  Engineering: (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={20 + i * 22}
          y={80 - i * 18}
          width="14"
          height={20 + i * 18}
          rx="3"
          className="fill-current"
          opacity={i === 3 ? 0.25 : 1}
        />
      ))}
    </g>
  ),
  // sticky-note grid
  Product: (
    <g>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}${c}`}
            x={14 + c * 32}
            y={14 + r * 32}
            width="26"
            height="26"
            rx="5"
            className="fill-current"
            opacity={(r + c) % 3 === 0 ? 1 : 0.3}
          />
        )),
      )}
    </g>
  ),
  // balance / scale
  Business: (
    <g className="fill-none stroke-current" strokeWidth="3" strokeLinecap="round">
      <path d="M60 18v76M30 94h60M22 40h76" />
      <path d="M22 40l-12 26h24zM98 40l-12 26h24z" />
    </g>
  ),
  // shield
  Compliance: (
    <g className="fill-none stroke-current" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M60 12l38 14v28c0 24-16 40-38 50-22-10-38-26-38-50V26z" />
      <path d="M44 58l11 11 22-24" />
    </g>
  ),
};

/** Post banner photo, falling back to generated category art for posts without one. */
export function PostCover({
  post,
  sizes = "(min-width: 1024px) 400px, 100vw",
  hero,
}: {
  post: Post;
  sizes?: string;
  hero?: boolean;
}) {
  const photo = blogPhotos[post.slug]?.banner;
  if (photo) {
    return (
      <div className="absolute inset-0 bg-line">
        <Photo
          photo={photo}
          sizes={sizes}
          hero={hero}
          decorative
          className="transition-transform duration-800 ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] text-ink backdrop-blur">
          {post.category}
        </span>
      </div>
    );
  }
  return <CategoryArt post={post} />;
}

function CategoryArt({ post }: { post: Post }) {
  const t = themes[post.category];
  return (
    <div aria-hidden="true" className={`absolute inset-0 ${t.bg} ${t.fg}`}>
      <div className="absolute inset-0 bg-blueprint opacity-60 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] bg-[size:32px_32px] opacity-[.07]" />
      <div className="absolute top-[8%] left-[6%] font-mono text-[11px] opacity-70">
        BRAINUM / {post.category.toUpperCase()}
      </div>
      <svg viewBox="0 0 120 120" className={`absolute right-[7%] bottom-[10%] h-[52%] ${t.accent}`}>
        {glyphs[post.category]}
      </svg>
      <div className="absolute bottom-[10%] left-[6%] max-w-[55%] font-mono text-[11px] leading-relaxed opacity-60">
        {post.readingTime.toUpperCase()}
      </div>
    </div>
  );
}
