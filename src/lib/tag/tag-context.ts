// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Readable, Writable } from "svelte/store";
import type { TagSize } from "./tag-styles.js";

const ID_RADIX = 36;
const FRACTION_PREFIX_LENGTH = 2;
export type TagSetItem = {
  id: string;
  node: HTMLElement;
  label: string;
  type?: string;
  size: TagSize;
  disabled: boolean;
  filter: boolean;
};
export type TagSetContext = {
  items: Writable<TagSetItem[]>;
  overflowIds: Readable<Set<string>>;
  size: Readable<TagSize | undefined>;
  register: (item: TagSetItem) => void;
  unregister: (id: string) => void;
  update: (id: string, patch: Partial<TagSetItem>) => void;
  notifyClose: (id: string) => void;
};
export function uniqueId(prefix = "ccs") {
  return `${prefix}-${Math.random().toString(ID_RADIX).slice(FRACTION_PREFIX_LENGTH)}`;
}
export function resolveLinkRel(target: string | undefined, rel?: string) {
  return rel !== undefined
    ? rel
    : target === "_blank"
      ? "noopener noreferrer"
      : undefined;
}
