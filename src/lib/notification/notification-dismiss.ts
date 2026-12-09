// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 원본의 남은 시간과 문서 비표시 중 일시 정지를 동일하게 유지한다.
export function createNotificationTimeout() {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let onTimeout = () => {};
  let remaining = 0,
    startedAt = 0,
    active = false,
    paused = false,
    hiddenPause = false,
    listening = false;
  function listen() {
    if (listening || typeof document === "undefined") return;
    listening = true;
    document.addEventListener("visibilitychange", onVisibility);
  }
  function unlisten() {
    if (!listening) return;
    listening = false;
    document.removeEventListener("visibilitychange", onVisibility);
  }
  function schedule(ms: number) {
    clearTimeout(timer);
    remaining = ms;
    startedAt = Date.now();
    timer = setTimeout(() => {
      timer = undefined;
      active = false;
      remaining = 0;
      paused = false;
      unlisten();
      onTimeout();
    }, ms);
  }
  function pause() {
    if (!active || paused || timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    remaining = Math.max(0, remaining - (Date.now() - startedAt));
    paused = true;
  }
  function resume() {
    if (!paused || !active) return;
    paused = false;
    if (typeof window === "undefined") return;
    if (remaining <= 0) {
      active = false;
      remaining = 0;
      unlisten();
      onTimeout();
      return;
    }
    schedule(remaining);
  }
  function onVisibility() {
    if (document.hidden) {
      if (!active || paused) return;
      pause();
      hiddenPause = true;
      return;
    }
    if (hiddenPause) {
      hiddenPause = false;
      resume();
    }
  }
  return {
    sync(open: boolean, timeout: number, callback: () => void) {
      clearTimeout(timer);
      timer = undefined;
      paused = false;
      hiddenPause = false;
      onTimeout = callback;
      active = typeof window !== "undefined" && open && timeout > 0;
      if (active) {
        listen();
        schedule(timeout);
      } else {
        unlisten();
        remaining = 0;
      }
    },
    pause,
    resume,
    clear() {
      unlisten();
      clearTimeout(timer);
      timer = undefined;
      remaining = 0;
      active = false;
      paused = false;
      hiddenPause = false;
    },
  };
}
