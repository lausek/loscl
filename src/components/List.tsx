import type { JSX } from "@solidjs/web";
import { createMemo, omit, Show } from "solid-js";
import { ariaState } from "./aria";
import { ChevronIcon } from "./Icons";

/** `ListRow`s on a common surface, divided by hairlines. */
export function List(props: { label?: string; children: JSX.Element }) {
  return (
    <ul class="loscl-list" aria-label={props.label}>
      {props.children}
    </ul>
  );
}

export interface ListRowProps {
  title: JSX.Element;
  subtitle?: JSX.Element;
  /** Before the text, usually an `Avatar`. */
  leading?: JSX.Element;
  /** At the end of the row, e.g. an amount. */
  trailing?: JSX.Element;
  /** `IconButton`s beside the row, with clicks of their own. */
  actions?: JSX.Element;
  /** Makes the row a button. */
  onClick?: () => void;
  /**
   * More attributes for that button, e.g. the handlers of `longPress`. An `onClick` in here makes the row
   * a button too, and is called instead of the row's own.
   */
  buttonProps?: Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children">;
  /** For rows that can be selected: whether this one is. */
  selected?: boolean;
  /** For rows that open up: whether this one is open. Shows a chevron. */
  expanded?: boolean;
}

export function ListRow(props: ListRowProps) {
  // Every read of an inline `longPress(...)` would create new handlers, which don't share their state.
  const buttonProps = createMemo(() => props.buttonProps);
  const content = () => (
    <>
      <Show when={props.leading}>
        {(leading) => <span class="loscl-list-leading">{leading()}</span>}
      </Show>
      <span class="loscl-list-text">
        <span class="loscl-list-title">{props.title}</span>
        <Show when={props.subtitle}>
          {(subtitle) => <span class="loscl-list-subtitle">{subtitle()}</span>}
        </Show>
      </span>
      <Show when={props.trailing}>
        {(trailing) => <span class="loscl-list-trailing">{trailing()}</span>}
      </Show>
      <Show when={props.expanded !== undefined}>
        <span class="loscl-list-trailing">
          <ChevronIcon open={props.expanded} />
        </span>
      </Show>
    </>
  );
  const rowClass = (): JSX.ClassValue => [
    "loscl-list-row",
    { "loscl-list-row-selected": props.selected },
  ];

  return (
    <li class="loscl-list-item">
      <Show
        when={props.onClick || buttonProps()?.onClick}
        fallback={<div class={rowClass()}>{content()}</div>}
      >
        <button
          {...omit(buttonProps() ?? {}, "class")}
          type="button"
          class={[rowClass(), buttonProps()?.class]}
          aria-pressed={ariaState(props.selected)}
          aria-expanded={ariaState(props.expanded)}
          onClick={buttonProps()?.onClick ?? (() => props.onClick?.())}
        >
          {content()}
        </button>
      </Show>
      <Show when={props.actions}>
        {(actions) => <span class="loscl-list-actions">{actions()}</span>}
      </Show>
    </li>
  );
}
