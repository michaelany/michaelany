---
name: update-tech-logos
description: Refresh or review technology logos in this portfolio’s Skills catalog, for a single technology or an entire section. Use for requests like “адаптируй логотип”, “обнови весь раздел Build” or “проверь ховеры”. Covers official assets, both themes, URLs and accent colors.
---

# Update Tech Logos

Read the [catalog conventions](../../../docs/architecture.md#portfolio-and-technology-data)
and [code style](../../../docs/code-style.md). Paths below are relative to the project root.

## Identify the entries

- Find the requested names or section in `TECHNOLOGY_GROUPS` in
  `src/data/technologies.ts`. For a whole section, include every entry in display
  order, even those already using SVG. Preserve membership and order unless asked.
- Resolve `commonTechnologyImages` and shared links in `src/data/technologyMeta.ts`.
  Check other consumers before changing a shared value. The laptop artwork in
  `src/assets/images/main-technologies/` is separate.
- For a review or a choice between options, show findings before editing.
  For an update, apply the changes directly. Respect user-supplied artwork and
  previously selected variants. Keep a targeted request such as hover-only
  changes limited to that scope.

## Verify each product

- Follow the catalog URL and inspect the destination. Match the specific product
  or language feature, especially when a vendor offers several tools. Prefer
  the stable official URL over redirect chains, tracking URLs and locale redirects.
  If blocked, cross-check official documentation and report what remains unverified.
- Compare the current asset with the official site header in both themes,
  the brand kit and the official repository. Inspect actual SVG fills, CSS
  and theme-specific sources. A favicon or a mask icon can differ from the
  primary mark. Prefer the compact standalone symbol used on the site.
- Keep source URLs for the handoff. If the official artwork is unclear, show
  the alternatives or retain the existing logo and explain the uncertainty.

## Prepare and connect the assets

- Work on copies outside the repository until the files are ready. Prefer a
  genuine vector SVG. Preserve gradients, masks, cutouts and required credits.
  Check for embedded bitmaps, scripts and external references.
- Follow the catalog export rules for SVG and lossless WebP. Measure visible
  bounds including strokes on a padded transparent canvas. Center the artwork
  proportionally in the 100 × 100 square and check for clipping. Export raster
  files at 100 × 100 and 200 × 200 from the best available original.
- Use the same file when the mark works on both backgrounds. When artwork
  differs, keep a separate `-dark` asset even for a simple monochrome change.
  Check that white edges, dark details and internal gaps remain legible.
- Keep a normalized reference before ImageOptim. On macOS, pass the working
  copies to `open -g -a /Applications/ImageOptim.app`. Wait for processing,
  then compare decoded pixels before and after at chip and catalog sizes,
  including 2×. Inspect differences and preserve the faithful version.
  Disclose any skipped optimization or comparison.
- Put final files in `public/assets/technologies/`. Update `images`,
  `darkImages` and `href` using the existing data model. Keep standard density
  first. Remove stale dark overrides when both themes use the same logo.
- Check the hover color for **every** updated entry. Choose the closest
  [existing accent](../../../docs/colors.md#accents) for `color`. Compare the
  highlight in `TechnologyList` and the shared accent in `TechnologyChips`.
  In this palette `green` is teal and `grass` is green.

## Verify and show the result

- Resolve both themes through the logic in `getTechnologyImages`. Check each
  referenced file and density. Search the repository for old filenames before
  deleting superseded assets, including obsolete dark and retina variants.
  Preserve files still shared by other entries.
- Render a static preview from the final files in catalog order on both paper
  colors from `src/styles/colors.ts`. Use a local renderer such as Sharp when
  available. Check normal and hover states using `ColorInteract_highlight` in
  `src/styles/partials.scss`. Keep preview files outside the repository.
- Follow the project validation rules. For catalog changes, run
  `npm run format:check`, `npm run lint`, `./node_modules/.bin/tsc --noEmit`
  and `git diff --check`. Leave builds, tests and browser checks to the user
  unless requested.
- Show the two-theme preview and summarize changed links, variants, accents,
  cleanup and checks. Link official sources for changed or disputed marks.
  Flag unresolved items individually so a partial batch is clear.
