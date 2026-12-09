// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type {
  HTMLAnchorAttributes,
  HTMLButtonAttributes,
  HTMLAttributes,
} from "svelte/elements";
import type { TagSize, TagType } from "./tag-styles.js";
import type { TagSetItem } from "./tag-context.js";

export type TagProps = Omit<
  HTMLAnchorAttributes & HTMLButtonAttributes & HTMLAttributes<HTMLDivElement>,
  "children" | "size" | "type" | "onclose"
> & {
  type?: TagType;
  size?: TagSize;
  filter?: boolean;
  disabled?: boolean;
  interactive?: boolean;
  skeleton?: boolean;
  inline?: boolean;
  maxWidth?: string;
  icon?: Component;
  ref?: HTMLAnchorElement | HTMLButtonElement | HTMLDivElement | null;
  children?: Snippet<[{ props: { class: string } }]>;
  iconChildren?: Snippet;
  // 공식 AI 변형은 직접 전달한 AILabel을 작은 inline 표시로 정규화한다.
  decorator?: Snippet;
  slug?: Snippet;
  onclose?: (event: CustomEvent<null>) => void;
};
export type SelectableTagProps = Omit<
  HTMLButtonAttributes,
  "children" | "type" | "size" | "onchange"
> & {
  selected?: boolean;
  type?: TagType;
  size?: "sm" | "default";
  icon?: Component;
  iconChildren?: Snippet;
  children?: Snippet;
  onchange?: (event: CustomEvent<{ selected: boolean }>) => void;
};
export type TagSetProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  align?: "start" | "center" | "end";
  overflowAlign?: "start" | "center" | "end";
  overflowDirection?: "top" | "bottom";
  maxVisible?: number;
  multiline?: boolean;
  measurementOffset?: number;
  containingElement?: HTMLElement;
  size?: TagSize;
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | string;
  children?: Snippet;
  overflowTooltip?: Snippet<[{ tags: TagSetItem[]; count: number }]>;
  onclickOverflow?: (event: CustomEvent<{ count: number }>) => void;
  oncloseTag?: (event: CustomEvent<{ tag: TagSetItem; index: number }>) => void;
  onoverflowChange?: (event: CustomEvent<{ count: number }>) => void;
};

// Svelte의 문자열·배열·조건부 클래스에서 원본의 인터랙티브 표시를 확인한다.
export function isInteractiveTagClass(value: TagProps["class"]): boolean {
  if (typeof value === "string")
    return ["selectable", "filter", "operational"].some((kind) =>
      value.includes(`cds--tag--${kind}`),
    );
  if (Array.isArray(value)) return value.some(isInteractiveTagClass);
  if (value && typeof value === "object")
    return Object.entries(value).some(
      ([name, enabled]) => !!enabled && isInteractiveTagClass(name),
    );
  return false;
}

// 고정 Svelte 원본은 태그 사이 gap을 이 너비 계산에 더하지 않는다.
export function getVisibleTagCount({
  tagWidths,
  availableWidth,
  overflowWidth,
  maxVisible,
}: {
  tagWidths: number[];
  availableWidth: number;
  overflowWidth: number;
  maxVisible?: number;
}) {
  let willFit = 0;
  let remaining = availableWidth;
  for (const width of tagWidths) {
    if (remaining < width) break;
    remaining -= width;
    willFit += 1;
  }
  if (willFit < tagWidths.length) {
    while (willFit > 0 && remaining < overflowWidth) {
      willFit -= 1;
      remaining += tagWidths[willFit];
    }
  }
  return maxVisible == null ? willFit : Math.min(willFit, maxVisible);
}
