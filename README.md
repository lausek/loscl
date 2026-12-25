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

Wrap the app in one `LosclProvider` to pick the mode and change the look. Both can change at any time:

```tsx
<LosclProvider
  mode="system" // or "light", the default, or "dark"
  theme={{
    common: { "font-body": "Inter, sans-serif" },
    light: { accent: "#0b57d0" },
    dark: { accent: "#8ab4f8" },
  }}
>
  <App />
</LosclProvider>;
```

The tokens and their defaults are in [`src/styles/tokens.css`](src/styles/tokens.css). Without a provider, the app gets
the default look in light mode.

## License

[MIT](LICENSE)
