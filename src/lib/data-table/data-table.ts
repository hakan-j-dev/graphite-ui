// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte의 표 계약과 CareFlow의 기존 머리글 별칭을 함께 제공합니다.
import type { Snippet } from "svelte";
export type DataTableRow<Id = unknown> = {
  id: Id;
  [key: string]: unknown;
};
export type DataTableSize =
  "compact" | "short" | "medium" | "tall" | "xs" | "sm" | "md" | "lg" | "xl";
export type DataTableDirection = "none" | "ascending" | "descending";
export type DataTableHeader<Row extends { id: unknown } = DataTableRow> = {
  key: Extract<keyof Row, string> | (string & {});
  value?: unknown;
  label?: string;
  empty?: boolean;
  display?: (value: unknown, row: Row) => unknown;
  sort?: boolean | ((a: unknown, b: unknown) => number);
  sortAlways?: boolean;
  columnMenu?: boolean;
  columnHidden?: boolean;
  columnAlign?: "start" | "end";
  width?: string;
  minWidth?: string;
  cellClass?: string;
  headerClass?: string;
  actions?: Snippet;
};
export type DataTableCell<Row extends { id: unknown } = DataTableRow> = {
  key: DataTableHeader<Row>["key"];
  value: unknown;
  display?: (value: unknown, row: Row) => unknown;
  empty?: boolean;
  columnMenu?: boolean;
  columnAlign?: "start" | "end";
};
export type DataTableRowClassArgs<Row> = {
  row: Row;
  rowIndex: number;
  selected: boolean;
  expanded: boolean;
};
export type DataTableVirtualize =
  | boolean
  | {
      itemHeight?: number;
      maxVisibleRows?: number;
      containerHeight?: number;
      overscan?: number;
      threshold?: number;
      maxItems?: number;
    };
export function resolvePath(row: object, path: string): unknown {
  if (path in row) return (row as Record<string, unknown>)[path];
  return path
    .split(/[.[\]'"]/)
    .filter(Boolean)
    .reduce<unknown>(
      (value, key) =>
        value && typeof value === "object"
          ? (value as Record<string, unknown>)[key]
          : value,
      row,
    );
}
const COMPARE_BEFORE = -1;
const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});
export function compareValues(
  a: unknown,
  b: unknown,
  ascending: boolean,
  customSort?: (a: unknown, b: unknown) => number,
) {
  let result: number;
  if (customSort) result = customSort(a, b);
  else if (typeof a === "number" && typeof b === "number") result = a - b;
  else if (!a && a !== 0) result = !b && b !== 0 ? 0 : 1;
  else if (!b && b !== 0) result = COMPARE_BEFORE;
  else result = collator.compare(String(a), String(b));
  return ascending ? result : -result;
}
export const tableSizeClasses: Record<DataTableSize, string> = {
  compact: "block-06",
  xs: "block-06",
  short: "block-07",
  sm: "block-07",
  md: "block-08",
  medium: "block-09",
  lg: "block-09",
  tall: "block-10",
  xl: "block-10",
};
export const tableRowHeights: Record<DataTableSize, number> = {
  compact: 24,
  xs: 24,
  short: 32,
  sm: 32,
  md: 40,
  medium: 48,
  lg: 48,
  tall: 64,
  xl: 64,
};

// 고정 원본과 같은 깊이 제한으로 중첩 열의 키와 정렬 값 타입을 계산합니다.
type PathDepth = [never, 0, 1, 2, ...0[]];
type Join<K, P> = K extends string | number
  ? P extends string | number
    ? `${K}${"" extends P ? "" : "."}${P}`
    : never
  : never;
export type KeysWithoutIndexSignature<T> = {
  [
    K in keyof T as string extends K ? never : number extends K ? never : K
  ]: T[K];
};
export type PropertyPath<T, D extends number = 3> = [D] extends [never]
  ? never
  : T extends object
    ? {
        [K in keyof T]-?: K extends string | number
          ? `${K}` | Join<K, PropertyPath<T[K], PathDepth[D]>>
          : never;
      }[keyof T]
    : "";
export type PropertyPathIgnoringIndexSignatures<T, D extends number = 3> = [
  D,
] extends [never]
  ? never
  : T extends object
    ? {
        [K in keyof KeysWithoutIndexSignature<T>]-?: K extends string | number
          ? | `${K}`
            | Join<
                K,
                PropertyPathIgnoringIndexSignatures<
                  KeysWithoutIndexSignature<T>[K],
                  PathDepth[D]
                >
              >
          : never;
      }[keyof KeysWithoutIndexSignature<T>]
    : "";
export type DataTableValueAtPath<Row, Path extends string> = Row extends object
  ? Path extends keyof Row & string
    ? Row[Path]
    : Path extends `${infer Head}.${infer Rest}`
      ? Head extends keyof Row
        ? DataTableValueAtPath<NonNullable<Row[Head]>, Rest>
        : unknown
      : unknown
  : unknown;
export type DataTableKey<Row = DataTableRow> = [
  keyof KeysWithoutIndexSignature<Row>,
] extends [never]
  ? PropertyPath<Row>
  : keyof KeysWithoutIndexSignature<Row> extends "id"
    ? PropertyPath<Row>
    : PropertyPathIgnoringIndexSignatures<Row>;
export type DataTableSortValue<Row = DataTableRow> = Row extends object
  ? PropertyPath<Row> extends infer K
    ? K extends string
      ? DataTableValueAtPath<Row, K>
      : never
    : never
  : never;
export type DataTableValue = unknown;
export type DataTableEmptyHeader<Row extends { id: unknown } = DataTableRow> =
  Omit<DataTableHeader<Row>, "empty" | "value" | "label"> & { empty: true };
export type DataTableNonEmptyHeader<
  Row extends { id: unknown } = DataTableRow,
> = Omit<DataTableHeader<Row>, "empty"> & { empty?: false };
export type DataTableRowClass<Row = DataTableRow> =
  string | ((value: DataTableRowClassArgs<Row>) => string | undefined);

export const tableRowHeightStyles: Record<DataTableSize, string> = {
  compact: "var(--cds-spacing-06)",
  xs: "var(--cds-spacing-06)",
  short: "var(--cds-spacing-07)",
  sm: "var(--cds-spacing-07)",
  md: "var(--cds-spacing-08)",
  medium: "var(--cds-spacing-09)",
  lg: "var(--cds-spacing-09)",
  tall: "var(--cds-spacing-10)",
  xl: "var(--cds-spacing-10)",
};

// 표시 중인 행만 보관하며 명시적 갱신은 지정한 행의 셀 객체를 다시 만듭니다.
export function createDataTableCellCache<Row extends { id: unknown }>() {
  let previous = new Map<Row["id"], DataTableCell<Row>[]>();
  let previousRevision: number | undefined;
  return (
    rows: readonly Row[],
    headers: readonly DataTableHeader<Row>[],
    revision: number,
    target: Row["id"] | true | undefined,
  ) => {
    const next = new Map<Row["id"], DataTableCell<Row>[]>();
    const entries = rows.map((row) => {
      let cells: DataTableCell<Row>[] = headers.map((header) => ({
        key: header.key,
        value: resolvePath(row, header.key),
        display: header.display,
        empty: header.empty,
        columnMenu: header.columnMenu,
        columnAlign: header.columnAlign,
      }));
      const cached = previous.get(row.id);
      const forced =
        previousRevision !== revision && (target === true || target === row.id);
      if (
        !forced &&
        cached?.length === cells.length &&
        cells.every(
          (cell, index) =>
            cell.key === cached[index].key &&
            cell.value === cached[index].value &&
            cell.display === cached[index].display &&
            cell.empty === cached[index].empty &&
            cell.columnMenu === cached[index].columnMenu &&
            cell.columnAlign === cached[index].columnAlign,
        )
      )
        cells = cached;
      next.set(row.id, cells);
      return { row, cells };
    });
    previous = next;
    previousRevision = revision;
    return entries;
  };
}
