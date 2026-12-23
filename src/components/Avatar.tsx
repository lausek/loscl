import type { JSX } from "@solidjs/web";

export interface AvatarProps {
  /** Any CSS color, e.g. `var(--series-1)`. The square is filled with a light tint of it. */
  color?: string;
  /** An emoji, an initial or an icon. */
  children: JSX.Element;
}

/** The square at the start of a list row that tells its entries apart. */
export function Avatar(props: AvatarProps) {
  return (
    <span
      class="loscl-avatar"
      style={{
        background: props.color && `color-mix(in srgb, ${props.color} 22%, transparent)`,
      }}
    >
      {props.children}
    </span>
  );
}

/** Takes the avatar's place while rows are being selected. The row itself carries the state. */
export function SelectionMark(props: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      class={["loscl-selection-mark", { "loscl-selection-mark-on": props.selected }]}
    >
      {props.selected ? "✓" : ""}
    </span>
  );
}
