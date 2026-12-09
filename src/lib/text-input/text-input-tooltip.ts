import type {
  TooltipAlignment,
  TooltipDirection,
} from "../tooltip/tooltip-content.js";

// 비밀번호 보기 버튼은 고정 Svelte의 assistive-text 툴팁과 같은 위치·치수를 사용한다.
export function textInputTooltipBodyClasses(
  direction: TooltipDirection,
  align: TooltipAlignment,
  open: boolean,
) {
  const positions = {
    top: "-top-(--cds-tooltip-icon-body-gap)",
    bottom: "-bottom-(--cds-tooltip-icon-body-gap)",
    left: "-left-(--cds-tooltip-icon-body-gap) top-1/2 transform-[translate(-100%,-50%)]",
    right:
      "-right-(--cds-tooltip-icon-body-gap) top-1/2 transform-[translate(100%,-50%)]",
  };
  return [
    "cf-password-tooltip pointer-events-auto absolute z-6000 type-body-compact-01 flex items-center box-content inline-max min-inline-(--cds-tooltip-icon-min-width) max-inline-(--cds-tooltip-icon-max-width) block-auto py-(--cds-tooltip-icon-padding-block) px-05 rounded-02 bg-background-inverse text-text-inverse text-left whitespace-normal [word-break:break-word] shadow-(--cds-tooltip-icon-shadow) [@media_screen_and_(prefers-contrast)]:border [@media_screen_and_(prefers-contrast)]:border-transparent forced-colors:outline-1 forced-colors:outline-transparent",
    open
      ? "overflow-visible m-auto [clip:auto]"
      : "overflow-hidden m-(--cds-tooltip-icon-hidden-margin) [clip:rect(0,0,0,0)]",
    positions[direction],
    direction === "top"
      ? align === "start"
        ? "left-0 transform-[translate(0,-100%)]"
        : align === "end"
          ? "right-0 transform-[translate(0,-100%)]"
          : "left-1/2 transform-[translate(-50%,-100%)]"
      : direction === "bottom"
        ? align === "start"
          ? "left-0 transform-[translate(0,100%)]"
          : align === "end"
            ? "right-0 transform-[translate(0,100%)]"
            : "left-1/2 transform-[translate(-50%,100%)]"
        : "",
  ];
}
export function textInputTooltipCaretClasses(direction: TooltipDirection) {
  const positions = {
    top: "-top-(--cds-tooltip-icon-caret-gap) left-1/2 [border-width:var(--cds-tooltip-icon-caret-height)_var(--cds-tooltip-icon-caret-width)_0] border-t-background-inverse transform-[translate(-50%,-100%)]",
    bottom:
      "-bottom-(--cds-tooltip-icon-caret-gap) left-1/2 [border-width:0_var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)] border-b-background-inverse transform-[translate(-50%,100%)]",
    left: "-left-(--cds-tooltip-icon-caret-gap) top-1/2 [border-width:var(--cds-tooltip-icon-caret-width)_0_var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)] border-l-background-inverse transform-[translate(-100%,-50%)]",
    right:
      "-right-(--cds-tooltip-icon-caret-gap) top-1/2 [border-width:var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)_var(--cds-tooltip-icon-caret-width)_0] border-r-background-inverse transform-[translate(100%,-50%)]",
  };
  return [
    "cf-password-tooltip-caret pointer-events-none absolute z-6000 block inline-0 block-0 border-solid border-transparent",
    positions[direction],
  ];
}
