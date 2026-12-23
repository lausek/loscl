import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

type ButtonAttributes = JSX.ButtonHTMLAttributes<HTMLButtonElement>;

export interface ButtonProps extends ButtonAttributes {
  /**
   * `primary` is the main action of a view and `tonal` any other. `danger` leads to a destructive
   * action, `danger-solid` carries it out.
   */
  variant?: "primary" | "tonal" | "danger" | "danger-solid";
}

/** Takes every attribute of a `<button>`. Its type is `button` unless set to `submit`. */
export function Button(props: ButtonProps) {
  return (
    <button
      type="button"
      {...omit(props, "variant", "class")}
      class={["loscl-button", `loscl-button-${props.variant ?? "primary"}`, props.class]}
    />
  );
}

export interface IconButtonProps extends Omit<ButtonAttributes, "aria-label"> {
  /** What the button does, for screen readers. */
  label: string;
}

/** A square button that shows only an icon. */
export function IconButton(props: IconButtonProps) {
  return (
    <button
      type="button"
      {...omit(props, "label", "class")}
      aria-label={props.label}
      class={["loscl-icon-button", props.class]}
    />
  );
}
