import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

export interface AppBarProps {
  title: string;
  /** One quiet line below the title. */
  status?: JSX.Element;
  /** `IconButton`s at the end of the bar. */
  actions?: JSX.Element;
}

/** The black bar at the top of an app. It stays in view while the page scrolls. */
export function AppBar(props: AppBarProps) {
  return (
    <header class="loscl-app-bar">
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
