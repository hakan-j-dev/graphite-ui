import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type BreadcrumbSize = "sm" | "md";
export type BreadcrumbOrientation = "horizontal" | "vertical" | undefined;
export type BreadcrumbSeparator = string | Component;
export type BreadcrumbLinkProps = {
  "aria-current"?: HTMLAttributes<HTMLElement>["aria-current"];
  class: string;
};
export const breadcrumbContext = Symbol("careflow:Breadcrumb");
export const breadcrumbItemContext = Symbol("careflow:BreadcrumbItem");
export type BreadcrumbContext = {
  readonly size: BreadcrumbSize;
  readonly noTrailingSlash: boolean;
  readonly separator: BreadcrumbSeparator;
};

export function breadcrumbRootClass(
  size: BreadcrumbSize,
  orientation: BreadcrumbOrientation,
) {
  return [
    "cf-breadcrumb box-border m-0 list-none border-0 p-0 align-baseline",
    size === "sm" ? "type-label-01" : "type-body-compact-01",
    orientation === "horizontal"
      ? "flex flex-wrap"
      : orientation === "vertical"
        ? "flex flex-col"
        : "inline md:flex md:flex-wrap",
  ];
}

export function breadcrumbItemClass(
  size: BreadcrumbSize,
  iconSeparator: boolean,
  noTrailingSlash: boolean,
) {
  return [
    "cf-breadcrumb-item group/breadcrumb-item relative flex items-center last:me-0 after:text-text-primary after:content-(--cf-breadcrumb-separator)",
    iconSeparator
      ? size === "sm"
        ? "me-01 after:hidden"
        : "me-02 after:hidden"
      : size === "sm"
        ? "me-02 after:ms-02"
        : "me-03 after:ms-03",
    noTrailingSlash && "last:after:content-['']",
  ];
}

// 사용자 라우터 링크도 원본처럼 네이티브 요소에 props를 펼쳐 사용할 수 있습니다.
export const breadcrumbCustomLinkClass =
  "cf-link inline-flex m-0 border-0 p-0 cursor-pointer text-link-primary no-underline outline-none [@media(any-hover:hover)]:[&:hover]:text-link-primary-hover [@media(any-hover:hover)]:[&:hover]:underline focus:outline-1 focus:outline-solid focus:outline-focus focus:outline-offset-0 focus:underline active:outline-1 active:outline-solid active:outline-focus active:outline-offset-0 active:underline [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [@media_screen_and_(prefers-contrast)]:active:outline-dotted [transition:color_var(--breadcrumb-duration)_var(--breadcrumb-easing)] motion-reduce:transition-none";

export function breadcrumbSeparatorValue(separator: BreadcrumbSeparator) {
  if (typeof separator !== "string") return '""';
  return `"${separator
    .replaceAll("\\", "\\\\")
    .replaceAll('"', '\\"')
    .replaceAll("\n", "\\a ")
    .replaceAll("\r", "\\d ")
    .replaceAll("\f", "\\c ")
    .replaceAll("\0", "\\fffd ")}"`;
}
