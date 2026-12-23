# Project Architecture

Michael Any’s portfolio is a responsive, single-page PWA in English and Russian.

## Project Layout

- Group components and styles by page or domain in `src/components/`. Use `base/`
  for the app shell and `common/` for shared components.
- Define routes in `src/components/App.tsx`, lazy-load pages and use the import
  aliases in `tsconfig.json`.
- Keep shared data and large content collections in `src/data/`. Keep page-specific
  UI configuration, JSX and event handlers with the page.
- Update both dictionaries in `src/translations/` (`en.ts` and `ru.ts`) together.
- Keep i18n setup, constants and shared types (`types.ts`) in `src/utils/`.
  Group helpers by domain, as in `laptop/`.
- Keep [icons](icons.md) in `src/assets/icons/` and bundled images in
  `src/assets/images/`, including laptop logos in `main-technologies/`.
  `public/` serves assets from the site root. Playwright tests live in `tests/`.

## Portfolio and Technology Data

- Define project slugs in display order with their colors and companies in
  `projectMeta.ts`. Route colors and `projectCounts.ts` use this metadata.
- Use the same slugs in `projects.ts` for titles, types and logos and in
  `projectDetails.ts` for years, tools, links, translation values and screenshots.
  Only the individual project page imports `projectDetails.ts`.
- Import technology titles and shared links from `technologyMeta.ts`. Use
  `technologies.ts` for the full catalog and groups.
- Include major technologies used throughout the portfolio owner’s career,
  even if they are no longer popular. Omit small utility libraries.

### Technology Logos

Use the [update-tech-logos skill](../.agents/skills/update-tech-logos/SKILL.md)
for the workflow and preview checks.

- When adding or updating a technology logo, follow any redirects and verify
  that the catalog link opens the technology’s official homepage.
- Check the hover highlight against the logo in both themes. Update the
  technology’s `color` in `technologies.ts` if another [accent](colors.md#accents)
  fits better. The same accent applies to technology chips.
- Keep catalog logos in `public/assets/technologies/`. For each new or updated
  logo, export one SVG or a pair of lossless WebP files for raster artwork
  (`logo.webp` and `logo@2x.webp`). When replacing a logo, remove its old files
  once no references remain.
- Prefer official brand symbols without text when available. Set SVG width
  and height to 100 and use `viewBox="0 0 100 100"`. Center the visible artwork
  on both axes and scale it proportionally until its longer side fills the
  canvas. Optimize with ImageOptim and compare the rendering before and after
  optimization.
- If a logo needs a dark theme variant, export it separately, even for
  monochrome logos. Use `logo-dark.svg` or both `logo-dark.webp` and
  `logo-dark@2x.webp`. In `technologies.ts`, list the default files in `images`
  and the optional dark variant in `darkImages`, standard size first. Omit
  `darkImages` to use the same artwork for both themes.

## Components and State

- Extract components with distinct structure, logic or state.
  Reuse `Section`, `Sections`, `Animate`, `Panel` and `ExpandAction`. Prefer MUI
  props, states and transitions. Use `Stack` for rows and columns, `Grid` for
  grids, semantic HTML for text and local SCSS for custom layouts.
- Render repeated UI with `map`. Keep state local and pass props explicitly.
  Form drafts and laptop controls belong to their pages.
- `StoreProvider` retains the project filter, video sort order, expanded sections
  and timeline step across routes until reload. A valid portfolio URL hash
  overrides the stored filter.
- The sidebar and drawer share vertical `Navigation` tabs. Filters and sorting
  use horizontal `FilterTabs`. Both use MUI Tabs with custom animated indicators.
- On return to Home, defer laptop setup until the navigation animation finishes.
  Use the same WebP poster during loading and when the scene is unavailable.

## Styles and Layout

- In `src/styles/`, define [colors](colors.md) in `colors.ts`, other tokens in
  `tokens.ts` and MUI defaults in `theme.ts`. Apply local MUI overrides at the
  point of use.
- Keep heading balance (`h1`–`h4`) and native link and image behaviour in
  `base.scss`. Disable image dragging on swipeable slides.
- Use `partials.scss` for reusable single-element classes. Extract repeated
  markup with styled children into a component with its own adjacent SCSS file.
- Use `medium` duration and `inOut` easing for preloader exit and content reveal.
- Use `Sections` for split pages. When two `28rem` columns no longer fit beside
  the sidebar, `App` stacks them and switches to the header.
- Set `VITE_NEW_YEAR_MODE=true` before building to enable the garland, snow
  and Santa portrait together. Set it to `false` or omit it to disable them.
- In New Year mode, keep snow inside the colored section on split pages and
  cover the viewport on full-color pages. Keep `ReactSnowfall` mounted while
  the snow area is visible or within 150px above or below the viewport.
  Limit the canvas to one viewport height. Use one snowflake per 2,500
  square CSS pixels of canvas, rounded to the nearest ten and limited to
  10–600 flakes.
- Set minimum column widths in `rem` for portfolio and blog `.Cards`. The contact
  form switches to two columns based on its container width.
