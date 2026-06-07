# PoE2 Resistance Tracker

## Stack
- React 19 + Vite + TypeScript + Tailwind CSS v4
- Vitest + React Testing Library
- localStorage persist (500ms debounce)
- Deploy: GitHub Pages via GitHub Actions

## Commands
- `npm run dev` — dev server (Vite)
- `npm run build` — production build
- `npm test` — run Vitest
- `npm run lint` — ESLint

## Project Structure
- `src/types/` — TypeScript type definitions
- `src/utils/` — pure functions (calculations, storage)
- `src/hooks/` — React hooks (state management)
- `src/components/` — React components (EquipmentCard, etc.)
- `tests/` — Vitest test files

## Conventions
- No global state libraries — useState/useReducer in App
- Derived data with useMemo, never duplicate state
- localStorage saves with 500ms debounce
- Mobile-first responsive design
- Tests required for calculation logic
- Components have `.tsx` extension, pure utils `.ts`
- Use `cn()` utility from `clsx` + `tailwind-merge` for conditional classes
