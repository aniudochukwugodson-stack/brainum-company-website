# Brainum — website

Marketing site for Brainum, a software studio in Enugu, Nigeria.

Built with **Next.js 16** (App Router, Cache Components, Turbopack), **React 19**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional: set the public site URL
npm run dev                  # http://localhost:3000
```

## Scripts

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Local development server with hot reload                      |
| `npm run build`     | Production build (all pages prerender as static)              |
| `npm start`         | Serve the production build                                    |
| `npm run check`     | Typecheck + lint + formatting check — run before every commit |
| `npm run typecheck` | TypeScript only                                               |
| `npm run lint`      | ESLint (Next.js + React rules)                                |
| `npm run format`    | Format everything with Prettier (sorts Tailwind classes too)  |

## Pages

| Route                                    | Page                                                                                          |
| ---------------------------------------- | --------------------------------------------------------------------------------------------- |
| `/`                                      | Landing page                                                                                  |
| `/work`, `/work/[slug]`                  | Case studies index and detail                                                                 |
| `/services`, `/services/[slug]`          | Services overview (with Discovery Sprint and engagement models) and one page per service      |
| `/process`                               | Phases, timeline, working rhythm                                                              |
| `/about`, `/careers`                     | Company and hiring                                                                            |
| `/contact`                               | Project enquiry form — pre-filled from the home-page brief builder (`?type=&industry=&goal=`) |
| `/blog`, `/blog/[slug]`, `/blog/rss.xml` | Blog, posts and RSS feed                                                                      |
| `/privacy`, `/terms`                     | Legal drafts (MDX)                                                                            |

## Writing a blog post

1. Create `src/content/posts/<slug>.mdx` and write the body in Markdown (tables work). Posts can use `<Callout>`, `<Stats>`, `<Checklist>` and `<Sources>` — see `src/mdx-components.tsx`.
2. Add an entry with the same `slug` to `src/content/blog.ts` (title, excerpt, category, date, reading time).

The post, its cover art, the blog index, RSS feed and sitemap all update automatically.

## Contact form

The form posts to a Server Action (`src/app/contact/actions.ts`) that emails enquiries via [Resend](https://resend.com). Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (see `.env.example`). Without them, enquiries are printed to the terminal in development, and in production the form asks people to email instead — it never silently drops a lead.

## Project structure

```
src/
├── app/                    Routes, root layout, SEO files
│   ├── globals.css         Design tokens (@theme) + base styles — the single source of truth for colour, type, radius, shadow
│   ├── layout.tsx          Fonts, metadata, header/footer shell
│   ├── page.tsx            Landing page — composes the home sections
│   ├── not-found.tsx       Branded 404
│   ├── icon.svg            Favicon
│   ├── sitemap.ts · robots.ts
├── components/
│   ├── layout/             Announcement bar, header + mobile menu, footer, logo
│   ├── home/               One file per landing-page section
│   │   └── art/            Illustrative visuals (dashboard mock, service art, case covers)
│   └── ui/                 Shared primitives: Button, Eyebrow, Chip, SectionHeading, Reveal, icons
├── content/                All copy and data (typed). Edit text here, not in components.
│   ├── site.ts             Name, contact details, navigation, socials
│   └── home.ts             Landing page content
└── lib/                    Small helpers
```

## Brand system

| Token        | Value     | Tailwind | Use                                 |
| ------------ | --------- | -------- | ----------------------------------- |
| Ink          | `#0A0F1C` | `ink`    | Text, dark surfaces                 |
| Paper        | `#F6F7F9` | `paper`  | Page background                     |
| Brainum Blue | `#1E4BFF` | `brand`  | The one accent — CTAs, links        |
| Blueprint    | `#0B1E4A` | `bp`     | Dark blueprint sections             |
| Signal       | `#C6F432` | `signal` | Sparing highlights on dark surfaces |

- **Wordmark:** "Brainum" in Pacifico — used only for the logo (`font-logo`).
- **Type:** Geist for UI and copy (`font-sans`), Geist Mono for labels and numbers (`font-mono`).
- **Motif:** blueprint grid lines (`bg-blueprint`, `bg-grid-light`).

## Content still to replace before launch

Search the codebase for `PLACEHOLDER` and `TODO(`:

- Case studies (Fleetline, Kora Health, Ledgerly) and their results — sample content
- Stats band numbers and the testimonial
- Phone number, email domain and social links in `content/site.ts`
- Newsletter form (not connected to a provider yet — it only shows a confirmation)
- Team members, founding story (`content/company.ts`, `/about`), and blog author names
- Privacy and Terms pages are drafts that need legal review
- Resend API key for the contact form

## Notes

- `next.config.ts` limits the Tailwind Turbopack loader to global stylesheets. CSS Modules must not go through it, or their class names lose scoping.
- Animations respect `prefers-reduced-motion`, and scroll-revealed content stays visible without JavaScript.
