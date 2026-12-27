import type { JSX } from "@solidjs/web";

export interface ActionBarProps {
  /** What the bar is for, for screen readers. */
  label: string;
  /** `Button`s or `IconButton`s at the end of the bar. */
  actions: JSX.Element;
  /** What the actions apply to, e.g. "3 selected". */
  children: JSX.Element;
}

/** Floats at the bottom of the screen, above the page it is the last element of. */
export function ActionBar(props: ActionBarProps) {
  return (
    <section class="loscl-action-bar" aria-label={props.label}>
      <div class="loscl-action-bar-text">{props.children}</div>
      <div class="loscl-action-bar-actions">{props.actions}</div>
    </section>
  );
}
