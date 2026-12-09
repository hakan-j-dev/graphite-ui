// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon loading/_animation.scss의 회전과 종료 모션을 원본에서 추출한 값으로 실행한다.
export function loadingAnimation(node: HTMLDivElement, active: boolean) {
  let animations: Animation[] = [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const strokes = new Map<SVGCircleElement, Animation>();
  const styles = getComputedStyle(node);
  const value = (name: string) =>
    styles.getPropertyValue(`--cds-loading-${name}`).trim();
  const milliseconds = (name: string) => Number.parseFloat(value(name));
  function cancel() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    strokes.forEach((animation) => animation.cancel());
    strokes.clear();
  }
  function syncStrokes(reset = false) {
    const circles = [...node.querySelectorAll("circle")];
    for (const [circle, animation] of strokes) {
      if (reset || reduced.matches || !circles.includes(circle)) {
        animation.cancel();
        strokes.delete(circle);
      }
    }
    if (reduced.matches) return;
    for (const circle of circles) {
      if (strokes.has(circle)) continue;
      const duration = milliseconds(
        active ? "initial-duration" : "stop-duration",
      );
      strokes.set(
        circle,
        circle.animate(
          active
            ? [
                { strokeDashoffset: value("circumference") },
                { strokeDashoffset: value("stroke-offset") },
              ]
            : [
                { strokeDashoffset: value("stroke-offset") },
                { strokeDashoffset: value("circumference") },
              ],
          {
            duration,
            delay: active ? 0 : duration,
            easing: value(active ? "stroke-easing" : "stop-easing"),
            fill: active ? "none" : "forwards",
          },
        ),
      );
    }
  }
  function run() {
    cancel();
    if (active) {
      animations.push(
        node.animate(
          [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
          {
            duration: milliseconds("spin-duration"),
            iterations: Infinity,
            fill: "forwards",
            easing: "linear",
          },
        ),
      );
    } else {
      const duration = milliseconds("stop-duration");
      const easing = value("stop-easing");
      animations.push(
        node.animate(
          [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
          { duration, easing, fill: "forwards" },
        ),
      );
      animations.push(
        node.animate(
          [{ transform: "rotate(0deg)" }, { transform: "rotate(-360deg)" }],
          { duration, delay: duration, easing, fill: "forwards" },
        ),
      );
    }
    syncStrokes();
  }
  run();
  // small 전환으로 추가되는 배경 원도 원본 CSS처럼 개별 진입 모션을 갖는다.
  const observer = new MutationObserver(() => syncStrokes());
  observer.observe(node, { childList: true, subtree: true });
  const changeMotion = () => syncStrokes(true);
  reduced.addEventListener("change", changeMotion);
  return {
    update(next: boolean) {
      if (next === active) return;
      active = next;
      run();
    },
    destroy() {
      cancel();
      observer.disconnect();
      reduced.removeEventListener("change", changeMotion);
    },
  };
}
