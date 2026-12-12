import type { Writable } from "svelte/store";
import type { DataTableRow, DataTableSize } from "./data-table.js";
export type DataTableContext = {
  batchSelectedIds: Writable<readonly unknown[]>;
  batchActionsActive?: Writable<boolean>;
  tableRows: Writable<readonly DataTableRow[]>;
  tableSize: Writable<DataTableSize | undefined>;
  resetSelectedRowIds: () => void;
  filterRows: (
    value: string,
    filter?: boolean | ((row: DataTableRow, value: string) => boolean),
  ) => readonly unknown[];
  sourceRows: () => readonly object[];
  refreshRow: (id: unknown) => void;
  refreshCells: () => void;
};
export type ToolbarSize = "xs" | "sm" | "default";
export type ToolbarContext = {
  overflowVisible: Writable<boolean>;
  setOverflowVisible: (value: boolean) => void;
  batchActionsActive: Writable<boolean>;
  getRef: () => HTMLElement | null;
  toolbarSize: Writable<ToolbarSize>;
};

export type CarbonDataTableContext<Row extends { id: unknown } = DataTableRow> =
  Omit<
    DataTableContext,
    "batchSelectedIds" | "tableRows" | "filterRows" | "refreshRow"
  > & {
    batchSelectedIds: Writable<readonly Row["id"][]>;
    tableRows: Writable<readonly Row[]>;
    filterRows: (
      value: string,
      filter?: (row: Row, value: string) => boolean,
    ) => readonly Row["id"][];
    refreshRow: (id: Row["id"]) => void;
  };
