import { For } from "solid-js";
import { ariaState } from "./aria";

export interface SegmentedControlProps<T extends string> {
  /** What is being picked, for screen readers. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Picks one of a few options that all stay visible. */
export function SegmentedControl<T extends string>(props: SegmentedControlProps<T>) {
  return (
    <fieldset class="loscl-segmented" aria-label={props.label}>
      <For each={props.options}>
        {(option) => (
          <button
            type="button"
            class="loscl-segmented-option"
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
