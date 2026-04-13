# Architecture

This repository will host a beginner-focused Python learning site built with Next.js App Router, TypeScript, Tailwind, and an in-browser Pyodide runtime. The content model is static and file-backed so lessons and reference entries can be extended without changing route code, while interactive progress stays client-side in `localStorage`.

## Product Direction

- Build an original, beginner-friendly learning experience inspired by the broad structure of a tutorial site, not by W3Schools branding, copy, or visual design.
- Keep the information architecture simple: a welcoming home page, lesson pages with a persistent sidebar, a searchable reference, and a progress dashboard.
- Treat the lesson content as curated seed data stored in typed modules so new lessons can be added by appending content files instead of editing page logic.

## Technical Direction

- Use Next.js App Router with `src/` layout to keep product code separate from the harness docs and scripts.
- Render lesson and reference content from typed data modules under `src/content/`.
- Isolate Python execution in a dedicated worker that owns the single Pyodide interpreter for the app session.
- Store quiz, challenge, and lesson completion state in a client-side progress store synchronized to `localStorage`.
- Keep server usage minimal in v1. The app is primarily a static learning experience with client-side interactivity layered on top.

## Planned Route Surface

- `/`: marketing-style home page with feature highlights and lesson entry points
- `/lessons/[slug]`: lesson reader with sidebar, "Try It" editor, quiz, and challenge
- `/reference`: searchable Python reference
- `/dashboard`: progress summary with per-lesson completion state

## Planned File Shape

```text
src/
  app/
    dashboard/page.tsx
    lessons/[slug]/page.tsx
    reference/page.tsx
    layout.tsx
    page.tsx
    globals.css
  components/
    dashboard/
    editor/
    layout/
    lesson/
    reference/
    ui/
  content/
    lessons/
      index.ts
      python-intro.ts
      variables-and-types.ts
      strings-and-text.ts
      lists-and-loops.ts
      conditionals.ts
      functions.ts
      dictionaries.ts
      modules.ts
      file-io.ts
      practice-patterns.ts
    reference/
      entries.ts
  lib/
    progress/
    python/
    lessons/
    utils/
public/
  pyodide-worker.js
```

The detailed product design and task plan live in:

- `docs/plans/2026-04-12-python-learning-site-design.md`
- `docs/plans/2026-04-12-python-learning-site.md`
