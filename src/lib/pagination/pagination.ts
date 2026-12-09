// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Svelte의 쪽 번호와 선택 목록 계산을 공개 부품에서 공유한다.
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { ButtonSize } from "../button/button.js";
import { motion, resolveDuration } from "@carbon/motion";

export const FIRST_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE_SIZES = [DEFAULT_PAGE_SIZE];
export const MINIMUM_NAV_ITEMS = 4;
export const PAGE_INDEX_OFFSET = 1;
const WINDOW_MIDPOINT_DIVISOR = 2;
const OVERFLOW_SLOT_ADJUSTMENT = 2;
const SINGLE_ITEM_COUNT = 1;

export type PaginationSize = "xs" | "sm" | "md" | "lg";
export type PaginationNavSize = Exclude<PaginationSize, "xs">;
export type PaginationDirection = "top" | "right" | "bottom" | "left";
export type PaginationChange = { page?: number; pageSize?: number };
export type PaginationState = { page: number; pageSize: number };
export type PaginationPageSelect = {
  currentPage: number;
  totalPages: number;
  currentPageSize: number;
  selectLabelText: string;
};
export type PaginationProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange"
> & {
  page?: number;
  totalItems?: number;
  pageWindow?: number;
  disabled?: boolean;
  forwardText?: string;
  forwardTextTooltipPosition?: PaginationDirection;
  backwardText?: string;
  backwardTextTooltipPosition?: PaginationDirection;
  itemsPerPageText?: string;
  itemText?: (min: number, max: number) => string;
  itemRangeText?: (min: number, max: number, total: number) => string;
  pageInputDisabled?: boolean;
  pageSizeInputDisabled?: boolean;
  simple?: boolean;
  pageSize?: number;
  pageSizes?: readonly number[];
  dynamicPageSizes?: boolean;
  pagesUnknown?: boolean;
  forwardButtonDisabled?: boolean;
  backButtonDisabled?: boolean;
  pageText?: (page: number) => string;
  pageRangeText?: (current: number, total: number) => string;
  pageSelectLabelText?: (total: number) => string;
  id?: string;
  size?: PaginationSize;
  pageSelect?: Snippet<[PaginationPageSelect]>;
  onchange?: (event: CustomEvent<PaginationChange>) => void;
  onupdate?: (event: CustomEvent<PaginationState>) => void;
  onnextclick?: (event: CustomEvent<{ page: number }>) => void;
  onpreviousclick?: (event: CustomEvent<{ page: number }>) => void;
};
export type PaginationNavProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "onchange"
> & {
  page?: number;
  total?: number;
  shown?: number;
  loop?: boolean;
  forwardText?: string;
  backwardText?: string;
  tooltipPosition?: PaginationDirection | "outside" | "inside";
  size?: PaginationNavSize;
  onchange?: (event: CustomEvent<{ page: number }>) => void;
  onnextclick?: (event: CustomEvent<{ page: number }>) => void;
  onpreviousclick?: (event: CustomEvent<{ page: number }>) => void;
};

export const paginationButtonSizes: Record<PaginationSize, ButtonSize> = {
  xs: "xs",
  sm: "small",
  md: "field",
  lg: "default",
};
export const paginationSelectSizes = {
  xs: "xs",
  sm: "sm",
  md: undefined,
  lg: "xl",
} as const;
export const paginationSizeValues: Record<PaginationSize, string> = {
  xs: "var(--cds-size-xs)",
  sm: "var(--cds-size-sm)",
  md: "var(--cds-size-md)",
  lg: "var(--cds-size-lg)",
};
export const paginationMotion =
  "--pagination-duration:" +
  resolveDuration("fast-02") +
  ";--pagination-easing:" +
  motion("standard", "productive");

export function getWindowedPages(
  currentPage: number,
  totalPages: number,
  window: number,
) {
  const size = Math.min(window, totalPages);
  const half = Math.floor(size / WINDOW_MIDPOINT_DIVISOR);
  let start = Math.max(FIRST_PAGE, currentPage - half);
  const end = Math.min(totalPages, start + size - PAGE_INDEX_OFFSET);
  start = Math.max(FIRST_PAGE, end - size + PAGE_INDEX_OFFSET);
  return Array.from(
    { length: end - start + PAGE_INDEX_OFFSET },
    (_, index) => start + index,
  );
}
export function getFilteredPageSizes(sizes: readonly number[], total: number) {
  if (total <= 0) return sizes.slice(0, SINGLE_ITEM_COUNT);
  const filtered: number[] = [];
  for (const size of sizes) {
    filtered.push(size);
    if (size >= total) break;
  }
  return filtered.length ? filtered : sizes.slice(0, SINGLE_ITEM_COUNT);
}
export function getPaginationNavWindow(
  page: number,
  total: number,
  shown: number,
) {
  const fit = Math.max(shown, MINIMUM_NAV_ITEMS);
  const startOffset =
    fit <= MINIMUM_NAV_ITEMS && page > FIRST_PAGE ? 0 : PAGE_INDEX_OFFSET;
  let front = 0,
    back = 0;
  if (fit < total) {
    const split = Math.ceil(fit / WINDOW_MIDPOINT_DIVISOR) - PAGE_INDEX_OFFSET;
    front = page - split;
    back = total - page - (fit - split) + OVERFLOW_SLOT_ADJUSTMENT;
    if (front <= SINGLE_ITEM_COUNT) {
      back -= front <= 0 ? Math.abs(front) + PAGE_INDEX_OFFSET : 0;
      front = 0;
    }
    if (back <= SINGLE_ITEM_COUNT) {
      front -= back <= 0 ? Math.abs(back) + PAGE_INDEX_OFFSET : 0;
      back = 0;
    }
  }
  const items: number[] = [];
  for (
    let index = startOffset + front;
    index < total - back - PAGE_INDEX_OFFSET;
    index++
  )
    items.push(index);
  return { fit, startOffset, front, back, items };
}
export function edgeTooltipPosition(
  position: PaginationNavProps["tooltipPosition"],
  edge: "start" | "end",
): PaginationDirection {
  if (position === "inside") return edge === "start" ? "right" : "left";
  if (position === "outside") return edge === "start" ? "left" : "right";
  return position ?? "bottom";
}
export function defaultItemText(min: number, max: number) {
  return (
    min.toLocaleString() +
    "–" +
    max.toLocaleString() +
    " item" +
    (max === SINGLE_ITEM_COUNT ? "" : "s")
  );
}
export function defaultItemRangeText(min: number, max: number, total: number) {
  if (total <= 0) return "0 items";
  return (
    min.toLocaleString() +
    "–" +
    max.toLocaleString() +
    " of " +
    total.toLocaleString() +
    " item" +
    (max === SINGLE_ITEM_COUNT ? "" : "s")
  );
}
export function defaultPageText(page: number) {
  return "page " + page.toLocaleString();
}
export function defaultPageRangeText(_current: number, total: number) {
  return (
    "of " +
    total.toLocaleString() +
    " page" +
    (total === SINGLE_ITEM_COUNT ? "" : "s")
  );
}
export function defaultPageSelectLabelText(total: number) {
  return "Page number, of " + total + " pages";
}

// Select 본체를 바꾸지 않고 원본 Pagination의 조합 규격을 적용한다.
export const paginationSelectClasses =
  "cf-pagination-select [&.cf-pagination-select]:type-pagination-select [&.cf-pagination-select]:inline-auto [&.cf-pagination-select]:min-inline-0 [&.cf-pagination-select]:ps-05 [&.cf-pagination-select]:pe-(--cds-pagination-select-padding-inline-end) [&.cf-pagination-select]:bg-transparent [&.cf-pagination-select:focus]:bg-layer [&.cf-pagination-select:disabled]:bg-layer [&.cf-pagination-select:disabled:hover]:bg-layer [&.cf-pagination-select:enabled:hover]:bg-layer-hover [&.cf-pagination-select:focus_option]:bg-layer [&.cf-pagination-select:focus_optgroup]:bg-layer";
export const paginationFieldClasses =
  "cf-pagination-field flex items-center [&_.cf-select]:flex-none [&_.cf-select-inline-wrapper]:flex-none [&_.cf-select-input-wrapper>span]:inset-e-05";
export const paginationButtonClasses =
  "cf-pagination-button data-carbon-button:min-inline-0 data-carbon-button:rounded-00 data-carbon-button:border-0 data-carbon-button:border-s data-carbon-button:border-border-subtle data-carbon-button:m-0 data-carbon-button:p-0 data-carbon-button:text-icon-primary data-carbon-button:[transition:outline_var(--pagination-duration)_var(--pagination-easing),background-color_var(--pagination-duration)_var(--pagination-easing)] [&[data-carbon-button]:focus]:border-s-0 [&[data-carbon-button]:focus]:outline-2 [&[data-carbon-button]:focus]:outline-solid [&[data-carbon-button]:focus]:outline-focus [&[data-carbon-button]:focus]:-outline-offset-2 [&[data-carbon-button]:focus]:shadow-none [&[data-carbon-button]:hover]:bg-layer-hover [&[data-carbon-button]:disabled]:text-icon-disabled [&[data-carbon-button]:disabled]:border-border-subtle [&[data-carbon-button]:disabled:hover]:bg-layer [&[data-carbon-button]:disabled:hover]:border-border-subtle [&[data-carbon-button]:disabled_svg]:fill-icon-disabled motion-reduce:data-carbon-button:transition-none rtl:[&_svg]:rotate-180";
export const paginationNavPageClasses =
  "cf-pagination-nav-page type-pagination-nav-page relative block min-inline-(--pagination-control-size) px-02 py-[calc((var(--pagination-control-size)-var(--cds-pagination-nav-page-font-block-size))/2)] m-0 border-0 rounded-00 bg-transparent text-text-primary text-center no-underline outline-none appearance-none select-none cursor-pointer [transition:background-color_var(--pagination-duration)_var(--pagination-easing),color_var(--pagination-duration)_var(--pagination-easing)] [@media(any-hover:hover)]:hover:bg-background-hover focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted disabled:pointer-events-none disabled:bg-transparent disabled:outline-none disabled:text-(--cds-pagination-nav-disabled-color) motion-reduce:transition-none";
export const paginationNavUnderlineClasses =
  "after:absolute after:block after:content-[''] after:bg-border-interactive after:block-02 after:inline-0 after:inset-be-0 after:inset-s-1/2 after:opacity-0 after:[transition:width_var(--pagination-duration)_var(--pagination-easing)] motion-reduce:after:transition-none";
export const paginationNavActiveClasses =
  "cf-pagination-nav-page-active type-pagination-nav-page-active after:inline-05 after:inset-s-[calc(50%-var(--cds-spacing-05)/2)] after:opacity-100";
