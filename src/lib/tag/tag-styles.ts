// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 원본 Tag의 상태별 클래스와 크기를 Tag·TagSkeleton이 공유한다.

export type TagType =
  | "red"
  | "magenta"
  | "purple"
  | "blue"
  | "cyan"
  | "teal"
  | "green"
  | "gray"
  | "cool-gray"
  | "warm-gray"
  | "high-contrast"
  | "outline";
export type TagSize = "sm" | "default" | "lg";

export const tagColors: Record<TagType, string> = {
  red: "bg-tag-background-red text-tag-color-red [--tag-hover:var(--cds-tag-hover-red)]",
  magenta:
    "bg-tag-background-magenta text-tag-color-magenta [--tag-hover:var(--cds-tag-hover-magenta)]",
  purple:
    "bg-tag-background-purple text-tag-color-purple [--tag-hover:var(--cds-tag-hover-purple)]",
  blue: "bg-tag-background-blue text-tag-color-blue [--tag-hover:var(--cds-tag-hover-blue)]",
  cyan: "bg-tag-background-cyan text-tag-color-cyan [--tag-hover:var(--cds-tag-hover-cyan)]",
  teal: "bg-tag-background-teal text-tag-color-teal [--tag-hover:var(--cds-tag-hover-teal)]",
  green:
    "bg-tag-background-green text-tag-color-green [--tag-hover:var(--cds-tag-hover-green)]",
  gray: "bg-tag-background-gray text-tag-color-gray [--tag-hover:var(--cds-tag-hover-gray)]",
  "cool-gray":
    "bg-tag-background-cool-gray text-tag-color-cool-gray [--tag-hover:var(--cds-tag-hover-cool-gray)]",
  "warm-gray":
    "bg-tag-background-warm-gray text-tag-color-warm-gray [--tag-hover:var(--cds-tag-hover-warm-gray)]",
  "high-contrast":
    "bg-background-inverse text-text-inverse [--tag-hover:var(--cds-background-inverse-hover)]",
  outline:
    "bg-background text-text-primary [--tag-hover:var(--cds-layer-hover)] [box-shadow:inset_0_0_0_1px_var(--cds-background-inverse)]",
};
export const tagSizes: Record<TagSize, string> = {
  sm: "[--tag-height:var(--cds-tag-size-sm)] [--tag-close-spacing:var(--cds-tag-close-spacing-sm)]",
  default:
    "[--tag-height:var(--cds-size-xs)] [--tag-close-spacing:var(--cds-spacing-01)]",
  lg: "[--tag-height:var(--cds-size-sm)] [--tag-close-spacing:var(--cds-spacing-01)]",
};
export const tagBase =
  "cf-tag type-label-01 box-border inline-flex max-inline-(--cds-tag-max-width) min-inline-size-sm min-block-(--tag-height) items-center justify-center rounded-16 py-0 align-middle cursor-default forced-colors:[outline:1px_solid_transparent]";
