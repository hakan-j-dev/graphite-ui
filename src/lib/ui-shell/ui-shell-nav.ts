// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte의 UI shell 부품이 공유하는 전역 store다.
import { writable } from "svelte/store";

export const shouldRenderHamburgerMenu = writable(false);
export const isSideNavCollapsed = writable(false);
export const isSideNavRail = writable(false);
export const isSideNavMobile = writable(false);
export const sideNavWidth = writable<number | undefined>(undefined);
export const isHeaderRendered = writable(false);
export const hamburgerMenuRef = writable<HTMLButtonElement | null>(null);
