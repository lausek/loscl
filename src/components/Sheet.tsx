import type { JSX } from "@solidjs/web";
import { Button } from "./Button";
import { Modal } from "./Modal";

export interface SheetProps {
  title: string;
  /** The user asked to close the sheet, with Escape or a click beside it. Stop rendering it. */
  onClose: () => void;
  /**
   * What has the focus at first: the first control inside, unless another has `autofocus`, or the
   * `sheet` itself, which keeps an on-screen keyboard closed when that control is a text field.
   */
  initialFocus?: "control" | "sheet";
  children: JSX.Element;
}

/** A modal sheet at the bottom of the screen, open for as long as it is rendered. */
export function Sheet(props: SheetProps) {
  return (
    <Modal label={props.title} class="loscl-sheet" onClose={() => props.onClose()}>
      <div
        class="loscl-sheet-body"
        tabindex={props.initialFocus === "sheet" ? "-1" : undefined}
        autofocus={props.initialFocus === "sheet"}
      >
        <div class="loscl-sheet-handle" />
        <h2 class="loscl-sheet-title">{props.title}</h2>
        {props.children}
      </div>
    </Modal>
  );
}

export interface ConfirmSheetProps {
  title: string;
  message: string;
  /** The button that agrees, naming what happens, e.g. "Delete". */
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks before a destructive action. Cancel has the focus, so Enter alone destroys nothing. */
export function ConfirmSheet(props: ConfirmSheetProps) {
  return (
    <Sheet title={props.title} onClose={() => props.onCancel()}>
      <p class="loscl-confirm-message">{props.message}</p>
      <div class="loscl-confirm-buttons">
        <Button variant="tonal" autofocus onClick={() => props.onCancel()}>
          {props.cancelLabel ?? "Cancel"}
        </Button>
        <Button variant="danger-solid" onClick={() => props.onConfirm()}>
          {props.confirmLabel}
        </Button>
      </div>
    </Sheet>
  );
}
