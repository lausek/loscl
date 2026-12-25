import { For } from "solid-js";
import { ariaState } from "./aria";

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
  /** Spells out a short `label`, as a tooltip and for screen readers. */
  description?: string;
}

export interface SegmentedControlProps<T extends string | number> {
  /** What is being picked, for screen readers. */
  label: string;
  options: readonly SegmentedOption<T>[];
  /** Undefined while none is picked. */
  value: T | undefined;
  onChange: (value: T) => void;
  /** `fill` takes the whole width, shared evenly, and `compact` as little as it can. */
  size?: "fill" | "compact";
}

/** Picks one of a few options that all stay visible. */
export function SegmentedControl<T extends string | number>(props: SegmentedControlProps<T>) {
  return (
    <fieldset
      class={["loscl-segmented", props.size && `loscl-segmented-${props.size}`]}
      aria-label={props.label}
    >
      <For each={props.options}>
        {(option) => (
          <button
            type="button"
            class="loscl-segmented-option"
            title={option.description}
            aria-pressed={ariaState(option.value === props.value)}
            onClick={() => props.onChange(option.value)}
          >
            {option.label}
          </button>
        )}
      </For>
    </fieldset>
  );
}
