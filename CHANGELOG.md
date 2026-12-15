# Changelog

## 0.1.1 — 2026-12-15

### Added

- An automated accessibility test (`src/App.a11y.test.tsx`) that runs axe-core's WCAG 2.x A and AA
  rules over the landing page and studio. Colour contrast is not covered: jsdom has no layout, so
  that still needs a browser check (see `docs/QA.md`).
- CI (`npm run check` and `npm audit`), Dependabot, issue forms, a pull request template and
  `SECURITY.md`.

### Fixed

- The Settings button in the studio rail had `role="tab"` outside any tab list. It now sits in its
  own tab list (same position on screen).
- The decorative "Define, route, execute, verify" band had an `aria-label` on a plain `div`, which
  assistive tech ignores. It is now `role="img"`.
- Updated dependencies to clear four `npm audit` advisories (one critical, one high), in `vitest`,
  `ws` and `cross-spawn`.

## 0.1.0

Front-end prototype: landing page, studio, simulated runs with planner review and repair.
