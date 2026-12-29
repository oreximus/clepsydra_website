# AGENTS.md

All commands run from `frontEnd/`. The project is a Next.js 16 App Router site (no `src/` dir, no `pages/`). Path alias `@/*` = `frontEnd/*`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (Webpack) |
| `npm run build` | Production build with lint, contact tests, and Next.js type checks |
| `npm run lint` | ESLint on app code |
| `npm start -p 5000` | Production server |

Contact regression tests use Node’s built-in runner via `npm test`.

## Architecture

- **Auth**: NextAuth v4 Credentials provider, JWT sessions, signIn at `/auth/login`. Naman manages private writer and publisher accounts from Blog Team. Writers save their own drafts. Publishers can also publish and schedule their own posts. Public signup is closed. Role checks use the current database role.
- **Database**: Supabase PostgREST (`lib/supabase.ts`, `lib/db.ts`) using `SUPABASE_URL` + `SUPABASE_SECRET_KEY` server-side. Tables `users` and `posts` live in Supabase; `initUsersTable()`/`initPostsTable()` are no-ops kept for existing callers.
- **Blog storage**: Posts live in Supabase; cover and inline images upload to the public `blog-covers` Storage bucket as optimized WebP via `sharp` (`lib/storage.ts`, `POST /api/blog/upload`). Multiple reference links are stored in the existing `posts.tags` TEXT column as `{"tags":[...],"links":[...],"pinnedAt":...}` (legacy rows store a plain tag array). `content/blog/[slug]/index.md` remains for legacy markdown content.
- **Blog pins**: Up to six published posts can be pinned. Apply `frontEnd/supabase/migrations/20261228000100_blog_pin_limit.sql` to the deployment database for concurrent pin enforcement. Moving a post to drafts frees its pin.
- **Blog scheduler**: `posts.scheduled_at` stores UTC. Blog pages, covers, and sitemap only expose publish-enabled posts once their scheduled time passes. Apply `frontEnd/supabase/migrations/20261228000200_blog_schedule_and_roles.sql` before deploying.
- **AI**: Groq `llama-3.3-70b-versatile` for article gen (marker-based extraction: `---TITLE---`/`---CONTENT---`). Cloudflare Workers AI Stable Diffusion for cover images.
- **Styling**: `styles/globals.css` (NOT `app/globals.css`). Tailwind config in `tailwind.config.js` (JS, not TS as `components.json` claims). Brand colors via `brand-*` tokens. Includes `@tailwindcss/typography` plugin.
- **No dark mode**: `defaultTheme="light"`.
- **Fonts**: Plus Jakarta Sans (heading), Inter (body) via `next/font/google`.

## Key quirks

- Footer is `"use client"` (onMouseEnter/onMouseLeave). `ConditionalFooter` hides it on `/dashboard`, `/admin`, `/auth`.
- Public portfolio cards use local WebP screenshots. Live frames load on request inside the preview dialog. Technology logos are local SVG assets.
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
BREVO_SMTP_USER + BREVO_SMTP_KEY (contact form)
```
