// Copyright IBM Corp. 2023, 2026. Apache-2.0.
// 고정 @carbon/styles 1.118.0의 ai-label과 slug 규격을 Tailwind로 연결한다.
import type { Placement } from "@floating-ui/dom";
import type { AILabelSize } from "./ai-label.js";

export const aiLabelSizes: Record<AILabelSize, string> = {
  mini: "type-ai-label-mini block-(--cds-ai-label-mini-block-size) inline-(--cds-ai-label-mini-inline-size)",
  "2xs":
    "type-ai-label-2xs block-(--cds-ai-label-2xs-block-size) inline-(--cds-ai-label-2xs-inline-size)",
  xs: "type-ai-label-xs block-(--cds-ai-label-xs-block-size) inline-(--cds-ai-label-xs-inline-size)",
  sm: "type-ai-label-sm block-(--cds-ai-label-sm-block-size) inline-(--cds-ai-label-sm-inline-size)",
  md: "type-ai-label-md block-(--cds-ai-label-md-block-size) inline-(--cds-ai-label-md-inline-size)",
  lg: "type-ai-label-lg block-(--cds-ai-label-lg-block-size) inline-(--cds-ai-label-lg-inline-size)",
  xl: "type-ai-label-xl block-(--cds-ai-label-xl-block-size) inline-(--cds-ai-label-xl-inline-size)",
};
export const aiLabelInlineSizes: Record<AILabelSize, string> = {
  mini: "type-ai-label-inline-small",
  "2xs": "type-ai-label-inline-small",
  xs: "type-ai-label-inline-small",
  sm: "type-ai-label-inline-small",
  md: "type-ai-label-inline-medium",
  lg: "type-ai-label-inline-large",
  xl: "type-ai-label-inline-large",
};
export const aiLabelAdditionalSizes: Record<AILabelSize, string> = {
  mini: "type-ai-label-additional-small",
  "2xs": "type-ai-label-additional-small",
  xs: "type-ai-label-additional-small",
  sm: "type-ai-label-additional-small",
  md: "type-ai-label-additional-medium",
  lg: "type-ai-label-additional-large",
  xl: "type-ai-label-additional-large",
};
export const aiLabelButtonBase =
  "cf-ai-label__button relative flex items-center justify-center p-0 m-0 appearance-none text-start align-baseline border border-solid bg-transparent text-text-primary outline-none cursor-pointer transition-[color,border-color,box-shadow,background] duration-(--ai-label-transition-duration) ease-(--ai-label-transition-easing) motion-reduce:transition-none focus:border-focus";
export const aiLabelInlineButton =
  "cf-ai-label__button--inline rounded-(--cds-ai-label-inline-radius) block-auto inline-auto px-02 hover:border-icon-secondary hover:bg-transparent hover:text-text-secondary hover:focus:border-focus";
export const aiLabelInlineText =
  "before:absolute before:inline-block before:content-[''] before:bg-icon-primary before:inset-bs-1/2 before:inset-s-0 before:-translate-y-1/2 before:opacity-100 before:transition-[background,box-shadow] before:duration-(--ai-label-transition-duration) before:ease-(--ai-label-transition-easing) motion-reduce:before:transition-none group-hover/ai-label:before:bg-icon-secondary";
export const aiLabelSurface =
  "cf-ai-label-content absolute z-6000 inline-max max-inline-(--cds-popover-svelte-max-width) min-inline-(--cds-ai-label-min-inline-size) pointer-events-auto border border-solid border-transparent rounded-(--cds-ai-label-radius) text-text-primary [background:var(--cds-ai-label-background)] shadow-(--cds-ai-label-shadow) forced-colors:bg-[Canvas] forced-colors:outline forced-colors:outline-1 forced-colors:outline-transparent before:absolute before:block before:content-['']";
export const aiLabelBody =
  "cf-toggletip-content type-body-01 [&_p]:type-body-01 grid max-inline-(--cds-ai-label-body-max-inline-size) px-06 pt-06 pb-11 gap-y-05 [--cds-button-focus-color:initial] [--cds-link-text-color:initial] [--cds-link-hover-text-color:initial] [--cds-link-visited-text-color:initial] [--cds-link-focus-text-color:initial]";
// 원본의 논리 방향과 시작·끝 정렬은 자동 배치가 꺼진 경우에도 그대로 보존한다.
export const aiLabelStaticPositions: Record<Placement, string> = {
  bottom:
    "inset-be-0 inset-s-1/2 transform-[translate(-50%,calc(100%+var(--cds-popover-offset)))] rtl:transform-[translate(50%,calc(100%+var(--cds-popover-offset)))]",
  "bottom-start":
    "inset-be-0 inset-s-[calc(50%-var(--cds-popover-offset))] transform-[translate(calc(-1*var(--cds-popover-offset)),calc(100%+var(--cds-popover-offset)))] rtl:inset-e-[calc(50%-var(--cds-popover-offset))] rtl:inset-s-auto",
  "bottom-end":
    "inset-be-0 inset-e-[calc(50%-var(--cds-popover-offset))] transform-[translate(var(--cds-popover-offset),calc(100%+var(--cds-popover-offset)))] rtl:inset-s-[calc(50%-var(--cds-popover-offset))]",
  top: "inset-bs-0 inset-s-1/2 transform-[translate(-50%,calc(-100%-var(--cds-popover-offset)))] rtl:transform-[translate(50%,calc(-100%-var(--cds-popover-offset)))]",
  "top-start":
    "inset-bs-0 inset-s-[calc(50%-var(--cds-popover-offset))] transform-[translate(calc(-1*var(--cds-popover-offset)),calc(-100%-var(--cds-popover-offset)))] rtl:inset-e-[calc(50%-var(--cds-popover-offset))] rtl:inset-s-auto",
  "top-end":
    "inset-bs-0 inset-e-[calc(50%-var(--cds-popover-offset))] transform-[translate(var(--cds-popover-offset),calc(-100%-var(--cds-popover-offset)))] rtl:inset-s-[calc(50%-var(--cds-popover-offset))]",
  right:
    "inset-bs-1/2 inset-s-full transform-[translate(var(--cds-popover-offset),-50%)] rtl:inset-e-full rtl:inset-s-auto",
  "right-start":
    "inset-bs-1/2 inset-s-full transform-[translate(var(--cds-popover-offset),calc(-0.5*var(--cds-popover-offset)-var(--cds-spacing-05)))] rtl:inset-e-full rtl:inset-s-auto",
  "right-end":
    "inset-be-1/2 inset-s-full transform-[translate(var(--cds-popover-offset),calc(0.5*var(--cds-popover-offset)+var(--cds-spacing-05)))] rtl:inset-e-full rtl:inset-s-auto",
  left: "inset-bs-1/2 inset-e-full transform-[translate(calc(-1*var(--cds-popover-offset)+var(--cds-ai-label-static-rounding-offset)),-50%)] rtl:inset-e-auto rtl:inset-s-full",
  "left-start":
    "inset-bs-1/2 inset-e-full transform-[translate(calc(-1*var(--cds-popover-offset)),calc(-0.5*var(--cds-popover-offset)-var(--cds-spacing-05)))] rtl:inset-e-auto rtl:inset-s-full",
  "left-end":
    "inset-be-1/2 inset-e-full transform-[translate(calc(-1*var(--cds-popover-offset)),calc(0.5*var(--cds-popover-offset)+var(--cds-spacing-05)))] rtl:inset-e-auto rtl:inset-s-full",
};
export const aiLabelBridges = {
  bottom:
    "before:block-(--cds-popover-offset) before:inset-bs-0 before:inset-x-0 before:-translate-y-full",
  top: "before:block-(--cds-popover-offset) before:inset-be-0 before:inset-x-0 before:translate-y-full",
  right:
    "before:inline-(--cds-popover-offset) before:inset-y-0 before:inset-s-0 before:-translate-x-full",
  left: "before:inline-(--cds-popover-offset) before:inset-y-0 before:inset-e-0 before:translate-x-full",
};
export const aiLabelStaticCarets = {
  bottom:
    "inset-be-0 inset-s-1/2 transform-[translate(-50%,var(--cds-popover-offset))] rtl:transform-[translate(50%,var(--cds-popover-offset))]",
  top: "inset-bs-0 inset-s-1/2 transform-[translate(-50%,calc(-1*var(--cds-popover-offset)))] rtl:transform-[translate(50%,calc(-1*var(--cds-popover-offset)))]",
  right:
    "inset-bs-1/2 inset-s-full transform-[translate(calc(var(--cds-popover-offset)-100%),-50%)] rtl:inset-e-full rtl:inset-s-auto",
  left: "inset-bs-1/2 inset-e-full transform-[translate(calc(-1*var(--cds-popover-offset)+100%),-50%)] rtl:inset-e-auto rtl:inset-s-full",
};
export const aiLabelCaretBase =
  "cf-ai-label-caret absolute z-6000 will-change-transform bg-transparent [clip-path:none] before:absolute before:block before:content-[''] before:border before:border-solid before:size-04 before:[clip-path:polygon(98%_0,0_0,-52%_150%)_border-box] after:absolute after:block after:content-['']";
export const aiLabelCaretSides = {
  top: "block-(--cds-popover-caret-height) inline-(--cds-popover-caret-width) before:inset-be-px before:rotate-[-135deg] after:block-01 after:inline-(--cds-ai-label-caret-seam-size) after:rounded-ee-[50%] after:rounded-es-[50%] after:-inset-bs-01 after:-inset-s-px",
  bottom:
    "block-(--cds-popover-caret-height) inline-(--cds-popover-caret-width) before:inset-bs-px before:rotate-45 after:block-01 after:inline-(--cds-ai-label-caret-seam-size) after:rounded-se-[50%] after:rounded-ss-[50%] after:inset-be-(--cds-ai-label-caret-seam-offset) after:-inset-s-px",
  right:
    "block-(--cds-popover-caret-width) inline-(--cds-popover-caret-height) before:inset-s-px before:-rotate-45 after:block-(--cds-ai-label-caret-seam-size) after:inline-01 after:rounded-es-[50%] after:rounded-ss-[50%] after:-inset-bs-px after:inset-s-(--cds-ai-label-caret-side-offset)",
  left: "block-(--cds-popover-caret-width) inline-(--cds-popover-caret-height) before:inset-e-px before:rotate-135 after:block-(--cds-ai-label-caret-seam-size) after:inline-01 after:rounded-ee-[50%] after:rounded-se-[50%] after:-inset-bs-px after:-inset-s-01",
};
