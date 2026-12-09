// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// React Popover의 middleware 순서를 유지하며 내용은 원래 DOM 안에서 고정 배치한다.
import {
  arrow,
  autoUpdate,
  computePosition,
  flip,
  hide,
  offset,
  type Boundary,
  type Placement,
} from "@floating-ui/dom";

const SIDE = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right",
} as const;
const REM_BASE_PX = 16;
const PX_MULTIPLIER = 1;
const POPOVER_DEFAULT_OFFSET_PX = 10;
const AI_CARET_OFFSET_PX = 7;
const NO_CARET_OFFSET_PX = 4;
const bottomFallbacks: Placement[] = [
  "bottom",
  "bottom-start",
  "bottom-end",
  "right",
  "right-start",
  "right-end",
  "left",
  "left-start",
  "left-end",
  "top",
  "top-start",
  "top-end",
];
const topFallbacks: Placement[] = [
  "top",
  "top-start",
  "top-end",
  "left",
  "left-start",
  "left-end",
  "right",
  "right-start",
  "right-end",
  "bottom",
  "bottom-start",
  "bottom-end",
];
function dimension(value: string, fallback: number) {
  const match = value.trim().match(/^(-?[\d.]+)(px|rem)$/);
  return match
    ? Number(match[1]) * (match[2] === "rem" ? REM_BASE_PX : PX_MULTIPLIER)
    : fallback;
}

export function positionAILabel(options: {
  root: HTMLElement;
  reference: HTMLElement;
  floating: HTMLElement;
  caretElement: HTMLElement | null;
  align: Placement;
  boundary?: Boundary;
  caret: boolean;
  isTabTip: boolean;
  alignmentAxisOffset: number;
  inlineStyle?: string | null;
  onplacement: (placement: Placement) => void;
}) {
  const {
    root,
    reference,
    floating,
    caretElement,
    align,
    boundary,
    caret,
    isTabTip,
    alignmentAxisOffset,
    onplacement,
  } = options;
  let disposed = false;
  let revision = 0;
  let lastSide = align.split("-")[0];
  let alignmentFrame: number | undefined;
  const update = async () => {
    const current = ++revision;
    const style = getComputedStyle(root);
    const distance = dimension(
      style.getPropertyValue("--cds-popover-offset"),
      POPOVER_DEFAULT_OFFSET_PX,
    );
    const caretValue = style.getPropertyValue("--cds-popover-caret-height");
    // 생성 기초의 기본값은 원본의 CSS fallback이다. React의 AI 자식 초기 높이는 7px이다.
    const defaultCaret = getComputedStyle(
      document.documentElement,
    ).getPropertyValue("--cds-popover-caret-height");
    const caretHeight =
      caretValue === defaultCaret &&
      !/--cds-popover-caret-height\s*:/.test(options.inlineStyle ?? "") &&
      !root.style.getPropertyValue("--cds-popover-caret-height")
        ? AI_CARET_OFFSET_PX
        : dimension(caretValue, AI_CARET_OFFSET_PX);
    const result = await computePosition(reference, floating, {
      placement: align,
      strategy: "fixed",
      middleware: [
        offset(
          isTabTip
            ? { mainAxis: 0 }
            : {
                mainAxis: caret ? distance : NO_CARET_OFFSET_PX,
                alignmentAxis: alignmentAxisOffset,
              },
        ),
        flip({
          fallbackPlacements: isTabTip
            ? align.includes("bottom")
              ? ["bottom-start", "bottom-end", "top-start", "top-end"]
              : ["top-start", "top-end", "bottom-start", "bottom-end"]
            : align.includes("bottom")
              ? bottomFallbacks
              : topFallbacks,
          fallbackStrategy: "initialPlacement",
          fallbackAxisSideDirection: "start",
          boundary,
        }),
        ...(caretElement
          ? [arrow({ element: caretElement, padding: 16 })]
          : []),
        hide(),
      ],
    });
    if (disposed || current !== revision) return;
    onplacement(result.placement);
    const nextSide = result.placement.split("-")[0];
    if (lastSide !== nextSide) {
      lastSide = nextSide;
      // 방향이 바뀌면 caret의 가로·세로가 바뀐다. 새 DOM 치수로 한 번 더 맞춘다.
      if (alignmentFrame !== undefined) cancelAnimationFrame(alignmentFrame);
      alignmentFrame = requestAnimationFrame(() => {
        alignmentFrame = undefined;
        void update();
      });
    }
    Object.assign(floating.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      transform: `translate(${Math.round(result.x * devicePixelRatio) / devicePixelRatio}px, ${Math.round(result.y * devicePixelRatio) / devicePixelRatio}px)`,
      visibility: result.middlewareData.hide?.referenceHidden
        ? "hidden"
        : "visible",
    });
    if (caret && caretElement && result.middlewareData.arrow) {
      const { x, y } = result.middlewareData.arrow;
      Object.assign(caretElement.style, {
        left: x == null ? "" : `${x}px`,
        top: y == null ? "" : `${y}px`,
        right: "",
        bottom: "",
      });
      caretElement.style[
        SIDE[result.placement.split("-")[0] as keyof typeof SIDE]
      ] = `${-caretHeight}px`;
    }
  };
  const cleanup = autoUpdate(reference, floating, () => void update());
  return () => {
    disposed = true;
    revision++;
    if (alignmentFrame !== undefined) cancelAnimationFrame(alignmentFrame);
    cleanup();
  };
}
