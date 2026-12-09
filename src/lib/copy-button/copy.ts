// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Svelte의 복사·피드백 계약을 공유하고 닫힌 뒤 도착한 비동기 결과를 무시한다.
import { motion, resolveDuration } from "@carbon/motion";
import type { Component } from "svelte";

const MS_PER_SECOND = 1000;
const START_ELAPSED_SECONDS = 0;

export type CopyIcon = Component<{ class?: string }>;
export type CopyAction = (text: string) => void | Promise<void>;
export type CopyAnimation = "fade-in" | "fade-out" | undefined;
export type CopyFeedbackSnapshot = {
  animation: CopyAnimation;
  feedbackOpen: boolean;
  copyPending: boolean;
  isError: boolean;
};

export const COPY_FEEDBACK_TIMEOUT_MS = 2000;

/** Clipboard API가 거절되면 네이티브 복사를 시도하고 기존 포커스를 복구한다. */
export async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // 권한이나 보안 문맥 때문에 거절되어도 브라우저의 기존 복사 기능을 시도한다.
    }
  }
  if (
    typeof document === "undefined" ||
    typeof document.execCommand !== "function"
  )
    throw new Error("Failed to copy");

  const previous = document.activeElement;
  const selection = document.getSelection();
  const ranges = selection
    ? Array.from({ length: selection.rangeCount }, (_, index) =>
        selection.getRangeAt(index).cloneRange(),
      )
    : [];
  const fieldSelection =
    previous instanceof HTMLInputElement ||
    previous instanceof HTMLTextAreaElement
      ? {
          start: previous.selectionStart,
          end: previous.selectionEnd,
          direction: previous.selectionDirection,
        }
      : undefined;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Failed to copy");
  } finally {
    textarea.remove();
    if (previous instanceof HTMLElement && previous.isConnected) {
      previous.focus({ preventScroll: true });
    }
    if (
      selection &&
      ranges.every((range) => range.commonAncestorContainer.isConnected)
    ) {
      selection.removeAllRanges();
      for (const range of ranges) selection.addRange(range);
    }
    // 문서 Range를 복원하면 입력 선택이 접힐 수 있어 입력 범위를 마지막에 복원한다.
    if (
      fieldSelection?.start != null &&
      fieldSelection.end != null &&
      (previous instanceof HTMLInputElement ||
        previous instanceof HTMLTextAreaElement) &&
      previous.isConnected
    )
      previous.setSelectionRange(
        fieldSelection.start,
        fieldSelection.end,
        fieldSelection.direction ?? undefined,
      );
  }
}

export function createCopyFeedbackState(
  onSync?: (snapshot: CopyFeedbackSnapshot) => void,
) {
  let animation: CopyAnimation;
  let feedbackOpen = false;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let copyActive = false;
  let copyPending = false;
  let copyFailed = false;
  let generation = 0;
  let destroyed = false;
  const snapshot = (): CopyFeedbackSnapshot => ({
    animation,
    feedbackOpen,
    copyPending,
    isError: copyFailed,
  });
  const notify = () => onSync?.(snapshot());

  function reset() {
    generation += 1;
    clearTimeout(timeout);
    timeout = undefined;
    animation = undefined;
    feedbackOpen = false;
    copyActive = false;
    copyPending = false;
    copyFailed = false;
  }

  function openFeedback(
    feedbackTimeout: number,
    portalled: boolean,
    error: boolean,
    request: number,
  ) {
    if (destroyed || request !== generation) return;
    copyPending = false;
    copyFailed = error;
    animation = "fade-in";
    feedbackOpen = true;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (destroyed || request !== generation) return;
      if (portalled) reset();
      else animation = "fade-out";
      notify();
    }, feedbackTimeout);
    notify();
  }

  return {
    get snapshot() {
      return snapshot();
    },
    async onClick(
      performCopy: () => void | Promise<void>,
      feedbackTimeout: number,
      portalled = false,
    ) {
      if (destroyed || copyActive || animation === "fade-in") return false;
      const request = ++generation;
      copyActive = true;
      copyPending = true;
      copyFailed = false;
      notify();
      try {
        await performCopy();
      } catch (error) {
        openFeedback(feedbackTimeout, portalled, true, request);
        throw error;
      }
      openFeedback(feedbackTimeout, portalled, false, request);
      return true;
    },
    onAnimationEnd(event: Pick<AnimationEvent, "animationName">) {
      if (event.animationName === "hide-feedback" && animation === "fade-out") {
        reset();
        notify();
      }
    },
    dismiss() {
      reset();
      notify();
    },
    cleanup() {
      destroyed = true;
      reset();
    },
  };
}

type FeedbackAnimationOptions = { phase: CopyAnimation; caret?: boolean };

/** 원본 fade와 AnimationEvent 전달을 유지하며 동작 줄이기·중단을 함께 처리한다. */
export function animateCopyFeedback(
  node: HTMLElement,
  options: FeedbackAnimationOptions,
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const duration = Number.parseFloat(resolveDuration("fast-02"));
  let animation: Animation | undefined;
  let current: FeedbackAnimationOptions = { phase: undefined };
  let run = 0;
  let startedAt = 0;
  let active = false;
  let destroyed = false;

  function emit(
    type: "animationstart" | "animationend" | "animationcancel",
    phase: CopyAnimation,
    caret: boolean | undefined,
    elapsedTime: number,
  ) {
    if (!phase) return;
    const target = caret ? node.parentElement : node;
    target?.dispatchEvent(
      new AnimationEvent(type, {
        animationName: phase === "fade-in" ? "show-feedback" : "hide-feedback",
        elapsedTime,
        pseudoElement: caret ? "::before" : "",
        bubbles: true,
      }),
    );
  }
  function cancel() {
    run += 1;
    animation?.cancel();
    animation = undefined;
    if (active)
      emit(
        "animationcancel",
        current.phase,
        current.caret,
        Math.min(duration, performance.now() - startedAt) / MS_PER_SECOND,
      );
    active = false;
  }
  function update(next: FeedbackAnimationOptions) {
    if (next.phase === current.phase && next.caret === current.caret) return;
    cancel();
    current = next;
    if (!next.phase) return;
    const request = run;
    // Svelte가 부모의 네이티브 이벤트 리스너를 연결한 뒤 시작을 알린다.
    queueMicrotask(() => {
      if (destroyed || request !== run) return;
      active = true;
      startedAt = performance.now();
      emit("animationstart", next.phase, next.caret, START_ELAPSED_SECONDS);
      const finish = () => {
        if (destroyed || request !== run) return;
        active = false;
        emit(
          "animationend",
          next.phase,
          next.caret,
          reduced.matches ? 0 : duration / MS_PER_SECOND,
        );
      };
      if (reduced.matches) {
        queueMicrotask(finish);
        return;
      }
      const hidden = { opacity: 0, visibility: "hidden" };
      const visible = { opacity: 1, visibility: "inherit" };
      animation = node.animate(
        next.phase === "fade-in" ? [hidden, visible] : [visible, hidden],
        {
          duration,
          easing: motion("standard", "productive"),
        },
      );
      animation.finished.then(finish).catch(() => {});
    });
  }
  function reduce() {
    if (!reduced.matches || !active) return;
    animation?.finish();
  }
  reduced.addEventListener("change", reduce);
  update(options);
  return {
    update,
    destroy() {
      cancel();
      destroyed = true;
      reduced.removeEventListener("change", reduce);
    },
  };
}

export const copyButtonSizeClasses = {
  sm: "inline-size-sm block-size-sm",
  md: "inline-size-md block-size-md",
  lg: "inline-size-lg block-size-lg",
  xl: "inline-size-2xl block-size-2xl",
};
