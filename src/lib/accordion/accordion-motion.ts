import { motion, resolveDuration } from "@carbon/motion";

/** 원본의 빠른 펼침 곡선을 실제 콘텐츠 높이에 적용하고 완료 후 자연 높이로 돌립니다. */
export function accordionDisclosure(node: HTMLElement, open: boolean) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentOpen = open;
  let animation: Animation | undefined;

  function finish() {
    animation?.cancel();
    animation = undefined;
    node.hidden = !currentOpen;
    delete node.dataset.animating;
  }

  function update(nextOpen: boolean) {
    if (currentOpen === nextOpen) return;
    const wasAnimating = Boolean(animation);
    // Svelte가 hidden을 먼저 반영해도 진행 중인 애니메이션의 실제 높이를 읽습니다.
    node.hidden = false;
    const currentHeight = node.getBoundingClientRect().height;
    const currentOpacity = getComputedStyle(node).opacity;
    currentOpen = nextOpen;
    animation?.cancel();
    if (reduced.matches) {
      finish();
      return;
    }
    const style = getComputedStyle(node);
    const expanded = {
      height: `${node.scrollHeight}px`,
      paddingBlockStart: style.paddingBlockStart,
      paddingBlockEnd: style.paddingBlockEnd,
      opacity: 1,
      overflow: "hidden",
    };
    const collapsed = {
      height: "0px",
      paddingBlockStart: "0px",
      paddingBlockEnd: "0px",
      opacity: 0,
      overflow: "hidden",
    };
    const from = wasAnimating
      ? { ...expanded, height: `${currentHeight}px`, opacity: currentOpacity }
      : nextOpen
        ? collapsed
        : expanded;
    node.dataset.animating = nextOpen ? "expanding" : "collapsing";
    animation = node.animate([from, nextOpen ? expanded : collapsed], {
      duration: Number.parseFloat(resolveDuration("fast-02")),
      easing: motion("entrance", "productive"),
    });
    animation.onfinish = finish;
  }

  reduced.addEventListener("change", finish);
  return {
    update,
    destroy() {
      animation?.cancel();
      reduced.removeEventListener("change", finish);
    },
  };
}
