# 07 — UI/UX Design

- **Admin dashboard** — embedded SPA served at `/` via `rust-embed`; manages
  collections, records, files, auth users, settings. No separate deploy.
- **Docs site** — `packages/landing/docs/` rendered by the Next.js landing
  app at `/docs` on GitHub Pages: concepts, API reference, deployment
  guides.
- **Demo app** — `packages/app` (`@backers/app`, :3001) is a live SPA that
  exercises `@backers/sdk` end-to-end against a running `backers serve`.
- **Design system** — Tailwind + DaisyUI consistent with other
  `hieudoanm/*` properties.
