// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type {
  HTMLAttributes,
  HTMLInputAttributes,
  SVGAttributes,
} from "svelte/elements";

export type SearchSize = "xs" | "sm" | "lg" | "xl";
export type SearchValue = string | number | null;
export type SearchProps = Omit<
  HTMLInputAttributes,
  "size" | "value" | "children" | "onsearch" | "onclick"
> & {
  value?: SearchValue;
  size?: SearchSize;
  searchClass?: HTMLAttributes<HTMLDivElement>["class"];
  skeleton?: boolean;
  light?: boolean;
  helperText?: string;
  expandable?: boolean;
  expanded?: boolean;
  fluid?: boolean;
  closeButtonLabelText?: string;
  labelText?: string;
  hideLabel?: boolean;
  invalid?: boolean;
  invalidText?: string;
  warn?: boolean;
  warnText?: string;
  icon?: Component<SVGAttributes<SVGSVGElement>>;
  ref?: HTMLInputElement | null;
  selectTextOnFocus?: boolean;
  loading?: boolean;
  debounce?: number;
  labelChildren?: Snippet;
  onclick?: (event: MouseEvent) => void;
  onnativeclick?: HTMLInputAttributes["onclick"];
  onsearch?: (event: CustomEvent<SearchValue>) => void;
  onclear?: (event: CustomEvent<null>) => void;
  onexpand?: (event: CustomEvent<null>) => void;
  oncollapse?: (event: CustomEvent<null>) => void;
};
export type SearchSkeletonProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  size?: SearchSize;
  hideLabel?: boolean;
};
export const searchHeights: Record<SearchSize, string> = {
  xs: "[--search-height:var(--cds-size-xs)]",
  sm: "[--search-height:var(--cds-size-sm)]",
  lg: "[--search-height:var(--cds-size-md)]",
  xl: "[--search-height:var(--cds-size-lg)]",
};
