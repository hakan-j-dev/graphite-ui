// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
import { DEFAULT_VIRTUAL_LIST_CONFIG } from "./list-box-virtual.js";

export const MENU_MAX_HEIGHT = Object.freeze({
  xs: "8.25rem",
  sm: "11rem",
  md: "13.75rem",
  lg: "16.5rem",
  xl: "16.5rem",
});

export function getMenuMaxHeight(size = "md") {
  return MENU_MAX_HEIGHT[size];
}

export const MENU_ITEM_HEIGHT = Object.freeze({
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 48,
});

export const FLUID_MENU_ITEM_HEIGHT = 64;

export function getMenuItemHeight(size = "md", { fluid = false } = {}) {
  if (fluid) return FLUID_MENU_ITEM_HEIGHT;
  return MENU_ITEM_HEIGHT[size] ?? MENU_ITEM_HEIGHT.md;
}

export function shouldVirtualizeMenu({ items, virtualize }) {
  if (virtualize === false) return false;
  return (
    virtualize !== undefined ||
    items.length > DEFAULT_VIRTUAL_LIST_CONFIG.threshold
  );
}
