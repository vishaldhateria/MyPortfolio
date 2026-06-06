# AI Content Personal Brand Website

A Next.js + Payload CMS site for publishing AI articles, playbooks, prompts, templates, case studies, and contact leads.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS plus shadcn/ui components
- Payload CMS 3
- PostgreSQL via `@payloadcms/db-postgres`
- Payload local uploads for development
- Optional Vercel Blob uploads in production when a Blob token is configured

## Local setup

1. Use Node 20 or newer:

```bash
source $HOME/.nvm/nvm.sh
nvm use 20
```

2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and set the database URI, Payload secret, public server URL, and optional Vercel Blob token.

4. Generate Payload assets and types:

```bash
npx payload generate:importmap
npx payload generate:types
```

5. Seed local/sample content:

```bash
npm run seed
```

Default seed admin credentials are `admin@example.com` / `change-me-in-production` unless overridden with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env`.

6. Run locally:

```bash
npm run dev
```

Open the public site on localhost port 3000 and the Payload admin at `/admin`.

## Scripts

```bash
npm run dev      # Start development server
npm run lint     # ESLint
npm run build    # Production build using webpack fallback
npm run start    # Start production build
npm run seed     # Seed admin user and sample content
```

`npm run build` uses `next build --webpack` because the default Next 16 Turbopack build hit a native panic on this machine. The webpack build, TypeScript check, static generation, and smoke checks pass.

## Implemented features

- Payload admin route group and REST/GraphQL API routes
- Collections: Users, Articles, Playbooks, Prompts, Templates, Case Studies, Leads, Media, Files
- Auto-generated slugs for content collections
- Admin dashboard content stats widget
- Homepage with featured content sections
- Public listings and detail pages for articles, playbooks, prompts, templates, and case studies
- Prompt copy-to-clipboard UX
- Template download/request-access behavior
- Contact form that creates Lead records
- SEO metadata for public pages and dynamic content pages
- Seed script with one published and one draft sample item per content type
- Payload sharp integration for image processing
- Optional Vercel Blob storage plugin when production credentials are present

## Verified locally

These checks were run successfully:

```bash
npx payload generate:importmap
npx payload generate:types
npm run lint
npm run seed
npm run build
```

Production server smoke checks returned HTTP 200 for:

- `/`
- `/articles`
- `/articles/ai-workflow-published`
- `/playbooks`
- `/playbooks/content-engine-published`
- `/prompts`
- `/prompts/technical-editor-published`
- `/templates`
- `/case-studies`
- `/admin`
- `/admin/login`
- `/api/articles`
- `/api/prompts`

Admin API login was verified with the seeded admin credentials through the Payload users login endpoint.

## Deployment notes

Required Vercel environment variables:

- Database connection URI
- Payload secret
- Payload public server URL
- Optional Vercel Blob read/write token for persistent production uploads

Vercel deployment was prepared locally, but this machine does not currently have Vercel CLI authentication configured and no Vercel token is available in the environment. Complete production deployment by authenticating Vercel and running:

```bash
npx vercel link
npx vercel env add DATABASE_URI production
npx vercel env add PAYLOAD_SECRET production
npx vercel env add PAYLOAD_PUBLIC_SERVER_URL production
npx vercel env add BLOB_READ_WRITE_TOKEN production # optional
npx vercel --prod
```

Alternatively, import the GitHub repository in the Vercel dashboard and configure the same environment variables there.
