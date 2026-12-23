# loscl

_lausek's own solid component library._ Reusable [Solid 2](https://www.solidjs.com/) components, shared between my
projects, in the look of lausek.eu: black on white, square corners and a slanted app bar.

It is what it is.

## Develop

```bash
pnpm install
pnpm exec playwright install chromium-headless-shell   # once, for the tests
pnpm dev      # Storybook on http://localhost:6006
pnpm check    # lint, types, and every story as a browser test
```

## Use

```tsx
import { AppBar, Button, Content } from "loscl";
import "loscl/fonts.css"; // optional: Roboto, Play and Titillium Web
import "loscl/styles.css";
```

The package ships its TypeScript source, so the app needs Vite with `@solidjs/vite-plugin`.

The theme is `data-theme="light"` or `"dark"` on `<html>`, light without one. To change the look, override the
variables in [`src/styles/tokens.css`](src/styles/tokens.css).
