import { createEffect, createSignal, onCleanup, type JSX } from "solid-js";
import { buildClassName } from "../../utils/buildClassName";

export type SlideOption = {
  id: number;

  children: JSX.Element;
};

type StackSliderProps = {
  class?: string;
  history: number[];
  options: SlideOption[];
};

export const VirtualSlider = (props: StackSliderProps) => {
  const [prevHistory, setPrevHistory] = createSignal<number[]>(props.history);
  const [leavingId, setLeavingId] = createSignal<number | null>(null);
  const [direction, setDirection] = createSignal<"forward" | "backward" | "">("");

  const [height, setHeight] = createSignal<string>("auto");

  let enteringRef!: HTMLDivElement;
  let leavingRef!: HTMLDivElement;
  let timer: ReturnType<typeof setTimeout> | null = null;

  createEffect(() => {
    const currentStack = props.history;
    const oldStack = prevHistory();

    const currentId = currentStack[currentStack.length - 1];
    const oldId = oldStack[oldStack.length - 1];

    if (currentId === oldId) return;

    const isForward = currentStack.length >= oldStack.length;

    setLeavingId(oldId);
    setDirection(isForward ? "forward" : "backward");

    requestAnimationFrame(() => {
      if (!enteringRef || !leavingRef) return;

      const oldHeight = leavingRef.getBoundingClientRect().height;
      const newHeight = enteringRef.getBoundingClientRect().height;

      // Если анимируете ширину на десктопе — аналогично:
      // const oldWidth = leavingRef.getBoundingClientRect().width;
      // const newWidth = enteringRef.getBoundingClientRect().width;

      setHeight(`${oldHeight}px`);

      requestAnimationFrame(() => {
        setHeight(`${newHeight}px`);
      });
    });

    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      setLeavingId(null);
      setDirection("");
      setPrevHistory(currentStack);
      setHeight("auto");
    }, 300);
  });

  onCleanup(() => {
    if (timer) clearTimeout(timer);
  });

  const activeId = () => props.history[props.history.length - 1];

  const renderSlide = (id: number) => props.options.find((opt) => opt.id === id)?.children;

  return (
    <div class={buildClassName("Slider", `${direction()}`, props.class)} style={{ height: height() }}>
      <div ref={enteringRef} class={buildClassName("slide entering custom-scroll")}>
        {renderSlide(activeId())}
      </div>

      {leavingId() !== null && (
        <div ref={leavingRef} class={buildClassName("slide leaving custom-scroll")}>
          {renderSlide(leavingId()!)}
        </div>
      )}
    </div>
  );
};
