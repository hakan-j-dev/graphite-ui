import type { Readable, Writable } from "svelte/store";

const NO_STEP_INDEX = -1;
const NEXT_STEP = 1;
const PREVIOUS_STEP = -1;

export type ProgressStepRegistration = {
  id: string;
  complete: boolean;
  disabled: boolean;
};
export type ProgressStepState = ProgressStepRegistration & {
  index: number;
  current: boolean;
};
export type CarbonProgressIndicatorContext = {
  steps: Writable<readonly ProgressStepState[]>;
  stepsById: Readable<Record<string, ProgressStepState>>;
  preventChangeOnClick: Readable<boolean>;
  add(step: ProgressStepRegistration): void;
  remove(id: string): void;
  change(index: number): void;
};
export type ProgressIndicatorContext = CarbonProgressIndicatorContext & {
  readonly vertical: boolean;
  readonly spaceEqually: boolean;
  readonly allowIncompleteClick: boolean;
};
export const progressIndicatorContext = Symbol("careflow:ProgressIndicator");

export function progressRootClass(vertical: boolean) {
  return [
    "cf-progress box-border flex list-none m-0 border-0 p-0 align-baseline",
    vertical && "flex-col",
  ];
}

export function progressStepClass(vertical: boolean, spaceEqually: boolean) {
  return [
    "cf-progress-step relative inline-flex flex-row overflow-visible",
    vertical
      ? "content-start inline-[initial] min-inline-[initial] min-block-(--cds-progress-indicator-vertical-step-min-height)"
      : [
          "inline-(--cds-progress-indicator-step-width)",
          spaceEqually
            ? "grow min-inline-(--cds-progress-indicator-step-width)"
            : "min-inline-(--cds-progress-indicator-step-min-width)",
        ],
  ];
}

export function progressButtonClass(vertical: boolean) {
  return [
    "cf-progress-step-button box-border flex appearance-none inline-full bg-transparent border-0 m-0 p-0 text-start align-baseline focus:outline-none [&::-moz-focus-inner]:border-0",
    vertical &&
      "content-start inline-[initial] min-inline-[initial] min-block-(--cds-progress-indicator-vertical-step-min-height)",
  ];
}

export function progressIconClass(vertical: boolean) {
  return [
    "[&_svg]:relative [&_svg]:z-1 [&_svg]:shrink-0 [&_svg]:rounded-full [&_svg]:inline-05 [&_svg]:block-05",
    vertical
      ? "[&_svg]:inline-block [&_svg]:mt-(--cds-progress-indicator-vertical-top-offset) [&_svg]:mx-03"
      : "[&_svg]:mt-(--cds-progress-indicator-icon-margin-top) [&_svg]:me-03",
  ];
}

export function progressLabelClass(vertical: boolean, spaceEqually: boolean) {
  return [
    "cf-progress-label overflow-hidden type-progress-indicator-label text-ellipsis text-text-primary before:block before:content-[''] [@media(any-hover:hover)]:[&:hover]:shadow-[0_1px_var(--cds-link-primary-hover)] [@media(any-hover:hover)]:[&:hover]:text-link-primary-hover [@media(any-hover:hover)]:[&:hover]:cursor-pointer [transition:box-shadow_var(--progress-indicator-duration)_var(--progress-indicator-easing),color_var(--progress-indicator-duration)_var(--progress-indicator-easing)] motion-reduce:transition-none",
    vertical
      ? "inline-block m-0 inline-[initial] max-inline-13 align-top whitespace-normal"
      : [
          "block mt-03 whitespace-nowrap",
          spaceEqually
            ? "me-04 max-inline-full"
            : "max-inline-(--cds-progress-indicator-label-max-width)",
        ],
  ]
    .flat()
    .filter(Boolean)
    .join(" ");
}

export function progressLineClass(vertical: boolean, spaceEqually: boolean) {
  return [
    "cf-progress-line absolute inset-s-0 border [border-style:inset] border-transparent",
    vertical
      ? "block-full inline-px inset-bs-0"
      : [
          "block-01",
          spaceEqually
            ? "inline-full min-inline-(--cds-progress-indicator-step-width)"
            : "inline-(--cds-progress-indicator-step-width)",
        ],
  ];
}

/** 방향에 따라 순환 이동하며 모든 활성 단계의 탭 정지를 유지합니다. */
export function progressKeydown(
  node: HTMLUListElement,
  event: KeyboardEvent,
  vertical: boolean,
) {
  const selector = ".cf-progress-step-button";
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target !== node && !target.closest(selector)) return;
  const items = [...node.querySelectorAll<HTMLButtonElement>(selector)];
  if (!items.length) return;
  const isDisabled = (item: HTMLElement) =>
    item.hasAttribute("disabled") ||
    item.getAttribute("aria-disabled") === "true";
  const active = items.findIndex((item) => item === document.activeElement);
  let next = NO_STEP_INDEX;
  if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    const indices = items.map((_, index) => index);
    if (event.key === "End") indices.reverse();
    next = indices.find((index) => !isDisabled(items[index])) ?? active;
  } else {
    const rtl = !vertical && getComputedStyle(node).direction === "rtl";
    const nextKey = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    const previousKey = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
    const direction =
      event.key === nextKey
        ? NEXT_STEP
        : event.key === previousKey
          ? PREVIOUS_STEP
          : 0;
    if (!direction) return;
    let candidate = active;
    for (let attempt = 0; attempt < items.length; attempt++) {
      candidate += direction;
      if (candidate < 0) candidate = items.length - 1;
      else if (candidate >= items.length) candidate = 0;
      if (!isDisabled(items[candidate])) {
        next = candidate;
        break;
      }
    }
    if (next < 0) next = active;
  }
  if (next < 0) return;
  event.preventDefault();
  items[next].focus();
}
