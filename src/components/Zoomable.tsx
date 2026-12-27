import type { JSX } from "@solidjs/web";
import { onSettled } from "solid-js";

const MAX_ZOOM = 6;
/** What a double tap zooms to. */
const TAP_ZOOM = 2.5;
const KEY_STEP = 1.25;
/** How long the zoom has to rest before `onZoom` hears of it. */
const REST_MS = 150;

export interface ZoomableProps {
  /** What is shown, for screen readers. */
  label: string;
  /**
   * What the content fills unzoomed: the `width`, scrolling down if it is longer, or the whole
   * `page`, which gives it a height to take all of.
   */
  fit?: "width" | "page";
  /** The new zoom, from 1, once the user is done changing it. Redraw sharper content then. */
  onZoom?: (zoom: number) => void;
  /** Sized relative to its container, so it grows with it. */
  children: JSX.Element;
}

/**
 * Fills its parent with content to look at closely: pinch, double tap, Ctrl and the wheel or + and
 * - zoom, 0 zooms back out. Scrolling is the browser's own.
 */
export function Zoomable(props: ZoomableProps) {
  let frame!: HTMLElement;
  let content!: HTMLDivElement;
  let zoom = 1;
  let rest: ReturnType<typeof setTimeout> | undefined;
  /** The distance and zoom the pinch started with, and where its center was last. */
  let pinch: { distance: number; zoom: number; x: number; y: number } | undefined;

  /** Zooms while the point of the content at x and y, measured in the frame, stays in place. */
  const zoomTo = (next: number, x = frame.clientWidth / 2, y = frame.clientHeight / 2) => {
    const clamped = Math.min(Math.max(next, 1), MAX_ZOOM);
    if (clamped === zoom) return;
    const before = content.getBoundingClientRect();
    const box = frame.getBoundingClientRect();
    const atX = (box.left + x - before.left) / before.width;
    const atY = (box.top + y - before.top) / before.height;
    zoom = clamped;
    content.style.setProperty("--zoom", String(zoom));
    frame.scrollLeft = atX * content.offsetWidth - x;
    frame.scrollTop = atY * content.offsetHeight - y;
    clearTimeout(rest);
    rest = setTimeout(() => props.onZoom?.(zoom), REST_MS);
  };

  const inFrame = (x: number, y: number) => {
    const box = frame.getBoundingClientRect();
    return [x - box.left, y - box.top] as const;
  };

  const touch = (event: TouchEvent) => {
    // Other fingers are another distance apart, so they start over from the current zoom.
    if (event.type !== "touchmove") pinch = undefined;
    const [a, b] = event.touches;
    if (!a || !b) {
      pinch = undefined;
      return;
    }
    // The browser would zoom the whole page or scroll instead.
    if (event.cancelable) event.preventDefault();
    const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const [x, y] = inFrame((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    pinch ??= { distance, zoom, x, y };
    // The content follows the fingers, also while they only move and don't zoom.
    frame.scrollLeft += pinch.x - x;
    frame.scrollTop += pinch.y - y;
    pinch.x = x;
    pinch.y = y;
    zoomTo((pinch.zoom * distance) / pinch.distance, x, y);
  };

  const wheel = (event: WheelEvent) => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    zoomTo(zoom * Math.exp(-event.deltaY / 300), ...inFrame(event.clientX, event.clientY));
  };

  onSettled(() => {
    // Not as props, as those listeners could not keep the browser from zooming.
    const options = { passive: false };
    frame.addEventListener("touchstart", touch, options);
    frame.addEventListener("touchmove", touch, options);
    frame.addEventListener("touchend", touch);
    frame.addEventListener("touchcancel", touch);
    frame.addEventListener("wheel", wheel, options);
    return () => {
      clearTimeout(rest);
      frame.removeEventListener("touchstart", touch);
      frame.removeEventListener("touchmove", touch);
      frame.removeEventListener("touchend", touch);
      frame.removeEventListener("touchcancel", touch);
      frame.removeEventListener("wheel", wheel);
    };
  });

  return (
    <section
      ref={(element) => {
        frame = element;
      }}
      class="loscl-zoomable"
      aria-label={props.label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls and zooms by keyboard
      tabindex="0"
      onDblClick={(event) =>
        zoomTo(zoom > 1 ? 1 : TAP_ZOOM, ...inFrame(event.clientX, event.clientY))
      }
      onKeyDown={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.key === "+") zoomTo(zoom * KEY_STEP);
        if (event.key === "-") zoomTo(zoom / KEY_STEP);
        if (event.key === "0") zoomTo(1);
      }}
    >
      <div
        ref={(element) => {
          content = element;
        }}
        class={["loscl-zoomable-content", { "loscl-zoomable-page": props.fit === "page" }]}
      >
        {props.children}
      </div>
    </section>
  );
}
