# loscl

lausek's own Solid component library, shared between his apps. pnpm only.

## Rules

- Components know nothing about the app using them: plain values and callbacks in, no app state, routing or network calls.
- `solid-js` is a peer dependency, so an app never ends up with two copies of Solid.
