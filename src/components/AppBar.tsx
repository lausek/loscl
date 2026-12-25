import type { JSX } from "@solidjs/web";
import { onSettled, Show } from "solid-js";

export interface AppBarProps {
  title: string;
  /** One quiet line below the title. */
  status?: JSX.Element;
  /** `IconButton`s at the end of the bar. */
  actions?: JSX.Element;
}

/**
 * The black bar at the top of an app. It stays in view while the page scrolls. Its height, without
 * the slanted band, is `--appbar-height` on `<html>`, for content that sticks right below it.
 * Mount only one at a time, as they would overwrite each other's height.
 */
export function AppBar(props: AppBarProps) {
  let bar!: HTMLElement;
  onSettled(() => {
    const root = document.documentElement;
    const publish = () => root.style.setProperty("--appbar-height", `${bar.offsetHeight}px`);
    const observer = new ResizeObserver(publish);
    // The padding counts too, as it changes with the safe area.
    observer.observe(bar, { box: "border-box" });
    publish();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--appbar-height");
    };
  });

  return (
    <header class="loscl-app-bar" ref={bar}>
      <div class="loscl-app-bar-row">
        <div class="loscl-app-bar-text">
          <h1 class="loscl-app-title">{props.title}</h1>
          <Show when={props.status}>
            {(status) => <div class="loscl-app-status">{status()}</div>}
          </Show>
        </div>
        <div class="loscl-app-bar-actions">{props.actions}</div>
      </div>
    </header>
  );
}

/** The page below the `AppBar`: one centered column. */
export function Content(props: { children: JSX.Element }) {
  return <main class="loscl-content">{props.children}</main>;
}
