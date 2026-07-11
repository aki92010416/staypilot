# Changelog

All notable changes to StayPilot are documented in this file.

## v0.2.0 — 2026-07-11

MVP: the complete accommodation decision flow for one trip, powered by mock data.

### Added

- **Property Card** — reusable card (image, platform, rating, prices, key facts) linking to the property detail page.
- **Property Detail** — full listing view at `/property/[propertyId]`: header, cover image, price summary, facts, description, amenities, and source link.
- **Property Data Layer** — `PropertyRepository` interface with a mock implementation as the single source of property data.
- **Trip Dashboard** — `/trips/[tripId]`: trip header, summary (nights / travelers / properties), and accommodation candidate cards with Compare, Vote, and Decision links.
- **Comparison** — `/trips/[tripId]/compare`: side-by-side comparison table on desktop, stacked sections on mobile, driven by the comparison domain model.
- **Ranking Voting** — `/trips/[tripId]/vote`: ranking-based votes from four voters scored with Borda Count and displayed as a ranked result table.
- **Rule-based Decision Engine** — `/trips/[tripId]/decision`: deterministic winner selection (highest vote score, then higher rating, then lower total price) with the final ranking.

## v0.1.0 — 2026-07-09

### Added

- Project foundation: Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, ESLint, Prettier, and the feature-based architecture (Architecture Freeze v1.0).
