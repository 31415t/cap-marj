# Agent instructions

## Project

- This is a TypeScript and React 19 single-page application built with Vite, vite-react-ssg, Tailwind CSS 4, and React Router 6.
- Source code is under `src/`; feature pages live in `src/features`, reusable components in `src/shared/ui`, seed data in `src/data/seed`, and contracts/adapters in `src/data`.
- Routes are declared in `src/App.tsx`; static team routes come from `src/data/seed/equipe.json`.
- Use npm scripts: `npm run dev`, `npm run test`, `npm run lint`, and `npm run build`.

## Architecture and conventions

- Keep content access behind `src/data/ports/content.ts` and `getContentRepository()`; do not add direct JSON or network access inside components.
- Preserve existing feature/page boundaries and reusable UI patterns. Prefer a component in `src/shared/ui` when behavior is reused.
- Use React function components, explicit prop interfaces, `useEffect` with complete dependencies, and stable keys for mapped items.
- Preserve the existing design tokens in `src/shared/styles/tokens.css`. Reuse `text-*`, `bg-*`, `border-*`, font, spacing, and radius utilities already established in components.
- Do not add dependencies unless the task requires one and the user approves it.
- Keep French user-facing copy consistent and avoid introducing English copy into visible UI.

## Accessibility and markup

- Preserve heading levels and semantic roles. Do not turn an `h1` or `h2` into a `div` or stylistic span.
- Decorative Lucide icons should normally use `aria-hidden="true"`; meaningful icons need an accessible label or accompanying text.
- Maintain keyboard operability, visible focus states, form labels, button types, and `alt` text conventions.
- Preserve existing page landmarks and do not alter `Header.tsx`, `Footer.tsx`, or `PageLayout.tsx` unless the task explicitly requires it.

## Styling

- Use Tailwind utility classes and existing custom tokens rather than adding CSS for one-off values.
- Keep responsive behavior in the existing `sm`, `md`, and `lg` patterns.
- Avoid modifying `src/shared/styles/tokens.css` unless a design-token change is explicitly requested.

## Testing and validation

- Run the smallest relevant test file first, then `npm run test` and `npm run build` for cross-cutting changes.
- Add focused Vitest/Testing Library coverage for new behavior; test semantic roles and accessible names, not implementation details.
- Run `npm run lint` when changing TypeScript or JSX across the project.
- Do not edit generated `dist/` output or lockfiles unless the task explicitly requests it.
