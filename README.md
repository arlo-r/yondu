<p align="center">
  <img src="assets/demo.gif" alt="Yondu Project Demo" style="width: 100%; max-width: 100%;">
</p>

# Yondu 🏹

AI-assisted job search workspace built with Next.js, Supabase, and Google Gemini.  
Yondu acts as your "Yaka Arrow" in the job market—precisely targeting the right opportunities through AI-driven analysis.

Yondu helps users:
- **Analyze Resumes:** Deep-dive into PDF resumes using LLMs.
- **Job Matching:** Compare job descriptions against specific resumes to find gaps.
- **Track Lifecycle:** Manage the entire job application pipeline in one dashboard.
- **AI Insights:** Generate actionable plans and missing keywords for every application.

## Features

- **Resume Pipeline**
  - Secure PDF uploads to Supabase Storage.
  - Automated AI extraction, scoring, and data persistence.
- **Job Pipeline**
  - Manual entry or AI-powered enrichment from raw descriptions.
  - Match scoring, SWOT-style strengths/gaps analysis, and "Action Plans".
- **Dashboard UX**
  - High-performance filtered job lists and resume management.
  - Localized UI ready for global use (built with `next-intl`).
- **Security**
  - Strict Row Level Security (RLS) for user-scoped data.
  - Server Actions with robust validation for all privileged operations.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling/UI:** Tailwind CSS v4, Shadcn UI, Coss UI, Lucide icons
- **Data fetching:** TanStack React Query
- **State Management:** Zustand
- **Backend:** Supabase (Auth, Postgres, Storage)
- **AI Engine:** Google Gemini via `@google/generative-ai`
- **Validation:** Zod
- **i18n:** next-intl

## Prerequisites

- Node.js 20+
- Docker Desktop (Required for Supabase CLI migrations)
- Supabase Project
- Google AI API key (Gemini)

## Environment Variables

Create a `.env` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
AI_API_KEY=your_google_ai_api_key
```

# Getting Started

## Install dependencies
```bash
npm install
```

## Database Setup (Supabase CLI)
Link your local environment to your remote project and push the schema:

```bash
npx supabase link --project-ref your-project-id
npx supabase db push
```

## Run the development server
```bash
npm run dev
```

---

# Database & Storage Configuration

Yondu automates most of the setup through migrations, but ensure the following are active:

- **Storage Bucket**: Create a private bucket named `cvs`.
- **Extensions**: The project requires `pg_cron` for automated cleanup of the `pending/ upload` folder. This is included in the provided migrations.
- **RLS Policies**: Access is strictly limited to the owner of the data using `auth.uid()`.

---

# Data Flow Overview

## Resume Flow

1. Upload PDF to `cvs/{user}/pending/`
2. `analyzeResumeAction` processes the file through Gemini
3. `addResumeAction` saves the JSON analysis and moves the file to `processed/`

## Job Flow

- Job data is managed via Zustand during the creation wizard
- `JobMatchAction` triggers a comparison between a specific job and a selected resume
- Application status and notes are tracked in the dashboard

---

# Internationalization

- **Current locale**: English (`en`)
- **Translation files**: `messages/*.json`
- Configured via `next-intl` to support future locales (e.g., German `de`)


## License 🏹

Yondu is open-source software licensed under the [MIT License](LICENSE). 
Feel free to use it, just keep the arrow pointing in the right direction!