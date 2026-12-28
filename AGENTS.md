# AGENTS.md

All commands run from `frontEnd/`. The project is a Next.js 14 App Router site (no `src/` dir, no `pages/`). Path alias `@/*` = `frontEnd/*`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Build (ESLint & TS errors silenced in next.config.mjs) |
| `npm run lint` | ESLint via `next lint` |
| `npm start -p 5000` | Production server |

No test framework configured.

## Architecture

- **Auth**: NextAuth v4 Credentials provider, JWT sessions, signIn at `/auth/login`. Guard done client-side via `DashboardAuthGuard` — no `middleware.ts`.
- **Database**: Supabase PostgREST (`lib/supabase.ts`, `lib/db.ts`) using `SUPABASE_URL` + `SUPABASE_SECRET_KEY` server-side. Tables `users` and `posts` live in Supabase; `initUsersTable()`/`initPostsTable()` are no-ops kept for existing callers.
- **Blog storage**: Posts live in Supabase; cover images upload to the public `blog-covers` Storage bucket as optimized WebP via `sharp` (`lib/storage.ts`, `POST /api/blog/upload`). Multiple reference links are stored in the existing `posts.tags` TEXT column as `{"tags":[...],"links":[...]}` (legacy rows store a plain tag array). `content/blog/[slug]/index.md` remains for legacy markdown content.
- **AI**: Groq `llama-3.3-70b-versatile` for article gen (marker-based extraction: `---TITLE---`/`---CONTENT---`). Cloudflare Workers AI Stable Diffusion for cover images.
- **Styling**: `styles/globals.css` (NOT `app/globals.css`). Tailwind config in `tailwind.config.js` (JS, not TS as `components.json` claims). Brand colors via `brand-*` tokens. Includes `@tailwindcss/typography` plugin.
- **No dark mode**: `defaultTheme="light"`.
- **Fonts**: Plus Jakarta Sans (heading), Inter (body) via `next/font/google`.

## Key quirks

- Footer is `"use client"` (onMouseEnter/onMouseLeave). `ConditionalFooter` hides it on `/dashboard`, `/admin`, `/auth`.
- `next.config.mjs` ignores both TS errors and ESLint during build (`ignoreBuildErrors: true`, `ignoreDuringBuilds: true`) and sets `images.unoptimized: true` (no image optimization for Vercel).
- Cover image API handles both `image/*` Content-Type (raw PNG) and JSON with base64.
- `robots.ts` disallows `/admin/`, `/dashboard/`, `/api/`, `/auth/`.
- `prompt_for_ai.md` at `frontEnd/` root contains the original business requirements used to generate the site — consult it for business info, service descriptions, and contact/social links.

## Required env vars (`.env.local`)

```
GROQ_API_KEY
CLOUDFLARE_ACCOUNT_ID
CLOUDFLARE_API_TOKEN (or PIXAZO_API_KEY)
SUPABASE_URL
SUPABASE_SECRET_KEY
NEXTAUTH_SECRET
NEXTAUTH_URL
GMAIL_USER + GMAIL_APP_PASSWORD (contact form)
```
