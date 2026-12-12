// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 숫자 여백은 원본 CSS 생성 순서에 따라 큰 전체 값이 작은 축 값을 덮는 관계를 유지한다.
import type { Snippet } from "svelte";
import type { HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

export type SpacingScale =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
export type SpacingValue = 0 | SpacingScale | string;
export type OffsetValue = 0 | SpacingScale | string;
type BoxOptions = {
  fill?:
    | "background"
    | "layer-01"
    | "layer-02"
    | "layer-03"
    | "layer-accent"
    | "field"
    | "inverse"
    | "brand";
  border?: "subtle" | "strong" | "interactive" | "disabled";
  borderStyle?: "solid" | "dashed";
  borderWidth?: number | string;
  borderSide?: "all" | "top" | "right" | "bottom" | "left";
  shadow?: boolean;
  width?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  fullWidth?: boolean;
  height?: SpacingValue | "viewport";
  minHeight?: SpacingValue | "viewport";
  maxHeight?: SpacingValue;
  position?: "relative" | "sticky";
  display?: "block" | "flex" | "inline-flex" | "grid";
  direction?: "row" | "column";
  gap?: SpacingValue;
  columns?: number | string;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  wrap?: "nowrap" | "wrap" | "wrap-reverse";
  alignSelf?: "start" | "center" | "end" | "stretch" | "baseline";
  grow?: boolean;
  overflow?: "visible" | "hidden" | "auto" | "scroll";
  overflowX?: "visible" | "hidden" | "auto" | "scroll";
  overflowY?: "visible" | "hidden" | "auto" | "scroll";
  top?: OffsetValue;
  bottom?: OffsetValue;
  left?: OffsetValue;
  right?: OffsetValue;
  hideBelow?: "sm" | "md" | "lg" | "xlg" | "max";
  hideAbove?: "sm" | "md" | "lg" | "xlg" | "max";
  tag?: keyof HTMLElementTagNameMap;
  ref?: HTMLElement | null;
  children?: Snippet;
  padding?: SpacingValue;
  paddingX?: SpacingValue;
  paddingY?: SpacingValue;
  paddingTop?: SpacingValue;
  paddingRight?: SpacingValue;
  paddingBottom?: SpacingValue;
  paddingLeft?: SpacingValue;
  margin?: SpacingValue;
  marginX?: SpacingValue;
  marginY?: SpacingValue;
  marginTop?: SpacingValue;
  marginRight?: SpacingValue;
  marginBottom?: SpacingValue;
  marginLeft?: SpacingValue;
};
// 태그별 속성은 기존처럼 전달하고 원본이 전달하는 이벤트에는 DOM 타입을 제공한다.
export type LayoutEvents = Pick<
  HTMLAttributes<HTMLElement>,
  | "onclick"
  | "onmouseover"
  | "onmouseenter"
  | "onmouseleave"
  | "onscroll"
  | "onkeydown"
  | "onkeyup"
  | "onfocusin"
  | "onfocusout"
>;
export type BoxProps = Omit<SvelteHTMLElements["any"], keyof BoxOptions> &
  LayoutEvents &
  BoxOptions;

type NativeElement =
  HTMLElementTagNameMap[keyof HTMLElementTagNameMap] | null | undefined;

// Worker의 HTMLRewriter Element 선언과 구분해 실제 브라우저 요소를 판별한다.
function isHTMLElement(element: NativeElement): element is HTMLElement {
  const Constructor =
    element?.ownerDocument.defaultView?.HTMLElement ?? HTMLElement;
  return element instanceof Constructor;
}

export function toHTMLElement(element: NativeElement): HTMLElement | null {
  return isHTMLElement(element) ? element : null;
}

const MAX_SPACING_SCALE = 13;
export const BOX_OFFSET_MINIMUM = 0;
const scaleClasses = {
  p: [
    "",
    "p-01",
    "p-02",
    "p-03",
    "p-04",
    "p-05",
    "p-06",
    "p-07",
    "p-08",
    "p-09",
    "p-10",
    "p-11",
    "p-12",
    "p-13",
  ],
  px: [
    "",
    "px-01",
    "px-02",
    "px-03",
    "px-04",
    "px-05",
    "px-06",
    "px-07",
    "px-08",
    "px-09",
    "px-10",
    "px-11",
    "px-12",
    "px-13",
  ],
  py: [
    "",
    "py-01",
    "py-02",
    "py-03",
    "py-04",
    "py-05",
    "py-06",
    "py-07",
    "py-08",
    "py-09",
    "py-10",
    "py-11",
    "py-12",
    "py-13",
  ],
  pt: [
    "",
    "[&.cf-box]:pt-01",
    "[&.cf-box]:pt-02",
    "[&.cf-box]:pt-03",
    "[&.cf-box]:pt-04",
    "[&.cf-box]:pt-05",
    "[&.cf-box]:pt-06",
    "[&.cf-box]:pt-07",
    "[&.cf-box]:pt-08",
    "[&.cf-box]:pt-09",
    "[&.cf-box]:pt-10",
    "[&.cf-box]:pt-11",
    "[&.cf-box]:pt-12",
    "[&.cf-box]:pt-13",
  ],
  pr: [
    "",
    "[&.cf-box]:pr-01",
    "[&.cf-box]:pr-02",
    "[&.cf-box]:pr-03",
    "[&.cf-box]:pr-04",
    "[&.cf-box]:pr-05",
    "[&.cf-box]:pr-06",
    "[&.cf-box]:pr-07",
    "[&.cf-box]:pr-08",
    "[&.cf-box]:pr-09",
    "[&.cf-box]:pr-10",
    "[&.cf-box]:pr-11",
    "[&.cf-box]:pr-12",
    "[&.cf-box]:pr-13",
  ],
  pb: [
    "",
    "[&.cf-box]:pb-01",
    "[&.cf-box]:pb-02",
    "[&.cf-box]:pb-03",
    "[&.cf-box]:pb-04",
    "[&.cf-box]:pb-05",
    "[&.cf-box]:pb-06",
    "[&.cf-box]:pb-07",
    "[&.cf-box]:pb-08",
    "[&.cf-box]:pb-09",
    "[&.cf-box]:pb-10",
    "[&.cf-box]:pb-11",
    "[&.cf-box]:pb-12",
    "[&.cf-box]:pb-13",
  ],
  pl: [
    "",
    "[&.cf-box]:pl-01",
    "[&.cf-box]:pl-02",
    "[&.cf-box]:pl-03",
    "[&.cf-box]:pl-04",
    "[&.cf-box]:pl-05",
    "[&.cf-box]:pl-06",
    "[&.cf-box]:pl-07",
    "[&.cf-box]:pl-08",
    "[&.cf-box]:pl-09",
    "[&.cf-box]:pl-10",
    "[&.cf-box]:pl-11",
    "[&.cf-box]:pl-12",
    "[&.cf-box]:pl-13",
  ],
  m: [
    "",
    "m-01",
    "m-02",
    "m-03",
    "m-04",
    "m-05",
    "m-06",
    "m-07",
    "m-08",
    "m-09",
    "m-10",
    "m-11",
    "m-12",
    "m-13",
  ],
  mx: [
    "",
    "mx-01",
    "mx-02",
    "mx-03",
    "mx-04",
    "mx-05",
    "mx-06",
    "mx-07",
    "mx-08",
    "mx-09",
    "mx-10",
    "mx-11",
    "mx-12",
    "mx-13",
  ],
  my: [
    "",
    "my-01",
    "my-02",
    "my-03",
    "my-04",
    "my-05",
    "my-06",
    "my-07",
    "my-08",
    "my-09",
    "my-10",
    "my-11",
    "my-12",
    "my-13",
  ],
  mt: [
    "",
    "[&.cf-box]:mt-01",
    "[&.cf-box]:mt-02",
    "[&.cf-box]:mt-03",
    "[&.cf-box]:mt-04",
    "[&.cf-box]:mt-05",
    "[&.cf-box]:mt-06",
    "[&.cf-box]:mt-07",
    "[&.cf-box]:mt-08",
    "[&.cf-box]:mt-09",
    "[&.cf-box]:mt-10",
    "[&.cf-box]:mt-11",
    "[&.cf-box]:mt-12",
    "[&.cf-box]:mt-13",
  ],
  mr: [
    "",
    "[&.cf-box]:mr-01",
    "[&.cf-box]:mr-02",
    "[&.cf-box]:mr-03",
    "[&.cf-box]:mr-04",
    "[&.cf-box]:mr-05",
    "[&.cf-box]:mr-06",
    "[&.cf-box]:mr-07",
    "[&.cf-box]:mr-08",
    "[&.cf-box]:mr-09",
    "[&.cf-box]:mr-10",
    "[&.cf-box]:mr-11",
    "[&.cf-box]:mr-12",
    "[&.cf-box]:mr-13",
  ],
  mb: [
    "",
    "[&.cf-box]:mb-01",
    "[&.cf-box]:mb-02",
    "[&.cf-box]:mb-03",
    "[&.cf-box]:mb-04",
    "[&.cf-box]:mb-05",
    "[&.cf-box]:mb-06",
    "[&.cf-box]:mb-07",
    "[&.cf-box]:mb-08",
    "[&.cf-box]:mb-09",
    "[&.cf-box]:mb-10",
    "[&.cf-box]:mb-11",
    "[&.cf-box]:mb-12",
    "[&.cf-box]:mb-13",
  ],
  ml: [
    "",
    "[&.cf-box]:ml-01",
    "[&.cf-box]:ml-02",
    "[&.cf-box]:ml-03",
    "[&.cf-box]:ml-04",
    "[&.cf-box]:ml-05",
    "[&.cf-box]:ml-06",
    "[&.cf-box]:ml-07",
    "[&.cf-box]:ml-08",
    "[&.cf-box]:ml-09",
    "[&.cf-box]:ml-10",
    "[&.cf-box]:ml-11",
    "[&.cf-box]:ml-12",
    "[&.cf-box]:ml-13",
  ],
  height: [
    "",
    "h-01",
    "h-02",
    "h-03",
    "h-04",
    "h-05",
    "h-06",
    "h-07",
    "h-08",
    "h-09",
    "h-10",
    "h-11",
    "h-12",
    "h-13",
  ],
  minHeight: [
    "",
    "min-h-01",
    "min-h-02",
    "min-h-03",
    "min-h-04",
    "min-h-05",
    "min-h-06",
    "min-h-07",
    "min-h-08",
    "min-h-09",
    "min-h-10",
    "min-h-11",
    "min-h-12",
    "min-h-13",
  ],
  maxHeight: [
    "",
    "max-h-01",
    "max-h-02",
    "max-h-03",
    "max-h-04",
    "max-h-05",
    "max-h-06",
    "max-h-07",
    "max-h-08",
    "max-h-09",
    "max-h-10",
    "max-h-11",
    "max-h-12",
    "max-h-13",
  ],
  gap: [
    "",
    "gap-01",
    "gap-02",
    "gap-03",
    "gap-04",
    "gap-05",
    "gap-06",
    "gap-07",
    "gap-08",
    "gap-09",
    "gap-10",
    "gap-11",
    "gap-12",
    "gap-13",
  ],
  top: [
    "top-0",
    "top-01",
    "top-02",
    "top-03",
    "top-04",
    "top-05",
    "top-06",
    "top-07",
    "top-08",
    "top-09",
    "top-10",
    "top-11",
    "top-12",
    "top-13",
  ],
  bottom: [
    "bottom-0",
    "bottom-01",
    "bottom-02",
    "bottom-03",
    "bottom-04",
    "bottom-05",
    "bottom-06",
    "bottom-07",
    "bottom-08",
    "bottom-09",
    "bottom-10",
    "bottom-11",
    "bottom-12",
    "bottom-13",
  ],
  left: [
    "left-0",
    "left-01",
    "left-02",
    "left-03",
    "left-04",
    "left-05",
    "left-06",
    "left-07",
    "left-08",
    "left-09",
    "left-10",
    "left-11",
    "left-12",
    "left-13",
  ],
  right: [
    "right-0",
    "right-01",
    "right-02",
    "right-03",
    "right-04",
    "right-05",
    "right-06",
    "right-07",
    "right-08",
    "right-09",
    "right-10",
    "right-11",
    "right-12",
    "right-13",
  ],
} as const;

export function boxScaleClass(
  kind: keyof typeof scaleClasses,
  value: unknown,
  minimum = 1,
) {
  return typeof value === "number" &&
    value >= minimum &&
    value <= MAX_SPACING_SCALE
    ? scaleClasses[kind][value as SpacingScale]
    : undefined;
}
export function boxScaleStyle(value: unknown, minimum = 1) {
  if (
    value == null ||
    (typeof value === "number" &&
      value >= minimum &&
      value <= MAX_SPACING_SCALE)
  )
    return undefined;
  if (typeof value === "string") return value;
  return value === 0 ? "0" : undefined;
}
export function boxAxisValue(
  value: SpacingValue | undefined,
  all: SpacingValue | undefined,
) {
  return typeof value === "number" &&
    typeof all === "number" &&
    boxScaleClass("p", value) &&
    boxScaleClass("p", all) &&
    value < all
    ? undefined
    : value;
}
export function boxSideStyle(
  split: boolean,
  ...values: (SpacingValue | undefined)[]
) {
  return split
    ? boxScaleStyle(values.find((value) => value != null))
    : undefined;
}
export function boxCssLength(value: number | string | undefined) {
  return typeof value === "number" ? `${value}px` : value;
}
export function boxColumns(value: number | string | undefined) {
  return typeof value === "number" ? `repeat(${value}, minmax(0, 1fr))` : value;
}
export const boxFill = {
  background: "bg-background",
  "layer-01": "bg-layer-01",
  "layer-02": "bg-layer-02",
  "layer-03": "bg-layer-accent-01",
  "layer-accent": "bg-layer-accent-01",
  field: "bg-field-01",
  inverse: "bg-background-inverse",
  brand: "bg-background-brand",
} as const;
export const boxBorder = {
  subtle: "border-layer-accent-01",
  strong: "border-border-strong-01",
  interactive: "border-border-interactive",
  disabled: "border-field-01",
} as const;
export const boxBorderSide = {
  all: undefined,
  top: "border-b-0 border-l-0 border-r-0",
  right: "border-t-0 border-b-0 border-l-0",
  bottom: "border-t-0 border-l-0 border-r-0",
  left: "border-t-0 border-b-0 border-r-0",
} as const;
export const boxPosition = { relative: "relative", sticky: "sticky" } as const;
export const boxDisplay = {
  block: "block",
  flex: "flex",
  "inline-flex": "inline-flex",
  grid: "grid",
} as const;
export const boxDirection = { row: "flex-row", column: "flex-col" } as const;
export const boxAlign = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;
export const boxJustify = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  "space-between": "justify-between",
  "space-around": "justify-around",
  "space-evenly": "justify-evenly",
} as const;
export const boxWrap = {
  nowrap: "flex-nowrap",
  wrap: "flex-wrap",
  "wrap-reverse": "flex-wrap-reverse",
} as const;
export const boxAlignSelf = {
  start: "self-start",
  center: "self-center",
  end: "self-end",
  stretch: "self-stretch",
  baseline: "self-baseline",
} as const;
export const boxOverflow = {
  visible: "overflow-visible",
  hidden: "overflow-hidden",
  auto: "overflow-auto",
  scroll: "overflow-scroll",
} as const;
export const boxOverflowX = {
  visible: "overflow-x-visible",
  hidden: "overflow-x-hidden",
  auto: "overflow-x-auto",
  scroll: "overflow-x-scroll",
} as const;
export const boxOverflowY = {
  visible: "overflow-y-visible",
  hidden: "overflow-y-hidden",
  auto: "overflow-y-auto",
  scroll: "overflow-y-scroll",
} as const;
export const boxHideBelow = {
  sm: undefined,
  md: "box-hide-below-md:hidden",
  lg: "box-hide-below-lg:hidden",
  xlg: "box-hide-below-xlg:hidden",
  max: "box-hide-below-max:hidden",
} as const;
export const boxHideAbove = {
  sm: "box-hide-above-sm:hidden",
  md: "box-hide-above-md:hidden",
  lg: "box-hide-above-lg:hidden",
  xlg: "box-hide-above-xlg:hidden",
  max: undefined,
} as const;
