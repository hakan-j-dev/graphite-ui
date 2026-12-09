import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";
import { motion, resolveDuration } from "@carbon/motion";

export const listBoxMotionStyle = `--list-box-duration:${resolveDuration("fast-01")};--list-box-menu-duration:${resolveDuration("fast-02")};--list-box-easing:${motion("standard", "productive")}`;

export type ListBoxSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ListBoxProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  size?: Exclude<ListBoxSize, "md">;
  type?: "default" | "inline";
  open?: boolean;
  light?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  invalidText?: string;
  invalidId?: string;
  warn?: boolean;
  warnText?: string;
  warnId?: string;
  children?: Snippet;
};
export type ListBoxFieldProps = Omit<
  HTMLButtonAttributes,
  "children" | "role" | "tabindex" | "disabled"
> & {
  disabled?: boolean;
  readonly?: boolean;
  role?: string;
  tabindex?: number | string;
  ref?: HTMLButtonElement | null;
  children?: Snippet;
};
export type ListBoxMenuProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  ref?: HTMLDivElement | null;
  portal?: boolean;
  open?: boolean;
  anchor?: HTMLElement | null;
  direction?: "top" | "bottom";
  align?: "start" | "end";
  portalHostClass?: string;
  wrapOptions?: boolean;
  highlightedId?: string | null;
  highlightScroll?: boolean;
  children?: Snippet;
};
export type ListBoxMenuIconTranslationId = "open" | "close";
export type ListBoxMenuIconProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  open?: boolean;
  translateWithId?: (
    id: ListBoxMenuIconTranslationId,
  ) => string | null | undefined;
};
export type ListBoxMenuItemProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "hidden"
> & {
  active?: boolean;
  highlighted?: boolean;
  disabled?: boolean;
  hasLeftIcon?: boolean;
  hidden?: boolean;
  children?: Snippet;
};
export type ListBoxSelectionTranslationId = "clearAll" | "clearSelection";
export type ListBoxSelectionProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onclear"
> & {
  selectionCount?: number;
  disabled?: boolean;
  readonly?: boolean;
  translateWithId?: (
    id: ListBoxSelectionTranslationId,
  ) => string | null | undefined;
  ref?: HTMLDivElement | null;
  onclear?: (event: CustomEvent<KeyboardEvent | MouseEvent>) => void;
};
export type ListBoxAppearance = {
  size: ListBoxSize;
  inline: boolean;
  open: boolean;
  disabled: boolean;
  invalid: boolean;
  warn: boolean;
  light: boolean;
  fluid: boolean;
  tallItems: boolean;
  direction: "top" | "bottom";
  combo: boolean;
  readonly: boolean;
};
export const LIST_BOX_APPEARANCE = Symbol("careflow:list-box-appearance");
export const defaultListBoxAppearance: ListBoxAppearance = {
  size: "md",
  inline: false,
  open: false,
  disabled: false,
  invalid: false,
  warn: false,
  light: false,
  fluid: false,
  tallItems: false,
  direction: "bottom",
  combo: false,
  readonly: false,
};
export type MultiSelectListBoxContext = {
  declareRef: (entry: { key: "field" | "selection"; ref: HTMLElement }) => void;
};

export const listBoxHeights = {
  xs: "[--list-box-height:var(--cds-size-xs)]",
  sm: "[--list-box-height:var(--cds-size-sm)]",
  md: "[--list-box-height:var(--cds-size-md)]",
  lg: "[--list-box-height:var(--cds-size-lg)]",
  xl: "[--list-box-height:var(--cds-size-lg)]",
} as const;
export const listBoxMaximums = {
  xs: "max-block-[calc(var(--cds-size-xs)*5.5)]",
  sm: "max-block-[calc(var(--cds-size-sm)*5.5)]",
  md: "max-block-[calc(var(--cds-size-md)*5.5)]",
  lg: "max-block-[calc(var(--cds-size-lg)*5.5)]",
  xl: "max-block-[calc(var(--cds-size-lg)*5.5)]",
} as const;
