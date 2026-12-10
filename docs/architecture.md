# Project Architecture

Michael Any’s portfolio is a responsive, single-page PWA in English and Russian.

## Project Layout

- `src/components/` groups components and styles by page or domain. Use
  `base/` for the app shell and `common/` for components shared across domains.
- `src/data/` holds static content and shared data. Keep page-specific
  configuration with its page.
- Keep [interface icons](icons.md) in `src/assets/icons/` and bundled images
  in `src/assets/images/`, including the laptop logos in `main-technologies/`.
- `src/translations/` holds the English and Russian dictionaries.
- `src/styles/` holds global styles and shared Sass. Define shared design values in
  `tokens.ts` and configure MUI component defaults in `theme.ts`.
- `src/utils/` holds helpers, constants, i18n setup and types. Group domain helpers
  in folders such as `laptop/` and reuse shared types from `types.ts`.
- `tests/` holds Playwright tests. `public/` holds assets served from the site root.

Declare routes in `src/components/App.tsx` and lazy-load page components. Use
the import aliases in `tsconfig.json`.

## Components

- Extract components that own meaningful structure, logic, state or behaviour.
- Reuse building blocks such as `Section`, `Sections`, `Animate`, `Panel` and
  `ExpandAction`. Prefer built-in MUI components, props, states and transitions.
- Use MUI `Stack` for rows and columns and `Grid` for grids when their layout
  props suffice. Use semantic HTML for simple text and headings, and local
  SCSS for custom elements and layouts.
- Render repeated UI from data with `map`. Use local state and explicit
  props until a feature needs shared state.
- Keep project filters, video sorting, expanded sections and the timeline step
  in `StoreProvider` so they survive route changes until the tab reloads.
  A portfolio link with a valid filter hash takes precedence over the stored
  filter. Keep form drafts and the 3D model's controls local to their pages.
- The sidebar and mobile drawer share the vertical `Navigation` tabs.
  Project filters and video sorting use the horizontal `FilterTabs` component.
  Both use MUI Tabs with their own animated indicator.
- Defer laptop scene setup when navigating back to Home so the navigation
  animation can finish. Use the same WebP poster while the laptop loads and
  when the scene is unavailable.

## Styles

- Use the shared `medium` duration and `inOut` easing for the preloader exit
  and content reveal animations.
- Balance line breaks on `h1`–`h4` headings in `base.scss`.
- Keep native link and image interactions in the base styles. Disable image
  dragging on carousel slides so it does not compete with swiping.
- Use `partials.scss` for reusable opt-in classes that style a single element.
  Give repeated markup with styled children its own component. Keep component
  and child styles in a matching SCSS file beside the component and import it there.
- Apply component-specific MUI overrides where the component is used.
- Animate `color` on `App` so navigation and page content can follow the same
  accent through `currentColor`.
- Use `Sections` for split pages. When two `28rem` columns no longer fit beside
  the sidebar, `App` stacks the sections and switches to the header. Portfolio
  and blog lists use `.Cards` with a minimum column width in `rem`.
- The contact form switches its first row between one and two columns based
  on the width of the form container.
