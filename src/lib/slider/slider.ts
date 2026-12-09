// Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE
import { motion, resolveDuration } from "@carbon/motion";

const NOT_FOUND = -1;
const SINGLE_STEP = 1;

export type SliderOrientation = "horizontal" | "vertical";
export type SliderMark = { value: number; label?: string };
export type SliderMarks = boolean | ReadonlyArray<SliderMark>;
export type SliderPointerEvent = MouseEvent | TouchEvent;
export type SliderHandle = "lower" | "upper";
export type SliderRangeDetail = { value: number; valueUpper: number };
export type SliderRangeFocusDetail = SliderRangeDetail & {
  handle: SliderHandle;
};

export function clampSlider(value: number, min: number, max: number) {
  if (value > max) return max;
  if (value < min) return min;
  return value;
}

export function resolveSliderMarks(
  marks: SliderMarks,
  min: number,
  max: number,
  step: number,
): SliderMark[] {
  if (!marks) return [];
  if (Array.isArray(marks))
    return marks.filter(
      (mark) =>
        typeof mark?.value === "number" &&
        !Number.isNaN(mark.value) &&
        mark.value >= min &&
        mark.value <= max,
    );
  if (marks !== true || !(step > 0) || max < min) return [];
  const steps = Math.round((max - min) / step);
  const resolved: SliderMark[] = [];
  for (let index = 0; index <= steps; index++)
    resolved.push({ value: index === steps ? max : min + index * step });
  return resolved;
}

export function nearestSliderMark(value: number, marks: SliderMark[]) {
  if (!marks.length) return undefined;
  return marks.reduce((closest, mark) =>
    Math.abs(mark.value - value) < Math.abs(closest.value - value)
      ? mark
      : closest,
  );
}

export function sliderPointerPosition(
  event: SliderPointerEvent,
  orientation: SliderOrientation,
) {
  const point = "touches" in event ? event.touches[0] : event;
  if (!point) return null;
  return orientation === "vertical" ? point.clientY : point.clientX;
}

export function sliderTrackAxis(
  rect: DOMRect,
  orientation: SliderOrientation,
  rtl = false,
) {
  return orientation === "vertical"
    ? { start: rect.bottom, length: -rect.height }
    : rtl
      ? { start: rect.right, length: -rect.width }
      : { start: rect.left, length: rect.width };
}

export function sliderValueFromPointer(
  event: SliderPointerEvent,
  rect: DOMRect,
  {
    orientation,
    min,
    max,
    step,
    offset = 0,
    rtl = false,
  }: {
    orientation: SliderOrientation;
    min: number;
    max: number;
    step: number;
    offset?: number;
    rtl?: boolean;
  },
) {
  const point = sliderPointerPosition(event, orientation);
  if (point == null) return null;
  const { start, length } = sliderTrackAxis(rect, orientation, rtl);
  const next =
    min +
    Math.round(((max - min) * ((point - offset - start) / length)) / step) *
      step;
  return clampSlider(next, min, max);
}

export function sliderKeyboardValue(
  event: KeyboardEvent,
  value: number,
  {
    min,
    max,
    step,
    stepMultiplier,
    snapToMarks = false,
    marks = [],
    rtl = false,
  }: {
    min: number;
    max: number;
    step: number;
    stepMultiplier: number;
    snapToMarks?: boolean;
    marks?: SliderMark[];
    rtl?: boolean;
  },
) {
  if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    return event.key === "Home" ? min : max;
  }
  const directions: Record<string, number> = {
    ArrowDown: -1,
    ArrowLeft: rtl ? 1 : -1,
    ArrowRight: rtl ? -1 : 1,
    ArrowUp: 1,
    PageDown: -1,
    PageUp: 1,
  };
  const direction = directions[event.key];
  if (!direction) return undefined;
  event.preventDefault();
  const large =
    event.shiftKey || event.key === "PageUp" || event.key === "PageDown";
  if (snapToMarks && marks.length) {
    const stops = [...marks].sort((a, b) => a.value - b.value);
    const currentIndex = stops.findIndex((mark) => mark.value === value);
    const fromIndex =
      currentIndex === NOT_FOUND
        ? stops.indexOf(nearestSliderMark(value, stops)!)
        : currentIndex;
    const nextIndex = Math.max(
      0,
      Math.min(
        stops.length - 1,
        fromIndex + direction * (large ? stepMultiplier : SINGLE_STEP),
      ),
    );
    return stops[nextIndex].value;
  }
  const delta =
    step *
    (large ? (max - min) / step / stepMultiplier : SINGLE_STEP) *
    direction;
  return clampSlider(Math.round((value + delta) / step) * step, min, max);
}

export function formatSliderRangeLabel(
  label: string,
  value: number,
  formatValue?: (value: number) => string,
) {
  return label || (formatValue ? formatValue(value) : value);
}

/** 원본처럼 폼을 초기화해도 마지막 바인딩 값을 유지합니다. */
export function reflectSliderDefaultValue(
  node: HTMLInputElement,
  value: number,
) {
  const apply = (next: number) => (node.defaultValue = String(next));
  apply(value);
  return { update: apply };
}

/** 수평 트랙의 실제 상속 방향과 포인터·키보드 축을 함께 갱신합니다. */
export function observeSliderDirection(
  node: HTMLElement,
  update: (rtl: boolean) => void,
) {
  const read = () => update(getComputedStyle(node).direction === "rtl");
  const observer = new MutationObserver(read);
  let ancestor: HTMLElement | null = node;
  while (ancestor) {
    observer.observe(ancestor, {
      attributes: true,
      attributeFilter: ["dir", "class", "style"],
    });
    ancestor = ancestor.parentElement;
  }
  read();
  return { destroy: () => observer.disconnect() };
}

type DragOptions = {
  start: (event: SliderPointerEvent) => boolean;
  move: (event: SliderPointerEvent) => void;
  stop: () => void;
};

/** 트랙 밖까지 이어지는 마우스·터치 조작을 원본의 종료 이벤트까지 추적합니다. */
export function sliderDrag(node: HTMLElement, options: DragOptions) {
  let active = false;
  const owner = node.ownerDocument;
  const moveMouse = (event: MouseEvent) => options.move(event);
  const moveTouch = (event: TouchEvent) => options.move(event);
  const detach = () => {
    owner.removeEventListener("mousemove", moveMouse);
    owner.removeEventListener("touchmove", moveTouch);
    owner.removeEventListener("mouseup", stop);
    owner.removeEventListener("touchend", stop);
    owner.removeEventListener("touchcancel", stop);
  };
  const stop = () => {
    if (!active) return;
    active = false;
    detach();
    options.stop();
  };
  const start = (event: SliderPointerEvent) => {
    if (!options.start(event)) return;
    active = true;
    owner.addEventListener("mousemove", moveMouse, { passive: true });
    owner.addEventListener("touchmove", moveTouch, { passive: true });
    owner.addEventListener("mouseup", stop);
    owner.addEventListener("touchend", stop);
    owner.addEventListener("touchcancel", stop);
  };
  node.addEventListener("mousedown", start);
  node.addEventListener("touchstart", start, { passive: true });
  return {
    update(next: DragOptions) {
      options = next;
    },
    destroy() {
      active = false;
      detach();
      node.removeEventListener("mousedown", start);
      node.removeEventListener("touchstart", start);
    },
  };
}

export const sliderMotionStyle = `--slider-duration:${resolveDuration("fast-02")}; --slider-input-duration:${resolveDuration("fast-01")}; --slider-easing:${motion("standard", "productive")}`;

export const sliderRootClass =
  "type-body-compact-01 flex flex-auto flex-col items-start min-inline-0";
export const sliderInputClass =
  "type-sans type-body-compact-01 box-border m-0 block-size-md rounded-00 border-0 border-be border-border-strong px-05 py-0 appearance-textfield text-text-primary caret-text-primary outline-2 -outline-offset-2 focus:outline-focus focus:outline-solid active:outline-focus active:outline-solid [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [@media_screen_and_(prefers-contrast)]:active:outline-dotted disabled:cursor-not-allowed disabled:text-text-disabled disabled:outline-none disabled:[-webkit-text-fill-color:var(--cds-text-disabled)] [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden forced-colors:focus:outline-[Highlight] [transition:background-color_var(--slider-input-duration)_var(--slider-easing),outline_var(--slider-input-duration)_var(--slider-easing)] motion-reduce:transition-none";
export const sliderTrackClass =
  "absolute forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText] before:absolute before:inline-block before:content-[''] before:bg-border-subtle";
export const sliderFilledClass =
  "absolute pointer-events-none transition-colors duration-(--slider-duration) ease-(--slider-easing) motion-reduce:transition-none forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none";

export function sliderAreaClass({
  orientation,
  fullWidth,
  hasMarkLabels,
  disabled,
  readonly,
}: {
  orientation: SliderOrientation;
  fullWidth: boolean;
  hasMarkLabels: boolean;
  disabled: boolean;
  readonly: boolean;
}) {
  return [
    "group/slider relative",
    disabled
      ? "cursor-not-allowed"
      : readonly
        ? "cursor-default"
        : "cursor-pointer",
    orientation === "vertical"
      ? [
          "inline-01 min-inline-0 max-inline-none block-(--cds-slider-vertical-block-size) my-05 px-05 py-0",
          hasMarkLabels && "me-08",
        ]
      : [
          "inline-full min-inline-(--cds-slider-min-inline-size) pt-05",
          fullWidth
            ? "max-inline-none"
            : "max-inline-(--cds-slider-max-inline-size)",
          hasMarkLabels ? "pb-07" : "pb-05",
        ],
  ];
}
