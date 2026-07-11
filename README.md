# StayPilot

Property and stay management platform — project foundation.

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (components.json configured, `Button` installed)
- [Supabase](https://supabase.com) (`@supabase/supabase-js` installed — **not connected yet**)
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) (via `@hookform/resolvers`)
- ESLint 9 (flat config) + Prettier (with Tailwind class sorting)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack) |
| `npm run build`        | Production build                 |
| `npm run start`        | Serve the production build       |
| `npm run lint`         | Run ESLint                       |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

## Folder Structure

**Architecture Freeze v1.0** — this structure is final. Do not restructure it.

```
src/
  app/                  # App Router routes (thin — compose feature components)
    layout.tsx
    page.tsx            # Home page
    globals.css         # Tailwind + shadcn/ui theme tokens
  components/
    ui/                 # shadcn/ui components (managed by the shadcn CLI)
    layout/             # Shared layout components (header, footer, ...)
  features/             # Feature modules — see src/features/README.md
    property/           # components/ data/ repositories/ types/ (+ hooks/ schemas/ services/ reserved)
    trip/               # components/ data/ types/ (+ hooks/ schemas/ services/ reserved)
    voting/             # structure reserved — not implemented yet
  shared/
    hooks/              # Global React hooks
    lib/                # Global utilities
      utils.ts          # cn() helper (shadcn/ui)
      format.ts         # formatPrice / pluralize / formatDateRange
      supabase/         # Supabase client setup (placeholder — not implemented)
    types/              # Global TypeScript types
  config/
    site.ts             # Site metadata
```

Each feature exposes its public API through an `index.ts`. Feature-specific hooks, types, schemas, and services live inside the feature; only genuinely global code goes in `src/shared`. **No feature may import another feature directly** — shared code moves to `src/shared`. See [src/features/README.md](src/features/README.md) for the full rules.

## Conventions

- **Path alias**: import from `@/*` (maps to `src/*`), e.g. `import { cn } from "@/shared/lib/utils"`.
- **Feature imports**: only via the public API (`@/features/<name>`); deep imports are blocked by ESLint, and cross-feature imports are forbidden entirely.
- **Adding UI components**: `npx shadcn@latest add <component>` (aliases in `components.json` already point to `src/shared/lib` and `src/shared/hooks`).
- **Forms**: React Hook Form + Zod schemas (`zodResolver` from `@hookform/resolvers/zod`). Keep schemas in the owning feature's `schemas/` folder.
- **Environment variables**: copy `.env.example` to `.env.local`. Supabase values are placeholders until the backend phase.

## Intentionally Not Implemented

This is the foundation only. The following are out of scope for now:

- Authentication
- Database / Supabase connection
- API routes
- AI features
