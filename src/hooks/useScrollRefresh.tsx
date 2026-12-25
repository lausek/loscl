import { createMemo, createSignal, onSettled } from "solid-js";

const TRIGGER_POINT = 150;

export function useScrollRefresh(trigger?: () => unknown) {
  const [dragStart, setDragStart] = createSignal<{ y: number; userSelect: string } | null>(null);
  const [current, setCurrent] = createSignal(0);

  const isAtTop = () => window.scrollY <= 0;
  const isIndex = (evt: PointerEvent) => evt.isPrimary && evt.button === 0;
  const computePercentage = () => {
    const start = dragStart();
    if (start === null) return 0;
    const delta = current() - start.y;
    if (delta < 0) return 0;
    return delta / TRIGGER_POINT;
  };

  const reset = () => {
    const start = dragStart();
    if (start !== null) {
      document.body.style.userSelect = start.userSelect;
    }

    setDragStart(null);
    setCurrent(0);
  };
  const pointerdown = (evt: PointerEvent) => {
    if (!isAtTop() || !isIndex(evt)) return;
    setDragStart({ y: evt.y, userSelect: document.body.style.userSelect });
    setCurrent(evt.y);

    document.body.style.userSelect = "none";
  };
  const pointerup = () => {
    const x = computePercentage();
    reset();
    if (1 <= x) trigger?.();
  };
  const pointermove = (evt: PointerEvent) => {
    if (dragStart() === null) return;
    setCurrent(evt.y);
  };
  const touchmove = (evt: TouchEvent) => {
    const start = dragStart();
    const touch = evt.touches[0];
    if (start === null || !touch || !evt.cancelable) return;
    if (start.y < touch.clientY) evt.preventDefault();
  };

  const percentage = createMemo(computePercentage);

  onSettled(() => {
    document.addEventListener("pointerdown", pointerdown);
    document.addEventListener("pointermove", pointermove);
    document.addEventListener("pointerup", pointerup);
    document.addEventListener("pointercancel", reset);
    document.addEventListener("touchmove", touchmove, { passive: false });

    return () => {
      reset();

      document.removeEventListener("pointerdown", pointerdown);
      document.removeEventListener("pointermove", pointermove);
      document.removeEventListener("pointerup", pointerup);
      document.removeEventListener("pointercancel", reset);
      document.removeEventListener("touchmove", touchmove);
    };
  });

  return { percentage };
}
