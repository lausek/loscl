import type { JSX } from "@solidjs/web";

export interface ChipProps {
  /** `outlined` stands out from the solid chips around it, `quiet` steps back behind them. */
  variant?: "solid" | "outlined" | "quiet";
  class?: JSX.ClassValue;
  children: JSX.Element;
}

/** A short label on something, e.g. its tag. */
export function Chip(props: ChipProps) {
  return (
    <span class={["loscl-chip", `loscl-chip-${props.variant ?? "solid"}`, props.class]}>
      {props.children}
    </span>
  );
}
