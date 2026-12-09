export const skeletonBaseClass =
  "cf-skeleton relative pointer-events-none border-0 bg-skeleton-background p-0 shadow-none hover:cursor-default hover:outline-none focus:outline-none active:outline-none forced-colors:bg-[CanvasText]";
export const skeletonShimmerClass =
  "absolute inset-s-0 inset-bs-0 block-full inline-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none";

/** Carbon의 skeleton 전용 키프레임과 동작 줄이기 설정을 연결합니다. */
export function animateSkeleton(node: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation: Animation | undefined;
  function update() {
    animation?.cancel();
    if (reduced.matches) return;
    // @carbon/styles의 utilities/_keyframes.scss와 _skeleton.scss 원본입니다.
    animation = node.animate(
      [
        {
          offset: 0,
          opacity: 0.3,
          transform: "scaleX(0)",
          transformOrigin: "left",
          easing: "ease-in-out",
        },
        {
          offset: 0.2,
          opacity: 1,
          transform: "scaleX(1)",
          transformOrigin: "left",
          easing: "ease-in-out",
        },
        {
          offset: 0.28,
          transform: "scaleX(1)",
          transformOrigin: "right",
          easing: "ease-in-out",
        },
        {
          offset: 0.51,
          transform: "scaleX(0)",
          transformOrigin: "right",
          easing: "ease-in-out",
        },
        {
          offset: 0.58,
          transform: "scaleX(0)",
          transformOrigin: "right",
          easing: "ease-in-out",
        },
        {
          offset: 0.82,
          transform: "scaleX(1)",
          transformOrigin: "right",
          easing: "ease-in-out",
        },
        {
          offset: 0.83,
          transform: "scaleX(1)",
          transformOrigin: "left",
          easing: "ease-in-out",
        },
        {
          offset: 0.96,
          transform: "scaleX(0)",
          transformOrigin: "left",
          easing: "ease-in-out",
        },
        {
          offset: 1,
          opacity: 0.3,
          transform: "scaleX(0)",
          transformOrigin: "left",
          easing: "ease-in-out",
        },
      ],
      { duration: 3000, easing: "linear", iterations: Infinity },
    );
  }
  update();
  reduced.addEventListener("change", update);
  return {
    destroy() {
      animation?.cancel();
      reduced.removeEventListener("change", update);
    },
  };
}
