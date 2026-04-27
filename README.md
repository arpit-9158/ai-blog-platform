# AI Blog Desk

An internship-level AI blogging platform built with Next.js App Router, Supabase Auth, Supabase Database, and Google Gemini API.

## Architecture

The app uses Next.js for both frontend and backend. Pages in `src/app` render the UI, Server Actions in `src/app/actions` handle mutations, and Supabase stores users, roles, posts, comments, and generated summaries.

Supabase Auth manages signup, login, logout, and session cookies. Supabase Row Level Security protects database access. Server Actions repeat role and ownership checks so a user cannot bypass permissions by calling an action directly.

Gemini summary generation runs only on the server in `src/lib/gemini.ts`, so `GEMINI_API_KEY` is never sent to the browser. When a post is created or its title/body changes, the server asks Gemini for a roughly 200-word summary and stores it in the `posts.summary` column.

## Folder Structure

```txt
src/
  app/
    actions/              Server Actions for auth, posts, comments
    admin/                Admin-only management screens
    author/               Author workspace and post editor
    posts/[id]/           Public post detail and comments
    (auth)/               Login and signup routes
    layout.tsx            Root layout with shared header
    page.tsx              Public listing with search and pagination
    globals.css           Tailwind and shared component classes
  components/             Reusable forms, cards, header, pagination
  lib/
    supabase/             Supabase SSR client and Proxy session refresh
    auth.ts               Current profile, role checks, ownership helpers
    posts.ts              Data access for posts and comments
    gemini.ts             Server-only Gemini REST integration
    types.ts              Shared TypeScript models
supabase/schema.sql       Tables, triggers, indexes, and RLS policies
.env.example              Required environment variables
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a Supabase project.

3. Open the Supabase SQL editor and run:

```bash
supabase/schema.sql
```

4. Copy environment variables:

```bash
copy .env.example .env.local
```

5. Fill in `.env.local`:

```txt
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.0-flash
```

6. Start development:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Roles

- `viewer`: can read posts and add comments.
- `author`: can create posts and edit/delete only their own posts.
- `admin`: can edit/delete all posts and delete comments.

Signup allows `viewer` and `author`. Create admins manually in Supabase by updating `profiles.role` to `admin`.

```sql
update public.profiles
set role = 'admin'
where id = 'USER_UUID';
```

## Viva Notes

- Server Components fetch data close to the database and keep client JavaScript smaller.
- Client Components are used only for interactive forms with pending/error states.
- Server Actions are used instead of API routes for form submissions because they integrate directly with App Router forms.
- RLS is the database-level safety net, while `requireRole` and `canManagePost` give clear application-level authorization.
- The Gemini API key is server-only. Only the generated summary is stored and displayed.
- Search and pagination use URL query parameters, so pages are shareable and reload-safe.

## Deployment

Deploy to Vercel with the same environment variables from `.env.local`. Run `npm run build` before deployment to catch TypeScript and Next.js errors.
