import { createEffect, For, Show } from "solid-js";

export interface Breadcrumb<T extends string> {
  /** Identifies the level, e.g. its path. */
  value: T;
  label: string;
}

export interface BreadcrumbsProps<T extends string> {
  /** What the path leads through, for screen readers. */
  label: string;
  /** From the topmost level to the one the user is on. */
  items: readonly Breadcrumb<T>[];
  /**
   * Called for every level but the last, which the user is on already. Once `items` ends with the picked
   * level, that level takes the focus.
   */
  onPick: (value: T) => void;
}

/** The path to where the user is, in one line. A path too long for it scrolls, its end in view. */
export function Breadcrumbs<T extends string>(props: BreadcrumbsProps<T>) {
  let nav!: HTMLElement;
  let picked: T | undefined;
  createEffect(
    () => props.items,
    (items) => {
      if (picked !== undefined && items.at(-1)?.value === picked) {
        // The picked button is gone, and the focus with it unless the user has moved on.
        const focused = document.activeElement;
        if (!focused || focused === document.body || nav.contains(focused)) {
          nav.querySelector<HTMLElement>("[aria-current]")?.focus();
        }
      }
      picked = undefined;
      nav.scrollLeft = nav.scrollWidth;
    },
  );

  return (
    <nav class="loscl-breadcrumbs" aria-label={props.label} ref={nav}>
      <ol class="loscl-breadcrumbs-list">
        <For each={props.items}>
          {(item, index) => (
            <li class="loscl-breadcrumbs-item">
              <Show
                when={index() < props.items.length - 1}
                fallback={
                  <span
                    class="loscl-breadcrumb loscl-breadcrumb-current"
                    aria-current="location"
                    tabindex={-1}
                  >
                    {item.label}
                  </span>
                }
              >
                <button
                  type="button"
                  class="loscl-breadcrumb"
                  onClick={() => {
                    picked = item.value;
                    props.onPick(item.value);
                  }}
                >
                  {item.label}
                </button>
                <span class="loscl-breadcrumb-separator" aria-hidden="true">
                  ›
                </span>
              </Show>
            </li>
          )}
        </For>
      </ol>
    </nav>
  );
}
