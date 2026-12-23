import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, onSettled } from "solid-js";
import type { Token } from "../styles/tokens";

export type { Token };

/** CSS values by token, e.g. `{ accent: "#0b57d0" }`. */
export type Tokens = Partial<Record<Token, string>>;

/** What to change about the look. Every token left out keeps its default. */
export interface Theme {
  /** For both modes, e.g. the fonts. */
  common?: Tokens;
  /** For light mode, over `common`. */
  light?: Tokens;
  /** For dark mode, over `common`. */
  dark?: Tokens;
}

export type Mode = "light" | "dark" | "system";

export interface LosclProviderProps {
  /** `system` follows the device's setting. Light by default. */
  mode?: Mode;
  theme?: Theme;
  children: JSX.Element;
}

/**
 * Sets the look of everything on the page. Render it once, around the whole app: it styles the
 * `<html>` element, so that the page behind the components follows the theme too.
 */
export function LosclProvider(props: LosclProviderProps) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const [systemIsDark, setSystemIsDark] = createSignal(systemDark.matches);
  onSettled(() => {
    const update = () => setSystemIsDark(systemDark.matches);
    systemDark.addEventListener("change", update);
    return () => systemDark.removeEventListener("change", update);
  });

  const resolvedMode = () => {
    const mode = props.mode ?? "light";
    if (mode !== "system") return mode;
    return systemIsDark() ? "dark" : "light";
  };

  createEffect(
    () => {
      const mode = resolvedMode();
      // An undefined token counts as left out, so it must not replace the one from `common`.
      const tokens = Object.fromEntries(
        [
          ...Object.entries(props.theme?.common ?? {}),
          ...Object.entries(props.theme?.[mode] ?? {}),
        ].filter(([, value]) => value !== undefined),
      );
      return { mode, tokens };
    },
    ({ mode, tokens }) => {
      const root = document.documentElement;
      root.dataset.theme = mode;
      for (const [token, value] of Object.entries(tokens)) {
        root.style.setProperty(`--${token}`, value);
      }
      return () => {
        delete root.dataset.theme;
        for (const token of Object.keys(tokens)) root.style.removeProperty(`--${token}`);
      };
    },
  );

  return <>{props.children}</>;
}
