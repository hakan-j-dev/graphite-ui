// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type { HTMLInputAttributes, SVGAttributes } from "svelte/elements";
import type {
  SearchMenuSelectDetail,
  SearchMenuMatch,
} from "../search/search-menu.js";
export type HeaderSearchResult = {
  id?: string | number;
  href: string;
  text: string;
  description?: string;
};
export type HeaderSearchSelection<
  Result extends HeaderSearchResult = HeaderSearchResult,
> =
  | {
      value: string;
      selectedResultIndex: number;
      selectedResult: Result | undefined;
    }
  | SearchMenuSelectDetail;
export type HeaderSearchProps<
  Result extends HeaderSearchResult = HeaderSearchResult,
> = Omit<
  HTMLInputAttributes,
  | "children"
  | "size"
  | "value"
  | "onselect"
  | "onsubmit"
  | "onsearch"
  | "onclose"
  | "results"
> & {
  value?: string;
  active?: boolean;
  ref?: HTMLInputElement | null;
  results?: readonly Result[];
  selectedResultIndex?: number;
  icon?: Component<
    SVGAttributes<SVGSVGElement> & { size?: number; title?: string }
  >;
  placeholder?: string;
  labelText?: string;
  closeButtonLabelText?: string;
  shouldFilter?: boolean;
  match?: SearchMenuMatch;
  loading?: boolean;
  skeletonCount?: number;
  size?: "sm" | "lg" | "xl";
  selectTextOnFocus?: boolean;
  debounce?: number;
  children?: Snippet<[{ result: Result; index: number; selected: boolean }]>;
  menu?: Snippet;
  noResults?: Snippet;
  loadingChildren?: Snippet;
  onactive?: (event: CustomEvent<null>) => void;
  oninactive?: (event: CustomEvent<null>) => void;
  onclear?: (event: CustomEvent<null>) => void;
  onclose?: (
    event: CustomEvent<{ trigger: "escape-key" | "outside-click" | "select" }>,
  ) => void;
  onsearch?: (event: CustomEvent<string>) => void;
  onselect?: (event: CustomEvent<HeaderSearchSelection<Result>>) => void;
  onsubmit?: (event: CustomEvent<{ value: string }>) => void;
};
