import type { Component } from "svelte";
import type { Writable } from "svelte/store";

export type TooltipDirection = "top" | "right" | "bottom" | "left";
export type TooltipAlignment = "start" | "center" | "end";
export type TooltipContentIcon = Component<{ name?: string }> | null;
export type CarbonTooltipContext = {
  tooltipOpen: Writable<boolean>;
  openedByHover: Writable<boolean>;
};

export const tooltipLabelClass =
  "cf-tooltip-label inline-flex items-center type-label-01 text-text-secondary focus:outline-1 focus:outline-solid focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted";
export const tooltipIconTriggerClass =
  "cf-tooltip-icon-trigger inline-flex items-center appearance-none cursor-pointer bg-transparent border-0 p-0 type-tooltip-content-trigger ml-03 focus:outline-1 focus:outline-solid focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [&_svg]:fill-icon-secondary [&[disabled]_svg]:fill-icon-disabled forced-colors:[&_svg]:fill-[ButtonText] forced-colors:focus:[&_svg]:outline-1 forced-colors:focus:[&_svg]:outline-[Highlight]";

export function tooltipBoxClasses(
  direction: TooltipDirection,
  align: TooltipAlignment,
  portal: boolean,
) {
  return [
    "cf-tooltip-box block z-6000 text-text-inverse bg-background-inverse rounded-02 min-inline-(--cds-tooltip-box-min-inline-size) max-inline-(--cds-tooltip-box-max-inline-size) inline-max p-05 wrap-break-word shadow-[0_2px_6px_var(--cds-shadow)] focus:outline-none focus:shadow-[inset_0_0_0_1px_var(--cds-background-inverse),inset_0_0_0_2px_var(--cds-text-inverse)] [&_p]:type-body-compact-01 [&_p]:text-left [&_button]:pr-07 [&_.cf-link]:text-link-inverse [&_.cf-link:visited]:text-link-inverse [&_.cf-link:focus]:outline-1 [&_.cf-link:focus]:outline-text-inverse [&_.cf-link:focus]:outline-offset-2 [&_.cf-link:active]:text-text-inverse [&_.cf-link:active:visited]:text-text-inverse [&_.cf-link:active:visited:hover]:text-text-inverse [&_.cf-button:focus]:border-text-inverse [&_.cf-button:focus]:outline-background-inverse forced-colors:outline-1 forced-colors:outline-transparent",
    portal ? "relative left-auto mt-0 transform-none" : "absolute mt-02",
    direction === "left" ? "-ml-03" : direction === "right" ? "ml-03" : "ml-0",
    !portal &&
      (direction === "top" || direction === "bottom") &&
      (align === "start"
        ? "transform-[translateX(calc(50%-var(--cds-tooltip-box-align-offset)))]"
        : align === "end"
          ? "transform-[translateX(calc(var(--cds-tooltip-box-align-offset)-50%))]"
          : "transform-none"),
    !portal &&
      direction === "left" &&
      (align === "start"
        ? "transform-[translateY(calc(50%-var(--cds-tooltip-box-left-start-offset)))]"
        : align === "end"
          ? "transform-[translateY(calc(var(--cds-tooltip-box-left-end-offset)-50%))]"
          : "transform-none"),
    !portal &&
      direction === "right" &&
      (align === "start"
        ? "transform-[translateY(calc(50%-var(--cds-tooltip-box-right-start-offset)))]"
        : align === "end"
          ? "transform-[translateY(calc(var(--cds-tooltip-box-right-end-offset)-50%))]"
          : "transform-none"),
  ];
}

export function tooltipCaretClasses(
  direction: TooltipDirection,
  align: TooltipAlignment,
) {
  const vertical = direction === "top" || direction === "bottom";
  return [
    "cf-tooltip-box-caret absolute block inline-0 block-0 mx-auto [border-bottom:var(--cds-tooltip-box-caret-size)_solid_var(--cds-background-inverse)] [border-inline:var(--cds-tooltip-box-caret-size)_solid_transparent]",
    direction === "bottom"
      ? "left-0 right-0 top-[calc(1px-var(--cds-tooltip-box-caret-size))]"
      : direction === "top"
        ? "left-0 right-0 top-auto bottom-[calc(1px-var(--cds-tooltip-box-caret-size))] rotate-180"
        : direction === "left"
          ? "top-1/2 left-auto right-[calc(1px-var(--cds-tooltip-box-caret-size))] transform-[rotate(90deg)_translate(50%,-50%)]"
          : "top-1/2 right-auto left-[calc(1px-var(--cds-tooltip-box-caret-size))] transform-[rotate(270deg)_translate(50%,-50%)]",
    vertical &&
      (align === "start"
        ? "ml-(--cds-tooltip-box-caret-align-offset)"
        : align === "end"
          ? "mr-(--cds-tooltip-box-caret-align-offset)"
          : ""),
    direction === "left" &&
      (align === "start"
        ? "top-(--cds-tooltip-box-left-caret-start)"
        : align === "end"
          ? "top-auto bottom-(--cds-tooltip-box-left-caret-end)"
          : ""),
    direction === "right" &&
      (align === "start"
        ? "top-(--cds-tooltip-box-right-caret-start)"
        : align === "end"
          ? "top-auto bottom-(--cds-tooltip-box-right-caret-end)"
          : ""),
  ];
}
