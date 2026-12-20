# Code Style

Apply these conventions to new and changed code.

## React

- Derive values during render. Use `memo`, `useMemo` and `useCallback` for
  specific performance or identity needs.
- Call hooks unconditionally. Return early for whole-component branches.
  Otherwise share markup and transitions, group related conditions and use
  ternaries for short alternatives or `&&` for optional content.
- Prepare named handlers, derived lists and multi-line styles before returning
  JSX. Keep simple prop expressions inline.
- Use implicit returns for inline JSX callbacks, including `map`. If a callback
  needs local variables or multiple statements, extract a local component for
  rendering or a named function for the logic.
- Preserve semantic HTML, keyboard navigation, focus and responsive behaviour.
  Use MUI’s `component` prop where appropriate.
- When the parent already has `t`, pass a translated string for a single label
  or `t: TFunction` for multiple translations in a presentational child.
  Independent components and those that need `i18n` can call `useTranslation`.

## Component Files

- Import third-party modules first. After a blank line, start project imports
  with the component’s SCSS file, if present.
- Order local types, main component, helper functions and module constants
  after imports. Declare dependencies before use at module initialisation.
- Declare the main component’s prop types first, then helper components’ prop
  types in component declaration order, followed by other local types.
  Group interfaces and type aliases by purpose.
- Export components as function declarations. Assign wrapped components to a
  `const` and export them at the end. Define helpers that return JSX as local
  components using arrow functions below the main component. Render them with
  JSX syntax (`<Item />`). Give shared components their own files.
- Order state, refs and other hooks before effects, then handlers and render
  values. Initialise hook dependencies first.
- Group related hook calls together. Do the same for related constants used
  in rendering. Keep each group free of blank lines.
- Treat each effect, function and event handler as a separate block. Leave
  one blank line between groups and blocks, and before the final JSX return.
- In prop types and destructuring, put `children`, `ref` and `className` near
  the start, group related props and put callbacks last.
- In JSX, order `key`, `ref`, `id`, the rendered element (`el` or `component`),
  `className`, shorthand booleans, other props and handlers.

## Naming

- Use concise `camelCase` names and familiar abbreviations (`t`, `md`, `e`).
  Name helpers by action, as in `toRem`.
- Choose names by meaning. Prefer singular names for lookups
  (`COLOR.accent`, `PATH_COLOR`) and individual items (`project`).
  Use plurals for arrays (`PROJECTS`) and natural groups such as
  `BLANK_LINK_PROPS`, `swiperOptions` and `project.images`. Within a group,
  name members by role, as in `images.desktop` and `images.mobile`.
- Omit the entity name from local variables and props when the context makes
  it clear. Use `expanded` and `setExpanded` in `Skills`. In the shared store,
  use `expandedSkills` and `expandedCompanies` to distinguish the two lists.
- Match the `.tsx` filename to the `PascalCase` component.
- Use `IName` for interfaces, `INameProps` for props and `TName` for type aliases.
  Keep distinguishing import aliases such as `MuiLink`.
- Use `UPPER_SNAKE_CASE` for exported data constants, including boolean flags
  such as `IS_NEW_YEAR_MODE`. Use `camelCase` for local constants.
- Use `camelCase` for nested keys (`COLOR.palette.dark.background.paper`).
  Keep component keys in `PascalCase` (`CONTACT_LINK.gitHub.Icon`) and preserve
  keys required by data or external APIs.
- Prefix local booleans with `is`, pair state and setters (`isOpen`, `setIsOpen`)
  and name predicates by what they check (`hasError`, `canSubmit`).
- Pair refs with their targets (`canvasRef`, `canvas`). Use `e` for events,
  `handle<Action>` for handlers and `on<Action>` for callback props. Forward
  callbacks directly when possible.

## SCSS

- Vite provides `v` for Sass tokens and breakpoints, `f` for functions and `m`
  for mixins. Read theme values from MUI CSS variables. Define local variables
  in the owning stylesheet.
- Keep the root font size at `100%`. Define responsive font sizes in the theme
  or the relevant component styles.
  Use `rem` font sizes that resolve to whole pixels at a `16px` root and unitless
  line heights.
- Use MUI spacing props or `theme.spacing()` in React and `f.spacing()` in SCSS
  for gaps, margins and padding. One step is `0.5rem`. Adapt gutters to available
  space and let controls grow or wrap.
- Use `rem` for sizes, radii and breakpoints. Prefer `f.toRem()` when a pixel
  value reads more clearly. Use `em` for font-relative sizes, percentages or
  viewport units for constraints, and `px` for thin strokes, SVG and pixel APIs.
- Keep `BREAKPOINT` in [tokens.ts](../src/styles/tokens.ts) and `$breakpoint_*`
  in [_variables.scss](../src/styles/_variables.scss) in sync. Both define
  inclusive upper bounds. Use range syntax such as `(width <= 37.4375rem)`.
- Define `.Block-Element` classes at the top level and use `.Block_modifier`
  for modifiers. Group modifiers with shared rules. Use `&` for suffixes.
- Nest classes on the same element with `&`, as in
  `.Header-Menu { &.MuiIconButton-root { … } }`. Keep grouped selectors
  at the top level when they span different elements. Write descendants directly.
- Prefer slot classes for library elements. Otherwise scope documented library
  selectors to the component.
- Order imports, variables, functions, mixins and rules. Separate top-level
  blocks with blank lines. Put mixin calls first, except `m.hover` and
  breakpoint mixins, which go last.
- Follow existing responsive image patterns. Use `m.retinaImg` for decorative
  backgrounds with standard and retina assets.

## TypeScript

- Use a default export when a file exports only the entity it is named for.
  For data constants, put the export at the end, as in [colors.ts](../src/styles/colors.ts).
- Before adding or changing library props or options, check the installed
  version’s types and defaults, including project overrides. Omit settings
  that repeat the effective default. Consult the implementation or matching
  official docs when unclear. For MUI, prefer `mui-mcp` when available.
- Follow Prettier settings. Start comments with a lowercase letter and omit
  the final period.
- Group constants from shared to specific. Put shorthand properties first
  while preserving evaluation and override order for computed keys and spreads,
  including JSX spreads.
- Prefer `const` and inferred variable types. Use arrow functions for helpers
  and callbacks. Use expression bodies for single operations when the return
  value is correct.
- Declare return types for named functions and methods, including arrow
  functions assigned to variables, hooks and React components. Include
  `null` or `undefined` when only some branches return a value, as in
  `ReactElement | null`. Use `Promise<T>` for async results.
- Return annotations are optional for functions that only return `void`,
  `undefined` or `null`, including their async equivalents. Let TypeScript
  infer inline callback types and avoid repeating an existing function signature.
- Use `import type` or inline `type` for type-only imports. Derive key unions
  from existing data with `keyof typeof`.
- When checking an object or array against a type, prefer a `:` annotation.
  Use `satisfies` only when callers rely on more precise inferred types,
  such as the keys of `PROJECT_META`. Use `as const` to preserve literal values
  and combine it with `satisfies` when the data also needs a shape check,
  as in `ABOUT_FEATURES`.
- Keep strict type checking enabled. Narrow unknown values before use.
  Use `ReactNode` for renderable content and `ReactElement` when a prop
  requires an element.
