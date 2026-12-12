import type { Component } from "svelte";
import type { Readable, Writable } from "svelte/store";

export type StructuredListValue = string | string[] | undefined;
export type StructuredListIcon = Component<{ class?: string }>;
export type StructuredListSortDirection = "none" | "ascending" | "descending";
export type StructuredListCellTranslationId =
  "columnSortAscending" | "columnSortDescending";

// 원본의 store 문맥은 외부 자식 부품과 독립 사용도 지원한다.
export type CarbonStructuredListWrapperContext<Value extends string = string> =
  {
    selectedValue: Writable<Value | Value[] | undefined>;
    update(value: Value): void;
    multiple: Readable<boolean>;
    selection: Readable<boolean>;
    icon: Readable<StructuredListIcon>;
    inputName: Writable<string>;
    condensed?: Readable<boolean>;
    flush?: Readable<boolean>;
  };

export const structuredListContext = "carbon:StructuredListWrapper";
export const structuredListBase =
  "cf-structured-list m-0 table inline-full min-inline-(--cds-structured-list-min-inline-size) border-collapse border-spacing-0 border-0 bg-transparent p-0 align-baseline";
