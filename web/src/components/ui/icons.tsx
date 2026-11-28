import type { SVGProps } from "react";
import type { SocialIcon } from "@/content/site";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const ArrowRight = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <path d="M3 8.5l3 3 7-7" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 5v3l2 1.5" />
  </svg>
);

export const Lock = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <rect x="3" y="7" width="10" height="7" rx="1.5" />
    <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
  </svg>
);

export const ChevronsLeftRight = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={1.8} {...p}>
    <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
  </svg>
);

const socialPaths: Record<SocialIcon, React.ReactNode> = {
  linkedin: (
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"
    />
  ),
  x: (
    <path
      fill="currentColor"
      d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.2h1.7L7.4 4.73H5.58z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </g>
  ),
  github: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06a6.7 6.7 0 01-3.3-2.9c-.25-.43.25-.4.71-1.33.08-.17.04-.31-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 00-.66.31 2.8 2.8 0 00-.87 2.07 4.84 4.84 0 001 2.57 11.1 11.1 0 004.25 3.76c1.6.68 2.21.74 3 .62.49-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29z"
    />
  ),
};

export const Social = ({ name, ...p }: IconProps & { name: SocialIcon }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    {socialPaths[name]}
  </svg>
);
