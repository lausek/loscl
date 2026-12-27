import { onCleanup } from "solid-js";

/** How long a press must last to count as a long press. */
const HOLD_MS = 450;
/** Moving further than this (in px) means the user is scrolling, not pressing. */
const SLOP_PX = 10;

export interface LongPressHandlers {
  onPress: () => void;
  onLongPress: () => void;
}

/**
 * Handlers to spread on an element, or a `ListRow`'s `buttonProps`, so it tells a tap from a long
 * press, for touch and mouse alike. A long press never also fires the tap,
 * and a press that starts scrolling is neither.
 */
export function longPress(handlers: LongPressHandlers) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let start: { x: number; y: number } | undefined;
  let fired = false;

  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    start = undefined;
  };
  onCleanup(cancel);

  return {
    onPointerDown(e: PointerEvent) {
      if (!e.isPrimary) return;
      // Not every long press is followed by a click that resets this.
      fired = false;
      if (e.button !== 0) return;
      cancel();
      start = { x: e.clientX, y: e.clientY };
      timer = setTimeout(() => {
        cancel();
        fired = true;
        navigator.vibrate?.(15);
        handlers.onLongPress();
      }, HOLD_MS);
    },
    onPointerMove(e: PointerEvent) {
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > SLOP_PX) cancel();
    },
    onPointerUp: cancel,
    // The browser cancels the pointer once a touch turns into a scroll.
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onKeyDown() {
      fired = false;
    },
    onContextMenu(e: MouseEvent) {
      // Android shows its own long-press menu otherwise.
      if (fired || timer) e.preventDefault();
    },
    onClick() {
      if (fired) {
        fired = false;
        return;
      }
      handlers.onPress();
    },
  };
}
