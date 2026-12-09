import { motion, resolveDuration } from "@carbon/motion";

const HEIGHT_CHANGE_TOLERANCE_PX = 0.5;

/** 자식의 실제 높이 변화만 보간하고, 완료 후에는 다시 자연 높이로 배치합니다. */
export function animateHeight(node: HTMLElement) {
  const content = node.firstElementChild;
  if (!(content instanceof HTMLElement)) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation: Animation | undefined;
  let frame = 0;
  const measure = () => {
    const style = getComputedStyle(content);
    return (
      content.getBoundingClientRect().height +
      Number.parseFloat(style.marginTop) +
      Number.parseFloat(style.marginBottom)
    );
  };
  let height = measure();
  let rendered = content.getClientRects().length > 0;

  function cancel() {
    animation?.cancel();
    animation = undefined;
    delete node.dataset.heightAnimating;
  }

  const update = () => {
    const nextRendered = content.getClientRects().length > 0;
    const nextHeight = measure();
    // 닫힌 대화상자의 입력은 숨은 높이 0에서 펼치지 않고 처음부터 자연 높이로 보인다.
    if (!nextRendered || !rendered) {
      rendered = nextRendered;
      height = nextHeight;
      cancel();
      return;
    }
    if (Math.abs(nextHeight - height) < HEIGHT_CHANGE_TOLERANCE_PX) return;
    const from = animation ? node.getBoundingClientRect().height : height;
    height = nextHeight;
    cancel();
    if (reduced.matches || node.closest(".cf-reduced-motion")) return;
    node.dataset.heightAnimating = "true";
    const running = node.animate(
      [{ height: `${from}px` }, { height: `${nextHeight}px` }],
      {
        duration: Number.parseFloat(resolveDuration("moderate-02")),
        easing: motion("standard", "productive"),
      },
    );
    animation = running;
    running.onfinish = () => {
      if (animation === running) cancel();
    };
  };

  // DOM 변경은 ResizeObserver 전달 전에 반영해 첫 화면이 최종 높이로 튀지 않게 한다.
  // 크기 관찰 콜백에서 높이를 바꾸면 상위 폼의 관찰 알림이 같은 프레임에 밀릴 수 있다.
  function updateBeforePaint() {
    cancelAnimationFrame(frame);
    frame = 0;
    update();
  }
  const mutations = new MutationObserver(updateBeforePaint);
  mutations.observe(content, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
  });
  const observer = new ResizeObserver(() => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  });
  observer.observe(content);
  window.addEventListener("resize", updateBeforePaint);
  reduced.addEventListener("change", cancel);
  return {
    destroy() {
      observer.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateBeforePaint);
      reduced.removeEventListener("change", cancel);
      cancel();
    },
  };
}
