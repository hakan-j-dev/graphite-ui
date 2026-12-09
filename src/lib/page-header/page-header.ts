// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { OffsetValue } from "../layout/box.js";
import type { CarbonTabsContext, PageHeaderTabsContext } from "../tabs/tabs.js";
export type PageHeaderProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "title"
> & {
  title?: string;
  eyebrow?: string;
  eyebrowIcon?: Component;
  subtitle?: string;
  sticky?: boolean;
  stickyOffset?: OffsetValue;
  fill?: "background" | "layer-01" | "layer-02";
  grid?: boolean | "full-width";
  size?: "default" | "sm";
  hideDivider?: boolean;
  ref?: HTMLElement | null;
  children?: Snippet;
  Page?: Snippet;
  breadcrumb?: Snippet;
  breadcrumbEnd?: Snippet;
  actions?: Snippet;
  description?: Snippet;
  meta?: Snippet;
  tabs?: Snippet;
  tabsEnd?: Snippet;
  titleChildren?: Snippet;
  titleStart?: Snippet;
  titleEnd?: Snippet;
};
export type PageHeaderContext = PageHeaderTabsContext & {
  getTabs(): CarbonTabsContext | undefined;
};
export const pageHeaderGrid =
  "ml-auto mr-auto pl-05 pr-05 md:pl-07 md:pr-07 page-header-grid-max:pl-08 page-header-grid-max:pr-08";
