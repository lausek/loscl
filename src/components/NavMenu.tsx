import type { JSX } from "@solidjs/web";
import { For } from "solid-js";
import { IconButton } from "./Button";
import { CloseIcon } from "./Icons";
import { Modal } from "./Modal";

export interface NavEntry<T extends string> {
  /** Identifies the page, e.g. its path. */
  value: T;
  label: string;
  icon: () => JSX.Element;
}

export interface NavMenuProps<T extends string> {
  title?: string;
  closeLabel?: string;
  entries: readonly NavEntry<T>[];
  /** The page the user is on. */
  current: T;
  onPick: (value: T) => void;
  /** The user asked to close the menu. Stop rendering it. */
  onClose: () => void;
}

/** The full-screen navigation of an app, open for as long as it is rendered. */
export function NavMenu<T extends string>(props: NavMenuProps<T>) {
  const title = () => props.title ?? "Menu";
  return (
    <Modal label={title()} class="loscl-nav-menu" onClose={() => props.onClose()}>
      <div class="loscl-nav-menu-body">
        <div class="loscl-app-bar-row">
          <h2 class="loscl-app-title">{title()}</h2>
          <IconButton label={props.closeLabel ?? "Close menu"} onClick={() => props.onClose()}>
            <CloseIcon />
          </IconButton>
        </div>
        <nav class="loscl-nav-menu-list">
          <For each={props.entries}>
            {(entry) => (
              <button
                type="button"
                class="loscl-nav-menu-entry"
                aria-current={entry.value === props.current ? "page" : undefined}
                autofocus={entry.value === props.current}
                onClick={() => props.onPick(entry.value)}
              >
                <span class="loscl-nav-menu-icon">{entry.icon()}</span>
                {entry.label}
              </button>
            )}
          </For>
        </nav>
      </div>
    </Modal>
  );
}
