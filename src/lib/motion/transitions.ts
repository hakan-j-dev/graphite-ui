const COMPLETE_PROGRESS = 1;
import {
  getMotionSurface,
  motion,
  resolveDuration,
  resolveEasing,
} from "@carbon/motion";

const BEZIER_SEARCH_ITERATIONS = 20;

export const panelDuration = resolveDuration("moderate-02");
export const panelEasing = motion("standard", "productive");

/** Carbon의 CSS 베지어 곡선을 Svelte transition이 받는 함수로 변환합니다. */
function easingFunction(points: readonly [number, number, number, number]) {
  const [x1, y1, x2, y2] = points;
  const sample = (t: number, p1: number, p2: number) =>
    3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
  return (progress: number) => {
    if (progress <= 0 || progress >= COMPLETE_PROGRESS) return progress;
    let low = 0;
    let high = COMPLETE_PROGRESS;
    for (let index = 0; index < BEZIER_SEARCH_ITERATIONS; index++) {
      const middle = (low + high) / 2;
      if (sample(middle, x1, x2) < progress) low = middle;
      else high = middle;
    }
    return sample((low + high) / 2, y1, y2);
  };
}

/** 알림의 진입과 퇴장에 Carbon 펼침 프리셋을 연결합니다. */
export function disclosureTransition(open: boolean, reduced: boolean) {
  const preset = getMotionSurface("disclosure");
  const easing = open ? preset.enterEasing : preset.exitEasing;
  return {
    duration: reduced ? 0 : Number.parseFloat(resolveDuration(preset.duration)),
    easing: easingFunction(resolveEasing(easing.name, easing.mode)),
  };
}

/** 같은 메뉴 요소에서 진입과 퇴장, 도중 방향 전환을 처리합니다. */
export function createMenuAnimation() {
  let animation: Animation | undefined;
  const preset = getMotionSurface("contextual");
  if (preset.kind !== "reveal")
    throw new Error("Carbon contextual 프리셋을 확인해 주세요.");

  function cancel() {
    animation?.cancel();
    animation = undefined;
  }

  return {
    cancel,
    run(
      element: HTMLElement,
      open: boolean,
      reduced: boolean,
      complete: () => void,
    ) {
      const current = animation
        ? {
            opacity: getComputedStyle(element).opacity,
            transform: getComputedStyle(element).transform,
          }
        : undefined;
      cancel();
      element.inert = !open;
      element.setAttribute("aria-hidden", String(!open));
      element.dataset.motionState = open ? "entering" : "exiting";
      if (reduced) {
        element.dataset.motionState = open ? "open" : "closed";
        complete();
        return;
      }
      const easing = open ? preset.enterEasing : preset.exitEasing;
      const running = element.animate(
        [
          current ?? (open ? preset.exit : preset.enter),
          open ? preset.enter : preset.exit,
        ],
        {
          duration: Number.parseFloat(resolveDuration(preset.duration)),
          easing: motion(easing.name, easing.mode),
          fill: "both",
        },
      );
      animation = running;
      running.onfinish = () => {
        if (animation !== running) return;
        element.dataset.motionState = open ? "open" : "closed";
        cancel();
        complete();
      };
    },
  };
}
