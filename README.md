# Raman

AI-assisted job search workspace built with Next.js, Supabase, and Gemini.

Raman helps users:
- upload and analyze resumes
- analyze job descriptions against a chosen resume
- track job applications with status and notes
- view AI-generated insights for both resumes and jobs

## Features

- **Resume pipeline**
  - upload PDF resume to Supabase Storage
  - run AI extraction and scoring
  - save analyzed resume record to database
- **Job pipeline**
  - add a job manually (or enrich fields via AI analysis)
  - generate match score, strengths/gaps, missing keywords, and action plan
  - track application status and notes
- **Dashboard UX**
  - paginated and filterable job list
  - resume list with delete + secure download
  - localized UI with `next-intl` (currently `en`)
- **Security**
  - Supabase auth-required routes
  - user-scoped database and storage access patterns
  - server actions for privileged operations

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling/UI:** Tailwind CSS v4, Base UI primitives, Lucide icons
- **Data fetching:** TanStack React Query
- **State:** Zustand (job creation flow)
- **Backend services:** Supabase (Auth, Postgres, Storage)
- **AI:** Google Gemini via `@google/generative-ai`
- **Validation:** Zod
- **i18n:** next-intl

## Project Structure

```text
src/
  app/
    (auth)/login
    (dashboard)/
      jobs/
      resumes/
  actions/              # Server actions (auth, jobs, resumes, AI)
  hooks/queries/        # React Query hooks for actions
  store/                # Zustand stores
  components/
    ui/                 # Design system primitives
    shared/             # Shared app components + AI cards
  lib/
    supabase/           # Browser/server Supabase clients
messages/
  en.json               # Translations
```

## Prerequisites

- Node.js 20+
- npm 10+
- Supabase project
- Google AI API key (Gemini)

## Environment Variables

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_publishable_key
AI_API_KEY=your_google_ai_api_key
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

## Supabase Setup

### 1) Storage bucket

Create a private bucket named `cvs`:
- allowed file type: `application/pdf`

Raman uses this path convention:
- `cvs/{user_id}/pending/` - temporary uploads
- `cvs/{user_id}/processed/` - finalized resumes

### 2) Enable cron extension

Run in Supabase SQL editor:

```sql
CREATE EXTENSION IF NOT EXISTS pg_cron;
GRANT USAGE ON SCHEMA cron TO postgres;
```

### 3) Auto-clean pending uploads

Deletes files older than 24h in `pending/`:

```sql
SELECT cron.schedule(
  'clear-pending-uploads',
  '0 0 * * *',
  $$
  DELETE FROM storage.objects
  WHERE bucket_id = 'cvs'
    AND name LIKE '%/pending/%'
    AND created_at < NOW() - INTERVAL '1 day';
  $$
);
```

### 4) Storage RLS policy

Scope storage access to authenticated user folder:

```sql
(bucket_id = 'cvs'::text)
AND (auth.uid() = (storage.foldername(name))[1]::uuid)
```

Recommended operations: `SELECT`, `INSERT`, `DELETE` for role `authenticated`.

## Authentication and Route Protection

- Session refresh + route protection is handled in `src/proxy.ts`.
- Unauthenticated users are redirected to `/login`.
- Server actions that require auth use `getSessionUser()` and fail fast on missing user.

## Data Flow Overview

### Resume flow
1. Upload PDF to `cvs/{user}/pending/...`
2. `analyzeResumeAction` reads file and sends it to Gemini
3. `addResumeAction` stores analysis and moves file to `processed/`
4. Query hooks invalidate and refresh UI

### Job flow
1. Fill job form (Zustand-backed)
2. Optional AI match via `JobMatchAction`
3. `addJobAction` saves job + analysis
4. `updateJobAction` updates only `status` and `notes`

## Internationalization

- Messages live in `messages/*.json`
- `next-intl` request config reads locale from cookie (`locale`), default `en`
- Current repository ships with English messages only

## Notes for Contributors

- Use existing query hooks in `src/hooks/queries` for server action integration.
- Keep server-side input/output validation with Zod in actions.
- Preserve user-scoped access for all database/storage operations.
- Prefer adding translation keys over hardcoded UI strings.

## Deployment

Raman can be deployed on any Node-compatible platform (e.g., Vercel).

Before deploying:
- set all environment variables
- ensure Supabase bucket + RLS policies are in place
- run `npm run build` locally to verify production readiness

## License 🏹

Yondu is open-source software licensed under the [MIT License](LICENSE). 
Feel free to use it, just keep the arrow pointing in the right direction!