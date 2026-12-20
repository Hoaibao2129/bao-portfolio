# Portfolio

Single-page portfolio for Nguyen Van Hoai Bao — React 19 + Vite + TypeScript, CSS Modules.

- `npm run dev` / `npm run build` / `npm test` (Vitest).
- Copy lives in `src/locales/en.json` and `src/locales/vi.json`; both must keep the same keys (`locales.spec.ts` checks this). Components read it through `useI18n()`, never hard-coded strings.
- Colors and fonts are CSS variables in `src/styles/tokens.css` (light default, `[data-theme='dark']` overrides). Shared motion classes are in `src/styles/animations.css`.
- Components: `components/ui` (generic, reusable), `components/layout` (page chrome, `Section`), `sections/` (one folder per page section). Each folder has `Name.tsx`, `Name.module.css`, `index.ts`.
- Avatar image: `src/images/avatar.jpg`, imported in `sections/Hero` (initials fallback if it fails to load).
