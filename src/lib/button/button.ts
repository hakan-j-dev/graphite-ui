// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Readable } from "svelte/store";

export type ButtonKind =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "danger"
  | "danger-tertiary"
  | "danger-ghost";
// 고정 Svelte의 크기 이름을 유지하고 공식 XS 크기도 제공한다.
export type ButtonSize = "xs" | "small" | "field" | "default" | "lg" | "xl";
export type ActionSetSize = "sm" | "md" | "lg" | "xl" | "2xl";
export type ActionSetContext = { size: Readable<ButtonSize> };
export const actionSetButtonSizes: Record<ActionSetSize, ButtonSize> = {
  sm: "small",
  md: "field",
  lg: "default",
  xl: "lg",
  "2xl": "xl",
};
export const buttonSizeClasses: Record<ButtonSize, string> = {
  xs: "[--button-height:var(--cds-size-xs)]",
  small: "[--button-height:var(--cds-size-sm)]",
  field: "[--button-height:var(--cds-size-md)]",
  default: "[--button-height:var(--cds-size-lg)]",
  lg: "[--button-height:var(--cds-size-xl)]",
  xl: "[--button-height:var(--cds-size-2xl)]",
};

const kinds: Record<ButtonKind, string> = {
  primary:
    "border-transparent bg-button-primary text-text-on-color [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-button-primary-hover [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-primary-active",
  secondary:
    "border-transparent bg-button-secondary text-text-on-color [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-button-secondary-hover [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-secondary-active",
  tertiary:
    "border-button-tertiary bg-transparent text-button-tertiary [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:focus,:active)]:bg-button-tertiary-hover [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:focus,:active)]:text-text-inverse [&:focus:not(:disabled,[data-button-disabled=true])]:bg-button-tertiary [&:focus:not(:disabled,[data-button-disabled=true])]:text-text-inverse [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-tertiary-active [&:active:not(:disabled,[data-button-disabled=true])]:border-transparent [&:active:not(:disabled,[data-button-disabled=true])]:text-text-inverse",
  ghost:
    "border-transparent bg-transparent text-link-primary [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-background-hover [@media(hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true])]:text-link-primary-hover [&:active:not(:disabled,[data-button-disabled=true])]:bg-background-active [&:active:not(:disabled,[data-button-disabled=true])]:text-link-primary-hover",
  danger:
    "border-transparent bg-button-danger-primary text-text-on-color [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-button-danger-hover [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-danger-active",
  "danger-tertiary":
    "border-button-danger-secondary bg-transparent text-button-danger-secondary [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:focus,:active)]:bg-button-danger-hover [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true])]:text-text-on-color [&:focus:not(:disabled,[data-button-disabled=true])]:bg-button-danger-primary [&:focus:not(:disabled,[data-button-disabled=true])]:text-text-on-color [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-danger-active [&:active:not(:disabled,[data-button-disabled=true])]:border-button-danger-active [&:active:not(:disabled,[data-button-disabled=true])]:text-text-on-color",
  "danger-ghost":
    "border-transparent bg-transparent text-button-danger-secondary [@media(any-hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-button-danger-hover [@media(hover:hover)]:[&:hover:not(:disabled,[data-button-disabled=true])]:text-text-on-color [&:active:not(:disabled,[data-button-disabled=true])]:bg-button-danger-active [&:active:not(:disabled,[data-button-disabled=true])]:text-text-on-color",
};

export function buttonClasses({
  kind,
  size,
  expressive,
  iconOnly,
  selected,
  fullWidth,
}: {
  kind: ButtonKind;
  size: ButtonSize;
  expressive: boolean;
  iconOnly: boolean;
  selected: boolean;
  fullWidth: boolean;
}) {
  const ghost = kind === "ghost" || kind === "danger-ghost";
  const outlined = kind === "tertiary" || kind === "danger-tertiary";
  return [
    "cf-button type-sans relative inline-flex shrink-0 box-border m-0 border border-solid rounded-00 min-inline-0 min-block-(--button-height) text-start no-underline align-top cursor-pointer outline-none [transition:background_var(--button-transition-duration)_var(--button-transition-easing),box-shadow_var(--button-transition-duration)_var(--button-transition-easing),border-color_var(--button-transition-duration)_var(--button-transition-easing),outline_var(--button-transition-duration)_var(--button-transition-easing)] focus:border-(--cds-button-focus-color,var(--cds-focus)) focus:shadow-[inset_0_0_0_1px_var(--cds-button-focus-color,var(--cds-focus)),inset_0_0_0_2px_var(--cds-background)] [:disabled,[data-button-disabled=true]]:cursor-not-allowed [:disabled,[data-button-disabled=true]]:shadow-none motion-reduce:transition-none forced-colors:focus:outline-2 forced-colors:focus:outline-[Highlight] forced-colors:focus:outline-solid [&::-moz-focus-inner]:border-0 [&::-moz-focus-inner]:p-0 [&_path[data-icon-path=inner-path]]:fill-none",
    buttonSizeClasses[size],
    expressive
      ? "type-body-compact-02 [--button-icon-size:var(--cds-icon-size-02)] [--button-line-height:calc(var(--cds-body-compact-02-line-height)*1em)]"
      : "type-body-compact-01 [--button-icon-size:var(--cds-icon-size-01)] [--button-line-height:calc(var(--cds-body-compact-01-line-height)*1em)]",
    "[--button-padding-block-max:calc((var(--cds-size-lg)-var(--cds-body-compact-01-line-height)*1em)/2-1px)]",
    fullWidth
      ? "inline-full max-inline-none"
      : !iconOnly && "inline-max max-inline-(--cds-button-max-inline-size)",
    iconOnly
      ? [
          "items-center justify-center p-0 block-(--button-height) *:first:min-inline-05",
          !fullWidth && "inline-(--button-height)",
          expressive &&
            "py-04 px-(--cds-button-expressive-icon-padding-inline)",
        ]
      : [
          "justify-between ps-[calc(var(--cds-spacing-05)-1px)] py-[min(calc((var(--button-height)-var(--button-line-height))/2-1px),var(--button-padding-block-max))]",
          ghost
            ? "pe-[calc(var(--cds-spacing-05)-1px)]"
            : "pe-[calc(var(--cds-spacing-10)-1px)]",
          size === "xs" && "pt-(--cds-button-xs-padding-block-start)",
        ],
    kinds[kind],
    iconOnly &&
      kind === "ghost" &&
      "text-icon-primary focus:shadow-[inset_0_0_0_1px_var(--cds-button-focus-color,var(--cds-focus))]",
    iconOnly &&
      kind === "ghost" &&
      selected &&
      "[background:var(--cds-background-selected)]",
    ghost || outlined
      ? "[:disabled,[data-button-disabled=true]]:bg-transparent [:disabled,[data-button-disabled=true]]:text-text-disabled"
      : "[:disabled,[data-button-disabled=true]]:bg-button-disabled [:disabled,[data-button-disabled=true]]:text-text-on-color-disabled",
    ghost
      ? "[:disabled,[data-button-disabled=true]]:border-transparent"
      : "[:disabled,[data-button-disabled=true]]:border-button-disabled",
  ];
}

export function buttonIconClasses(
  kind: ButtonKind,
  iconOnly: boolean,
  size: ButtonSize,
) {
  const ghost = kind === "ghost" || kind === "danger-ghost";
  return [
    "cf-button-icon shrink-0 inline-(--button-icon-size) block-(--button-icon-size)",
    ghost || iconOnly
      ? "static self-center"
      : "absolute inset-e-05 inset-bs-[min(calc((var(--button-height)-var(--cds-icon-size-01))/2-1px),var(--button-padding-block-max))]",
    ghost && !iconOnly ? "ms-03" : "ms-0",
    !iconOnly && !["xs", "small", "field"].includes(size) && "mt-px",
    kind === "ghost" && iconOnly
      ? "fill-icon-primary in-[:disabled,[data-button-disabled=true]]:fill-icon-on-color-disabled"
      : "fill-current",
  ];
}
