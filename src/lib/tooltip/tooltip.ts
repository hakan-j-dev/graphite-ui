// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 툴팁의 지연과 인접 트리거 인계를 고정 Svelte 원본 계약으로 공유한다.
import { isCompositionKey } from "../internal/composition.js";
import { addPooledListener } from "../portal/portal.js";
import { get, writable, type Writable } from "svelte/store";
import { motion, resolveDuration } from "@carbon/motion";
import type {
  FloatingAlignment,
  FloatingDirection,
} from "../portal/floating-position.js";

// 아이콘 설명의 Svelte 원본 포털 간격과 정렬 보정이다.
export const TOOLTIP_LEAVE_DELAY_MS = 300;
const ICON_HORIZONTAL_GAP_PX = 2;
const LEFT_START_ALIGN_OFFSET_PX = -3;

export const activeButtonTooltip = writable<object | null>(null);
export const activeTooltipIcon = writable<object | null>(null);

// 열려 있는 설명을 먼저 닫아 같은 Escape로 상위 대화상자까지 닫히지 않게 한다.
export function dismissTooltipOnEscape(close: () => void) {
  return addPooledListener(
    "keydown",
    (event) => {
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        isCompositionKey(event)
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      close();
    },
    true,
  );
}

export function createDelayedSetter() {
  let timer: ReturnType<typeof setTimeout> | undefined;
  function schedule(delay: number, callback: () => void) {
    clearTimeout(timer);
    if (delay > 0) timer = setTimeout(callback, delay);
    else callback();
  }
  schedule.cancel = () => clearTimeout(timer);
  return schedule;
}

export function createTooltipHandoff<T>({
  activeTooltip,
  getId,
  enterDelayMs = 100,
  leaveDelayMs = TOOLTIP_LEAVE_DELAY_MS,
}: {
  activeTooltip: Writable<T | null>;
  getId: () => T;
  enterDelayMs?: number;
  leaveDelayMs?: number;
}) {
  const schedule = createDelayedSetter();
  const claim = () => activeTooltip.set(getId());
  const release = () => {
    if (get(activeTooltip) === getId()) activeTooltip.set(null);
  };
  return {
    claim,
    release,
    cancel: schedule.cancel,
    scheduleEnter(onShow: () => void) {
      const current = get(activeTooltip);
      schedule(
        current !== null && current !== getId() ? 0 : enterDelayMs,
        () => {
          onShow();
          claim();
        },
      );
    },
    scheduleLeave(onHide: () => void) {
      schedule(leaveDelayMs, onHide);
    },
  };
}

export function iconTooltipPortalGaps(
  position: FloatingDirection,
  alignment: FloatingAlignment,
) {
  const horizontal = position === "left" || position === "right";
  return {
    horizontalGapLeft: horizontal ? ICON_HORIZONTAL_GAP_PX : 0,
    horizontalGapRight: horizontal ? ICON_HORIZONTAL_GAP_PX : 0,
    gapTop: horizontal ? 0 : 1,
    gapBottom: horizontal ? 0 : 1,
    verticalAlignOffsetLeft:
      position === "left" && alignment === "start"
        ? LEFT_START_ALIGN_OFFSET_PX
        : 0,
    verticalAlignOffsetRight:
      position === "right" && alignment === "end" ? 1 : 0,
  };
}

/** 아이콘 설명의 진입 fade는 원본 모션을 사용하고 동작 줄이기를 따른다. */
export function tooltipFade(node: HTMLElement, visible: boolean) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation: Animation | undefined;
  let current = false;
  function update(next: boolean) {
    if (next === current) return;
    current = next;
    animation?.cancel();
    if (next && !reduced.matches)
      animation = node.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: Number.parseFloat(resolveDuration("fast-01")),
        easing: motion("standard", "productive"),
      });
  }
  const cancel = () => animation?.cancel();
  reduced.addEventListener("change", cancel);
  update(visible);
  return {
    update,
    destroy() {
      cancel();
      reduced.removeEventListener("change", cancel);
    },
  };
}
