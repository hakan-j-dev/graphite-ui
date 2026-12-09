// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import { writable } from "svelte/store";
import { scrollIntoViewWithinMenu } from "./list-box-scroll.js";

export const HIGHLIGHT_CURSOR_KEY = "carbon:ListBoxHighlight";
export const HIGHLIGHT_ATTRIBUTE = "data-list-box-highlighted";

export function createHighlightCursor() {
  const nodes = new Map<string, HTMLElement>();
  const activeIds = new Set<string>();
  let currentId: string | null = null;
  const highlightedId = writable<string | null>(null);
  function apply(node: HTMLElement, current: boolean, active: boolean) {
    node.toggleAttribute(HIGHLIGHT_ATTRIBUTE, current || active);
  }
  function register(id: string, node: HTMLElement, active = false) {
    if (!id) return () => {};
    nodes.set(id, node);
    if (active) activeIds.add(id);
    else activeIds.delete(id);
    apply(node, currentId === id, active);
    return () => {
      if (nodes.get(id) === node) nodes.delete(id);
      activeIds.delete(id);
    };
  }
  function set(id: string | null | undefined, { scroll = true } = {}) {
    const nextId = id || null;
    if (nextId === currentId) return;
    const previous = currentId ? nodes.get(currentId) : undefined;
    const next = nextId ? nodes.get(nextId) : undefined;
    if (previous) apply(previous, false, activeIds.has(currentId!));
    if (next) {
      apply(next, true, true);
      if (scroll && !next.matches(":hover")) {
        const inner = next.querySelector("[data-list-box-option]");
        scrollIntoViewWithinMenu(inner instanceof HTMLElement ? inner : next);
      }
    }
    currentId = nextId;
    highlightedId.set(nextId);
  }
  return {
    register,
    set,
    highlightedId: { subscribe: highlightedId.subscribe },
  };
}
export type ListBoxHighlightCursor = ReturnType<typeof createHighlightCursor>;
