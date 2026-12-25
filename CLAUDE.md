# loscl

lausek's own Solid 2 component library, shared between his apps. pnpm only. The look is that of lausek.eu.

## Checks

`pnpm check` (Biome lint, `tsc`, Vitest) must pass before delivering. `pnpm format` fixes formatting.
Vitest runs every story in Chromium, in the light and the dark theme, with its `play` function and accessibility checks.

## Rules

- Components know nothing about the app using them: plain values and callbacks in, no app state, routing or network calls.
  Overlays are open while rendered and only ask to be closed (`onClose`); tying them to the back button is up to the app.
- `solid-js` and `@solidjs/web` are peer dependencies, so an app never ends up with two copies of Solid.
- A component is `src/components/<Name>.tsx` with its `.css` and `.stories.tsx` beside it, exported from `src/index.ts`
  and its CSS imported in `src/styles/index.css`.
- One story per component, showing all its variants below each other and named like its `title`, so the Storybook
  sidebar stays a flat list. Stories only for tests get the tag `!dev`, which hides them there.
- Class names start with `loscl-`, which the reset in `src/styles/base.css` relies on. Colors come from
  `src/styles/tokens.css`, each defined for both themes and listed in `src/styles/tokens.ts`. Apps change them through
  `LosclProvider`, never by overriding the CSS.
- Tailwind is not available here, but apps may use it: keep the CSS in the layers of `src/styles/index.css`.
