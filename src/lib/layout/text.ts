// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Snippet } from "svelte";
import type { HTMLAttributes, SvelteHTMLElements } from "svelte/elements";
export const textTypes = {
  "caption-01": "type-caption-01",
  "caption-02": "type-caption-02",
  "label-01": "type-label-01",
  "label-02": "type-label-02",
  "helper-text-01": "type-helper-text-01",
  "helper-text-02": "type-helper-text-02",
  "body-short-01": "type-body-short-01",
  "body-short-02": "type-body-short-02",
  "body-long-01": "type-body-long-01",
  "body-long-02": "type-body-long-02",
  "code-01": "type-code-01",
  "code-02": "type-code-02",
  "heading-01": "type-heading-01",
  "heading-02": "type-heading-02",
  "productive-heading-01": "type-productive-heading-01",
  "productive-heading-02": "type-productive-heading-02",
  "productive-heading-03": "type-productive-heading-03",
  "productive-heading-04": "type-productive-heading-04",
  "productive-heading-05": "type-productive-heading-05",
  "productive-heading-06": "type-productive-heading-06",
  "productive-heading-07": "type-productive-heading-07",
  "expressive-paragraph-01": "type-expressive-paragraph-01",
  "expressive-heading-01": "type-expressive-heading-01",
  "expressive-heading-02": "type-expressive-heading-02",
  "expressive-heading-03": "type-expressive-heading-03",
  "expressive-heading-04": "type-expressive-heading-04",
  "expressive-heading-05": "type-expressive-heading-05",
  "expressive-heading-06": "type-expressive-heading-06",
  "quotation-01": "type-quotation-01",
  "quotation-02": "type-quotation-02",
  "display-01": "type-display-01",
  "display-02": "type-display-02",
  "display-03": "type-display-03",
  "display-04": "type-display-04",
} as const;
export type TextType = keyof typeof textTypes | "inherit";
export const textColors = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  placeholder: "text-text-placeholder",
  helper: "text-text-helper",
  "on-color": "text-text-on-color",
  inverse: "text-text-inverse",
  error: "text-text-error",
  success: "text-text-success",
  link: "text-link-primary",
  disabled: "text-text-disabled",
} as const;
export const textWeights = {
  light: "type-text-weight-light",
  regular: "type-text-weight-regular",
  semibold: "type-text-weight-semibold",
} as const;
export const textFamilies = {
  mono: "type-text-family-mono",
  sans: "type-text-family-sans",
  serif: "type-text-family-serif",
  "sans-condensed": "type-text-family-sans-condensed",
  "sans-hebrew": "type-text-family-sans-hebrew",
} as const;
export type TextProps = Omit<
  SvelteHTMLElements["any"],
  "color" | "children"
> & {
  type?: TextType;
  color?: keyof typeof textColors;
  weight?: keyof typeof textWeights;
  italic?: boolean;
  family?: keyof typeof textFamilies;
  wrap?: "break-word" | "nowrap";
  balance?: boolean;
  pretty?: boolean;
  maxWidth?: number | string;
  fullWidth?: boolean;
  lines?: number;
  clamp?: "end" | "front";
  tag?: keyof HTMLElementTagNameMap;
  children?: Snippet;
};
export type HeadingType = Extract<
  keyof typeof textTypes,
  | `heading-${string}`
  | `productive-heading-${string}`
  | `expressive-heading-${string}`
  | `display-${string}`
>;
export type HeadingProps = Omit<
  HTMLAttributes<HTMLHeadingElement>,
  "children"
> & { type?: HeadingType; children?: Snippet };
export const defaultHeadingTypes = {
  1: "type-productive-heading-06",
  2: "type-productive-heading-05",
  3: "type-productive-heading-04",
  4: "type-productive-heading-03",
  5: "type-productive-heading-02",
  6: "type-productive-heading-01",
} as const;
export type SectionLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type SectionProps = {
  level?: SectionLevel;
  tag?: keyof HTMLElementTagNameMap;
  children?: Snippet;
};

export const DEFAULT_SECTION_LEVEL = 1;
export const MAX_SECTION_LEVEL = 6;
export const SINGLE_TEXT_LINE = 1;
