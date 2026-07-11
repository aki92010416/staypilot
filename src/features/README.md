# Features

**Architecture Freeze v1.0.** Each feature is a self-contained module. This layout is final —
do not restructure it.

The initial feature domains are exactly: `property`, `trip`, `voting`. Do not add new domains
(e.g. recommendation) without an explicit decision.

Keep everything a feature needs inside its own folder:

```
features/
  <feature-name>/
    components/   # UI components used only by this feature
    data/         # Mock/static data owned by this feature
    hooks/        # React hooks used only by this feature
    repositories/ # Data-access interface + implementations (e.g. mock, later Supabase)
    schemas/      # Zod validation schemas
    services/     # Data access / business logic for this feature
    types/        # TypeScript types/interfaces
    index.ts      # Public API of the feature (re-exports)
```

`data/` and `repositories/` are added per feature only when that feature needs them.

Rules:

- **No feature may import another feature.** Not even through its `index.ts`. If two features
  need the same code, move it to `src/shared` (or `src/components` for shared UI).
- Feature-specific hooks, types, schemas, and services stay inside the feature — never in
  `src/shared`.
- App code (`src/app`) imports a feature only through its public API: `@/features/<name>`.
  Deep imports (`@/features/<name>/components/...`) are blocked by ESLint.
- Route files in `src/app` stay thin: they compose feature components, they don't hold logic.
