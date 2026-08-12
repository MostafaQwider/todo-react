# Todo Web

A modern Todo application built with React and Vite, backed by Supabase for real-time data persistence.

## Features

- Add, toggle, and delete todos
- Data persisted in Supabase (Postgres)
- Optimistic UI updates with automatic rollback on errors
- Client-side caching and background refetching via TanStack Query

## Tech Stack

- [React 19](https://react.dev)
- [Vite](https://vite.dev)
- [TanStack Query](https://tanstack.com/query)
- [Supabase](https://supabase.com)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Supabase](https://supabase.com) project with a `todos` table:

```sql
create table todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  is_completed boolean not null default false,
  created_at timestamptz not null default now()
);
```

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/MostafaQwider/todo-react.git
   cd todo-web
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env
   ```

4. Fill in your Supabase credentials in `.env`:

   ```
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`.

> **Note:** The current user is hardcoded in `src/core/constants/config.js` via `CURRENT_USER_ID`. Update it to match a user record in your `todos` table.

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm run dev`    | Start the development server       |
| `npm run build`  | Build the app for production       |
| `npm run preview`| Preview the production build       |
| `npm run lint`   | Lint the codebase with Oxlint      |

## Project Structure

```
src/
├── core/
│   ├── constants/    # App-wide constants
│   └── supabase/     # Supabase client setup
├── features/
│   └── todos/
│       ├── components/  # UI components
│       ├── hooks/       # TanStack Query hooks
│       └── services/    # Supabase data access layer
└── main.jsx
```
