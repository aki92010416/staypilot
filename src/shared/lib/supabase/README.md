# Supabase

Placeholder for Supabase client setup. `@supabase/supabase-js` is installed but intentionally
not wired up yet — no client is created and no environment variables are read.

When the backend phase starts, add:

- `client.ts` — browser client (`createClient` with `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- `server.ts` — server-side client for Server Components / Route Handlers

See `.env.example` at the project root for the expected environment variables.
