import type { JSX } from "@solidjs/web";
import { onSettled } from "solid-js";

interface ModalProps {
  /** What the dialog is called, for screen readers. */
  label: string;
  class: string;
  onClose: () => void;
  children: JSX.Element;
}

/**
 * A native modal dialog, open for as long as it is rendered. The browser keeps the focus inside,
 * gives it back afterwards and closes only the topmost dialog on Escape. The dialog element must
 * be fully covered by its children, as a click on the element itself counts as the backdrop.
 */
export function Modal(props: ModalProps) {
  let dialog!: HTMLDialogElement;
  let pressedOnBackdrop = false;
  let removed = false;

  onSettled(() => {
    dialog.showModal();
    return () => {
      removed = true;
      dialog.close();
    };
  });

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is the backdrop click's keyboard counterpart
    <dialog
      ref={(element) => {
        dialog = element;
      }}
      aria-label={props.label}
      class={props.class}
      onCancel={(event) => {
        // A file input's cancel event bubbles up here too.
        if (event.target !== dialog) return;
        // Closing is up to the parent, which stops rendering the dialog.
        event.preventDefault();
        props.onClose();
      }}
      // Browsers may close the dialog without asking, e.g. on a second Escape.
      onClose={() => {
        if (!removed) props.onClose();
      }}
      onPointerDown={(event) => {
        pressedOnBackdrop = event.target === dialog;
      }}
      onClick={(event) => {
        // Both ends of the click count, so selecting text past the edge does not close it.
        if (pressedOnBackdrop && event.target === dialog) props.onClose();
      }}
    >
      {props.children}
    </dialog>
  );
}
