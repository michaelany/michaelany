# Michael Any color system

Use theme text and accents on pages and paper panels, including panels inside
colored sections. Use `section.contrastText` directly on section backgrounds.

[colors.ts](../src/styles/colors.ts) exports `COLOR` by default. Base colors live
in `COLOR.white`, `COLOR.gray` and `COLOR.accent`. [MUI](../src/styles/theme.ts)
exposes `COLOR.palette.light` and `COLOR.palette.dark` as CSS variables such as
`var(--mui-palette-background-paper)`.

## Brand and theme

Pair `COLOR.brand` with graphite (`COLOR.palette.dark.background.default`).
Keep brand cyan separate from section accents.

| Preloader | Background | Logo      |
| --------- | ---------- | --------- |
| Light     | `#4BC5EF`  | `#23272F` |
| Dark      | `#23272F`  | `#4BC5EF` |

[Vite](../vite.config.ts) inlines the [logo](../src/assets/images/logo.svg)
and colors in [index.html](../index.html). Before first paint, use the saved
`mui-mode` or the system preference. MUI saves manual switches. The icon and
tooltip show the current theme. The accessible name announces the next theme.

## Accents

Both themes share `section.<accent>` backgrounds. The keys of `COLOR.accent`
define `TColor` and the Sass list `$accent-colors` supplied by Vite.

| Accent          | Section background | Light mode label | Dark mode label |
| --------------- | ------------------ | ---------------- | --------------- |
| `blue`          | `#5694E3`          | `#5581BB`        | `#80B7FF`       |
| `green` (teal)  | `#33ADAE`          | `#409090`        | `#2ACECE`       |
| `grass`         | `#65B165`          | `#5B915B`        | `#7DD27D`       |
| `yellow` (gold) | `#DFAA2D`          | `#A7812E`        | `#FFCA40`       |
| `red` (coral)   | `#EA7662`          | `#BB6758`        | `#FF9986`       |
| `violet`        | `#A97BD7`          | `#8F6FB1`        | `#CFA0FF`       |
| `neutral`       | `#949494`          | `#808080`        | `#B4B4B4`       |

- For light theme labels, keep the section’s OKLCH hue, multiply chroma by
  0.75 and set lightness to `0.4325 + L / 4` on a 0–1 scale.
- On page and paper surfaces, use `--accent-<name>-ink-channel` for links,
  icons and button labels. [Base styles](../src/styles/base.scss) select
  `<accent>.dark` in light mode and `<accent>.main` in dark mode.
- Project and video titles use `<accent>.main`. Neutral titles use the label
  color. Keep `neutral` shades separate from `COLOR.gray`.
- On Home, animate `color` and `--section-background-color` together on `App`
  to synchronize navigation and banner colors. Space the [keyframes](../src/styles/animations.scss)
  in proportion to the OKLab distance between successive accents, averaged
  across both themes.

## Surfaces, text and borders

Separate surfaces with color and borders. Keep all shadows disabled, including
MUI elevation. Use the [React gray scale](https://github.com/reactjs/react.dev/blob/main/colors.js)
with a custom dark paper shade slightly lighter than the page.

| Role                   | Light     | Dark      | Use                                            |
| ---------------------- | --------- | --------- | ---------------------------------------------- |
| `background.default`   | `#FFFFFF` | `#23272F` | Page                                           |
| `background.paper`     | `#F6F7F9` | `#2E333E` | Panels, cards and fields                       |
| `text.primary`         | `#23272F` | `#F6F7F9` | Headings and primary text                      |
| `text.secondary`       | `#404756` | `#EBECF0` | Body copy and accordion arrows                 |
| `text.tertiary`        | `#5E687E` | `#99A1B3` | Card metadata and arrows between job titles    |
| `section.contrastText` | `#FFFFFF` | `#23272F` | Text, icons and controls directly on an accent |
| `divider`              | `#EBECF0` | `#343A46` | Lines on the page                              |
| `border.onPaper`       | `#EBECF0` | `#404756` | Outlines and separators on paper               |
| `border.strong`        | `#BCC1CD` | `#4E5769` | Timeline connectors and control borders        |
| `border.focus`         | `#5E687E` | `#99A1B3` | Highlighted control outlines                   |
| `error.main`           | `#C43736` | `#FF9592` | Error messages and indicators                  |
| `error.contrastText`   | `#FFFFFF` | `#23272F` | Text on a solid error background               |

## Controls and icons

The [accentControl mixin](../src/styles/_mixins.scss) changes only the fill
opacity on hover, touch press and keyboard focus. Labels and action icons match.

| Control                                        | Fill color             | Rest | Interaction |
| ---------------------------------------------- | ---------------------- | ---- | ----------- |
| Accent buttons, filled chips and timeline FABs | Accent main            | 14%  | 23%         |
| Section pagination                             | `section.contrastText` | 10%  | 20%         |

- Set shared accent fill weights in [base.scss](../src/styles/base.scss) for
  both themes.
- Set pagination fill weights in [`.Pagination-Link`](../src/components/common/Pagination.scss).
  Use `section.contrastText` for pagination labels and arrows.
- Use 2px accent borders for navigation, filters and sorting, and 1px accent
  borders for outlined buttons. Invert foreground and background on selected
  navigation tabs, filters and sort options.
- Use [`$content-icon-opacity`](../src/styles/_variables.scss) (80%) for decorative
  icons beside headings, labels and dates, in outlined chips and in the copyright
  line. Keep outlined chip borders at 70% and enabled action icons at 100%.

## Site examples

- The mobile header uses the page background at 55% opacity,
  `blur(1rem) saturate(150%)` and a 2px accent border.
- Center the New Year garland over the main content on desktop. Use
  `text.primary` at 60% opacity for the wire in both themes. In the header,
  match the border color and leave `4.5rem` on each side for the menu and logo.
  Align the SVG endpoints (0.33 of 12 units, or 2.75% of the height) with the
  border centerline and clip at the inner edge to avoid overlapping strokes.
- Use paper for Skills accordions, the timeline, the About photo border and pulse,
  project logo circles and project and video cards. Reveal cards without an accent
  overlay. Company and technology logos use `ColorInteract_highlight`.
- Keep company accordions in Experience transparent with `divider` borders.
  Project chip logos sit on the page color in light mode and paper in dark mode.
- Contact fields use paper. The submit button uses `section.contrastText` for
  its fill and `text.primary` for its label and icon. The [map](../src/styles/map.ts)
  uses the palette for roads and labels and `COLOR.map` for water and parks.
- Use paper and `--popup-border` in the primary text color for tooltips, laptop
  speed controls and dialogs. Preserve inner control borders. Use the error
  palette for error notifications.
- The laptop lid indicator uses pure white in light mode and `text.primary`
  in dark mode against the dark screen.
