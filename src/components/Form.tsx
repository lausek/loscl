import type { JSX } from "@solidjs/web";
import { createContext, createUniqueId, omit, Show, useContext } from "solid-js";

/** Ties the control inside a `Field` to its label, subtitle and error. */
const FieldContext = createContext<{
  id: string;
  describedBy: () => string | undefined;
  invalid: () => boolean;
} | null>(null);

export interface FieldProps {
  label: string;
  /** Explains what to enter. */
  subtitle?: string;
  /** What is wrong with the value. */
  error?: string;
  /** A `TextInput` or `Select`. */
  children: JSX.Element;
}

/** Labels a control, explains it and shows its error. */
export function Field(props: FieldProps) {
  const id = createUniqueId();
  const subtitleId = `${id}-subtitle`;
  const errorId = `${id}-error`;
  const describedBy = () =>
    [props.subtitle && subtitleId, props.error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label for={id} class="loscl-field-label">
        {props.label}
      </label>
      <Show when={props.subtitle}>
        {(subtitle) => (
          <p id={subtitleId} class="loscl-form-subtitle">
            {subtitle()}
          </p>
        )}
      </Show>
      <div class="loscl-field-control">
        <FieldContext value={{ id, describedBy, invalid: () => Boolean(props.error) }}>
          {props.children}
        </FieldContext>
      </div>
      <Show when={props.error}>
        {(error) => (
          <p id={errorId} class="loscl-field-error" role="alert">
            {error()}
          </p>
        )}
      </Show>
    </div>
  );
}

export interface TextInputProps extends JSX.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Inside the field before the text, usually an icon, which is always drawn at 18px. Don't add or
   * remove it later: that recreates the input, which loses its text and focus.
   */
  leading?: JSX.Element;
}

/** Takes every attribute of an `<input>`. */
export function TextInput(props: TextInputProps) {
  const field = useContext(FieldContext);
  const input = () => (
    <input
      id={field?.id}
      aria-describedby={field?.describedBy()}
      aria-invalid={field?.invalid() ? "true" : undefined}
      {...omit(props, "leading", "class")}
      class={["loscl-input", props.class]}
    />
  );
  return (
    <Show when={props.leading} fallback={input()}>
      {(leading) => (
        <div class="loscl-input-frame">
          <span class="loscl-input-leading">{leading()}</span>
          {input()}
        </div>
      )}
    </Show>
  );
}

/** Takes every attribute of a `<select>`, with the `<option>`s as children. */
export function Select(props: JSX.SelectHTMLAttributes<HTMLSelectElement>) {
  const field = useContext(FieldContext);
  return (
    <select
      id={field?.id}
      aria-describedby={field?.describedBy()}
      aria-invalid={field?.invalid() ? "true" : undefined}
      {...omit(props, "class")}
      class={["loscl-input", props.class]}
    />
  );
}

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Explains what checking it does. */
  subtitle?: string;
  disabled?: boolean;
  /** The label. */
  children: JSX.Element;
}

/** A labelled checkbox. A click anywhere on its text toggles it too. */
export function Checkbox(props: CheckboxProps) {
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const subtitleId = `${id}-subtitle`;
  return (
    <label class="loscl-checkbox">
      <input
        type="checkbox"
        class="loscl-checkbox-input"
        // Named by the label alone, as the subtitle inside the <label> would count as its name too.
        aria-labelledby={labelId}
        aria-describedby={props.subtitle ? subtitleId : undefined}
        checked={props.checked}
        disabled={props.disabled}
        onChange={(event) => props.onChange(event.currentTarget.checked)}
      />
      <span class="loscl-checkbox-text">
        <span id={labelId}>{props.children}</span>
        <Show when={props.subtitle}>
          {(subtitle) => (
            <span id={subtitleId} class="loscl-form-subtitle">
              {subtitle()}
            </span>
          )}
        </Show>
      </span>
    </label>
  );
}
