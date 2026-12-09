// Copyright IBM Corp. 2021, 2026. Apache-2.0.
// 고정 Carbon v11의 부정 진행 키프레임을 방향과 동작 줄이기에 연결합니다.
export function progressBarAnimation(node: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation: Animation | undefined;
  let previousDirection = "";
  function update() {
    animation?.cancel();
    const styles = getComputedStyle(node);
    previousDirection = styles.direction;
    if (reduced.matches) return;
    const rtl = previousDirection === "rtl";
    const first = rtl ? "-105%" : "25%";
    const last = rtl ? "25%" : "-105%";
    animation = node.animate(
      [
        { backgroundPositionX: first, offset: 0 },
        { backgroundPositionX: last, offset: 0.8 },
        { backgroundPositionX: last, offset: 1 },
      ],
      {
        duration: Number.parseFloat(
          styles.getPropertyValue("--cds-progress-bar-indeterminate-duration"),
        ),
        iterations: Infinity,
        easing: "linear",
      },
    );
  }
  update();
  const observer = new MutationObserver(() => {
    if (getComputedStyle(node).direction !== previousDirection) update();
  });
  // 가장 가까운 dir 속성뿐 아니라 실행 중 바뀌는 상위 요소의 방향도 반영합니다.
  let ancestor: HTMLElement | null = node;
  while (ancestor) {
    observer.observe(ancestor, {
      attributes: true,
      attributeFilter: ["dir", "class", "style"],
    });
    ancestor = ancestor.parentElement;
  }
  reduced.addEventListener("change", update);
  return {
    destroy() {
      animation?.cancel();
      observer.disconnect();
      reduced.removeEventListener("change", update);
    },
  };
}
