// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
import { tick } from "svelte";

export function createStatusAnnouncer(setStatusText) {
  return async function announceStatus(text) {
    setStatusText("");
    await tick();
    setStatusText(text);
  };
}

export function createMenuCloseHandler({ getOpen, setOpen, dispatch }) {
  return function close(trigger) {
    if (getOpen()) {
      setOpen(false);
      dispatch("close", { trigger });
    }
  };
}

export async function applyPostClearOptions(options, setOpen, getFocusTarget) {
  await tick();
  if (options?.open === true) setOpen(true);
  if (options?.focus !== false) getFocusTarget()?.focus();
}
