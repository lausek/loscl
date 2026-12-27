import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

export interface EmptyStateProps {
  /** An icon that hints at what is missing. */
  icon?: JSX.Element;
  title: string;
  /** Why there is nothing, or what to do about it. */
  subtitle?: JSX.Element;
  /** A `Button` that helps. */
  action?: JSX.Element;
}

/** Takes the place of content that isn't there. */
export function EmptyState(props: EmptyStateProps) {
  return (
    <div class="loscl-empty-state">
      <Show when={props.icon}>{(icon) => <div class="loscl-empty-state-icon">{icon()}</div>}</Show>
      <p class="loscl-empty-state-title">{props.title}</p>
      <Show when={props.subtitle}>
        {(subtitle) => <p class="loscl-empty-state-subtitle">{subtitle()}</p>}
      </Show>
      <Show when={props.action}>
        {(action) => <div class="loscl-empty-state-action">{action()}</div>}
      </Show>
    </div>
  );
}
