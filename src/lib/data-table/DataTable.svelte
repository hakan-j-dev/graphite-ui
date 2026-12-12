<script lang="ts" module>
  export type { CarbonDataTableContext } from "./data-table-context.js";
  import type { ComponentProps } from "svelte";
  import type DataTableComponent from "./DataTable.svelte";
  import type { DataTableRow as DefaultRow } from "./data-table.js";
  export type DataTableProps<Row extends { id: unknown } = DefaultRow> =
    ComponentProps<typeof DataTableComponent<Row>>;
  export type {
    DataTableHeader,
    DataTableRow,
    DataTableCell,
    DataTableSize,
    DataTableDirection,
    DataTableKey,
    DataTableSortValue,
    DataTableValue,
    DataTableEmptyHeader,
    DataTableNonEmptyHeader,
    DataTableRowClass,
    DataTableRowClassArgs,
  } from "./data-table.js";
</script>

<script lang="ts" generics="Row extends { id: unknown }">
  import { setContext, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes, HTMLTableAttributes } from "svelte/elements";
  import { SvelteSet } from "svelte/reactivity";
  import { writable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";
  import Checkbox from "../checkbox/Checkbox.svelte";
  import RadioButton from "../radio-button/RadioButton.svelte";
  import TableHeader from "./TableHeader.svelte";
  import type { TableHeaderTranslationId } from "./TableHeader.svelte";
  import {
    compareValues,
    createDataTableCellCache,
    resolvePath,
    tableSizeClasses,
    tableRowHeights,
    tableRowHeightStyles,
    type DataTableHeader,
    type DataTableCell,
    type DataTableDirection,
    type DataTableSize,
    type DataTableVirtualize,
    type DataTableRowClassArgs,
    type DataTableRow,
  } from "./data-table.js";
  import type { DataTableContext } from "./data-table-context.js";
  import {
    getTableEventRow,
    getTableEventTarget,
  } from "./table-interaction.js";
  type Id = Row["id"];
  type CellSlot = {
    row: Row;
    cell: DataTableCell<Row>;
    rowIndex: number;
    cellIndex: number;
    rowSelected: boolean;
    rowExpanded: boolean;
  };
  type RowEvent = {
    row: Row;
    target: EventTarget | null;
    currentTarget: EventTarget | null;
  };
  type Props = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onclick" | "onsort" | "onscrollend"
  > & {
    headers?: readonly DataTableHeader<Row>[];
    rows?: readonly Row[];
    size?: DataTableSize;
    title?: string;
    description?: string;
    rowClass?:
      string | ((args: DataTableRowClassArgs<Row>) => string | undefined);
    inputName?: string;
    zebra?: boolean;
    sortable?: boolean;
    sortKey?: string | null;
    sortDirection?: DataTableDirection;
    sortAlways?: boolean;
    sort?: (
      a: unknown,
      b: unknown,
      context: { key: string; ascending: boolean; row_a: Row; row_b: Row },
    ) => number;
    expandable?: boolean;
    batchExpansion?: boolean;
    expandedRowIds?: readonly Id[];
    nonExpandableRowIds?: readonly Id[];
    radio?: boolean;
    allowDeselect?: boolean;
    selectable?: boolean;
    batchSelection?: boolean;
    selectedRowIds?: readonly Id[];
    nonSelectableRowIds?: readonly Id[];
    highlightedRowIds?: readonly Id[];
    stickyHeader?: boolean;
    stickyHeaderMaxHeight?: number | string;
    useStaticWidth?: boolean;
    fixedLayout?: boolean;
    filterMode?: "remove" | "hide";
    pageSize?: number;
    page?: number;
    virtualize?: DataTableVirtualize;
    scrollContainerRef?: HTMLDivElement | null;
    tableHeaderClearSortLabel?: string;
    tableHeaderTranslateWithId?: (id: TableHeaderTranslationId) => string;
    cell?: Snippet<[CellSlot]>;
    rowActions?: Snippet<
      [{ row: Row; rowIndex: number; rowSelected: boolean; disabled: boolean }]
    >;
    rowActionsLabel?: string;
    cellHeader?: Snippet<[{ header: DataTableHeader<Row> }]>;
    descriptionChildren?: Snippet<[{ props: { class: string } }]>;
    titleChildren?: Snippet<[{ props: { class: string } }]>;
    expandIcon?: Snippet<
      [
        {
          expanded: boolean;
          row: Row | undefined;
          props: { "aria-hidden": "true"; class: string };
        },
      ]
    >;
    expandedRow?: Snippet<[{ row: Row; rowSelected: boolean }]>;
    footerCell?: Snippet<[{ header: DataTableHeader<Row>; index: number }]>;
    children?: Snippet;
    onclick?: (
      event: CustomEvent<{
        header?: DataTableHeader<Row>;
        row?: Row;
        cell?: DataTableCell<Row>;
      }>,
    ) => void;
    onclickcell?: (
      event: CustomEvent<{
        cell: DataTableCell<Row>;
        target: EventTarget | null;
        currentTarget: EventTarget | null;
      }>,
    ) => void;
    onclickheader?: (
      event: CustomEvent<{
        header: DataTableHeader<Row>;
        sortDirection?: DataTableDirection;
        target: EventTarget | null;
        currentTarget: EventTarget | null;
      }>,
    ) => void;
    onclickheaderexpand?: (event: CustomEvent<{ expanded: boolean }>) => void;
    onclickheaderselect?: (
      event: CustomEvent<{ indeterminate: boolean; selected: boolean }>,
    ) => void;
    onclickrow?: (event: CustomEvent<RowEvent>) => void;
    onclickrowexpand?: (
      event: CustomEvent<{ row: Row; expanded: boolean }>,
    ) => void;
    onclickrowselect?: (
      event: CustomEvent<{ row: Row; selected: boolean }>,
    ) => void;
    onmouseenterrow?: (event: CustomEvent<Row>) => void;
    onmouseleaverow?: (event: CustomEvent<Row>) => void;
    onsort?: (
      event: CustomEvent<{ key: string | null; direction: DataTableDirection }>,
    ) => void;
    onscrollend?: (
      event: CustomEvent<{
        scrollTop: number;
        scrollHeight: number;
        clientHeight: number;
      }>,
    ) => void;
    // CareFlow 업무 래퍼가 선택하는 추가 동작이며 원본 기본값을 바꾸지 않습니다.
    selectAllBehavior?: "clear-partial" | "select-partial";
    selectByCell?: boolean;
    selectionCellClick?: boolean;
    resetRangeOnEmpty?: boolean;
    selectionDisabled?: boolean;
    disableEmptySelection?: boolean;
    selectAllId?: string;
    selectAllLabel?: string;
    rowSelectionLabel?: (row: Row) => string;
    tableProps?: Omit<HTMLTableAttributes, "children">;
    caption?: string;
    scrollable?: boolean;
  };
  const generatedId = $props.id();
  let {
    headers = [],
    rows = [],
    size = undefined,
    title = "",
    description = "",
    rowClass,
    inputName = generatedId,
    zebra = false,
    sortable = false,
    sortKey = $bindable<string | null>(null),
    sortDirection = $bindable<DataTableDirection>("none"),
    sortAlways = false,
    sort,
    expandable = $bindable(false),
    batchExpansion = false,
    expandedRowIds = $bindable<readonly Id[]>([]),
    nonExpandableRowIds = [],
    radio = false,
    allowDeselect = false,
    selectable = false,
    batchSelection = false,
    selectedRowIds = $bindable<readonly Id[]>([]),
    nonSelectableRowIds = [],
    highlightedRowIds = [],
    stickyHeader = false,
    stickyHeaderMaxHeight,
    useStaticWidth = false,
    fixedLayout = false,
    filterMode = "remove",
    pageSize = 0,
    page = 0,
    virtualize,
    scrollContainerRef = $bindable<HTMLDivElement | null>(null),
    tableHeaderClearSortLabel = "Clear sorting for this column",
    tableHeaderTranslateWithId,
    cell,
    cellHeader,
    rowActions,
    rowActionsLabel = "Actions",
    descriptionChildren,
    titleChildren,
    expandIcon,
    expandedRow,
    footerCell,
    children,
    onclick,
    onclickcell,
    onclickheader,
    onclickheaderexpand,
    onclickheaderselect,
    onclickrow,
    onclickrowexpand,
    onclickrowselect,
    onmouseenterrow,
    onmouseleaverow,
    onsort,
    onscrollend,
    selectAllBehavior = "clear-partial",
    selectByCell = false,
    selectionCellClick = false,
    resetRangeOnEmpty = false,
    selectionDisabled = false,
    disableEmptySelection = false,
    selectAllId,
    selectAllLabel = "Select all rows",
    rowSelectionLabel = () => "Select row",
    tableProps,
    caption,
    scrollable = true,
    class: className,
    ...attributes
  }: Props = $props();
  untrack(() => {
    if (batchExpansion) expandable = true;
  });
  $effect(() => {
    if (batchExpansion) expandable = true;
  });
  const id = generatedId;
  const batchActionsActive = writable(false);
  const selectedStore = writable<readonly unknown[]>(
    untrack(() => selectedRowIds),
  );
  const rowsStore = writable<readonly DataTableRow[]>(
    untrack(() => rows as readonly DataTableRow[]),
  );
  const sizeStore = writable<DataTableSize | undefined>(untrack(() => size));
  let query = $state("");
  let customFilter = $state<
    ((row: Row, value: string) => boolean) | undefined
  >();
  let revision = $state(0);
  let refreshTarget = $state<Id | true>();
  const cellCache = createDataTableCellCache<Row>();
  let scrollTop = $state(0);
  const SCROLL_END_THRESHOLD = 32;
  const ZEBRA_PERIOD = 2;
  const ZEBRA_ODD = 1;
  let nearEndCount: number | undefined;
  let rangeAnchor: Id | null = null;
  const visibleHeaders = $derived(
    headers.filter((header) => !header.columnHidden),
  );
  const virtualConfig = $derived(
    virtualize
      ? {
          itemHeight: tableRowHeights[size ?? "medium"],
          maxVisibleRows: 10,
          containerHeight: undefined as number | undefined,
          overscan: 3,
          threshold: 100,
          maxItems: undefined as number | undefined,
          ...(typeof virtualize === "object" ? virtualize : {}),
        }
      : null,
  );
  const hideMode = $derived(
    filterMode === "hide" && !virtualConfig && !(pageSize > 0),
  );
  const matchingRows = $derived.by(() => {
    const value = query.trim().toLowerCase();
    if (!value) return rows;
    return rows.filter((row) =>
      customFilter
        ? customFilter(row, value)
        : visibleHeaders.some((header) => {
            if (header.empty) return false;
            const valueAtKey = resolvePath(row, header.key);
            return (
              (typeof valueAtKey === "string" ||
                typeof valueAtKey === "number") &&
              String(valueAtKey).toLowerCase().includes(value)
            );
          }),
    );
  });
  const matchedIds = $derived(new Set(matchingRows.map((row) => row.id)));
  const rowsForFilter = $derived(hideMode ? rows : matchingRows);
  const filteredRows = $derived($rowsStore as readonly Row[]);
  const matchedRows = $derived(
    hideMode
      ? filteredRows.filter((row) => matchedIds.has(row.id))
      : filteredRows,
  );
  const sortedRows = $derived.by(() => {
    const header = headers.find((header) => header.key === sortKey);
    if (
      sortKey === null ||
      sortDirection === "none" ||
      !(header ? isSortable(header) : sortable)
    )
      return filteredRows;
    const key = sortKey;
    const ascending = sortDirection === "ascending";
    return [...filteredRows].sort((a, b) => {
      const aValue = resolvePath(a, key),
        bValue = resolvePath(b, key);
      if (typeof header?.sort === "function")
        return compareValues(aValue, bValue, ascending, header.sort);
      if (sort) {
        const result = sort(aValue, bValue, {
          key,
          ascending,
          row_a: a,
          row_b: b,
        });
        return ascending ? result : -result;
      }
      return compareValues(aValue, bValue, ascending);
    });
  });
  const scopedRows = $derived(
    !virtualConfig && page > 0 && pageSize > 0
      ? sortedRows.slice((page - 1) * pageSize, page * pageSize)
      : sortedRows,
  );
  const containerHeight = $derived(
    virtualConfig
      ? (virtualConfig.containerHeight ??
          (stickyHeader && typeof stickyHeaderMaxHeight === "number"
            ? stickyHeaderMaxHeight
            : virtualConfig.itemHeight * virtualConfig.maxVisibleRows))
      : undefined,
  );
  const virtualActive = $derived(
    Boolean(
      virtualConfig &&
      scopedRows.length >= virtualConfig.threshold &&
      virtualConfig.itemHeight > 0,
    ),
  );
  const first = $derived(
    virtualActive && virtualConfig
      ? Math.max(
          0,
          Math.floor(
            Math.max(
              0,
              Math.min(
                scrollTop,
                scopedRows.length * virtualConfig.itemHeight -
                  (containerHeight ?? 0),
              ),
            ) / virtualConfig.itemHeight,
          ) - virtualConfig.overscan,
        )
      : 0,
  );
  const last = $derived(
    virtualActive && virtualConfig
      ? Math.min(
          scopedRows.length,
          virtualConfig.maxItems
            ? first + virtualConfig.maxItems
            : Math.ceil(
                (scrollTop + (containerHeight ?? 0)) / virtualConfig.itemHeight,
              ) + virtualConfig.overscan,
        )
      : scopedRows.length,
  );
  const paintedRows = $derived.by(() => {
    void revision;
    return scopedRows.slice(first, Math.max(first, last));
  });
  const paintedEntries = $derived(
    cellCache(paintedRows, visibleHeaders, revision, refreshTarget),
  );
  const selected = $derived(new Set(selectedRowIds));
  const excluded = $derived(new Set(nonSelectableRowIds));
  const expanded = $derived(new Set(expandedRowIds));
  const noExpand = $derived(new Set(nonExpandableRowIds));
  const highlighted = $derived(new Set(highlightedRowIds));
  const selection = $derived(selectable || radio || batchSelection);
  const expansion = $derived(expandable || batchExpansion);
  const selectableIds = $derived(
    matchedRows.filter((row) => !excluded.has(row.id)).map((row) => row.id),
  );
  const expandableIds = $derived(
    matchedRows.filter((row) => !noExpand.has(row.id)).map((row) => row.id),
  );
  const selectedCount = $derived(
    selectableIds.filter((id) => selected.has(id)).length,
  );
  const allSelected = $derived(
    selectableIds.length > 0 && selectedCount === selectableIds.length,
  );
  const indeterminate = $derived(selectedCount > 0 && !allSelected);
  const allExpanded = $derived(
    expandableIds.length > 0 && expandableIds.every((id) => expanded.has(id)),
  );
  const columns = $derived(
    visibleHeaders.length +
      Number(selection) +
      Number(expansion) +
      Number(Boolean(rowActions)),
  );
  const sizes = $derived(tableSizeClasses[size ?? "medium"]);
  const motionStyle = `--table-duration: ${resolveDuration("fast-01")}; --table-easing: ${motion("entrance", "productive")}`;
  const compact = $derived(size === "xs" || size === "compact");
  const tall = $derived(size === "xl" || size === "tall");
  const selectionCell = $derived([
    "p-0",
    expansion ? "inline-08 min-inline-08" : "inline-09 min-inline-09",
    tall
      ? "align-top pt-(--cds-data-table-selection-xl-padding-block-start)"
      : "align-middle",
  ]);
  const controlSize = $derived([
    "flex items-center [&_.cf-checkbox>label]:inline-[calc(var(--cds-spacing-07)-var(--cds-spacing-02))] [&_.cf-checkbox>label]:before:mt-[calc(var(--cds-spacing-01)/2)] [&_.cf-checkbox>label]:after:-mt-01",
    expansion ? "justify-center" : "ps-05",
    compact
      ? "[&_.cf-checkbox>label]:block-[calc(var(--cds-spacing-06)-1px)]"
      : "[&_.cf-checkbox>label]:block-06",
  ]);
  const cellBase =
    "border-bs border-be align-middle [transition:background-color_var(--table-duration)_var(--table-easing)] motion-reduce:[transition:none]";
  const cellNormal =
    "border-bs-layer border-be-data-table-border [@media(any-hover:hover)]:group-hover/row:border-bs-layer-hover [@media(any-hover:hover)]:group-hover/row:border-be-layer-hover";
  const cellSelected =
    "text-text-primary [@media(any-hover:hover)]:group-hover/row:border-bs-layer-selected-hover [@media(any-hover:hover)]:group-hover/row:border-be-layer-selected-hover";
  const expandButton = $derived([
    "absolute inset-s-03 flex inline-07 items-center justify-center border-0 bg-transparent text-icon-primary cursor-pointer focus:outline-2 focus:-outline-offset-2 focus:outline-focus",
    compact ? "block-06" : "block-07",
    tall
      ? "inset-bs-(--cds-data-table-expand-xl-padding-block-start)"
      : "inset-bs-1/2 -translate-y-1/2",
  ]);
  const expandIconClass = (active: boolean) =>
    `[transition:rotate_var(--cds-data-table-sort-duration)_var(--cds-data-table-sort-easing)] motion-reduce:transition-none ${active ? "rotate-270" : "rotate-90"}`;
  $effect(() => {
    selectedStore.set(selectedRowIds);
    if (resetRangeOnEmpty && !selectedRowIds.length) rangeAnchor = null;
  });
  $effect(() => {
    rowsStore.set(rowsForFilter as readonly DataTableRow[]);
  });
  $effect(() => {
    sizeStore.set(size);
  });
  export function refreshRow(rowId: Id) {
    if (rows.some((row) => row.id === rowId)) {
      refreshTarget = rowId;
      revision += 1;
    }
  }
  export function refreshCells() {
    refreshTarget = true;
    revision += 1;
  }
  function filterRows(
    value: string,
    filter?: boolean | ((row: Row, value: string) => boolean),
  ) {
    query = String(value ?? "");
    customFilter = typeof filter === "function" ? filter : undefined;
    rowsStore.set(rowsForFilter as readonly DataTableRow[]);
    return matchingRows.map((row) => row.id);
  }
  function resetSelectedRowIds() {
    selectedRowIds = [];
    rangeAnchor = null;
  }
  setContext<DataTableContext>("carbon:DataTable", {
    batchSelectedIds: selectedStore,
    batchActionsActive,
    tableRows: rowsStore,
    tableSize: sizeStore,
    resetSelectedRowIds,
    filterRows: filterRows as DataTableContext["filterRows"],
    sourceRows: () => rows,
    refreshRow: refreshRow as DataTableContext["refreshRow"],
    refreshCells,
  });
  function emit<T>(
    type: string,
    callback: ((event: CustomEvent<T>) => void) | undefined,
    detail: T,
    cancelable = false,
  ) {
    const event = new CustomEvent(type, { detail, cancelable });
    callback?.(event);
    return !event.defaultPrevented;
  }
  function isSortable(header: DataTableHeader<Row>) {
    return header.sort === false
      ? false
      : header.sort === true || typeof header.sort === "function" || sortable;
  }
  function nextSortDirection(header: DataTableHeader<Row>): DataTableDirection {
    const current = header.key === sortKey ? sortDirection : "none";
    if (current === "none") return "ascending";
    if (current === "ascending") return "descending";
    return (header.sortAlways ?? sortAlways) ? "ascending" : "none";
  }
  // 저수준 TableHeader에는 정렬 해제 단계가 없다. 기존 번역 키는 그대로 둔다.
  function clearSortLabel() {
    return tableHeaderClearSortLabel;
  }
  function sortHeader(header: DataTableHeader<Row>, event: MouseEvent) {
    const control = event.currentTarget;
    if (
      header.empty ||
      !(control instanceof Element) ||
      !getTableEventTarget(event, control.closest("table"))
    )
      return;
    emit("click", onclick, { header });
    let next: DataTableDirection | undefined;
    if (isSortable(header)) {
      next = nextSortDirection(header);
      const key = next === "none" ? null : header.key;
      if (emit("sort", onsort, { key, direction: next }, true)) {
        sortKey = key;
        sortDirection = next;
      }
    }
    emit("click:header", onclickheader, {
      header,
      sortDirection: next,
      target: event.target,
      currentTarget: event.currentTarget,
    });
  }
  function toggleAll() {
    if (selectionDisabled) return;
    const nextSelected = !(
      allSelected ||
      (indeterminate && selectAllBehavior === "clear-partial")
    );
    const next = new SvelteSet(selectedRowIds);
    for (const id of selectableIds) {
      if (nextSelected) next.add(id);
      else next.delete(id);
    }
    emit("click:header--select", onclickheaderselect, {
      indeterminate,
      selected: nextSelected,
    });
    selectedRowIds = [...next];
  }
  function toggleRow(row: Row, checked: boolean, range = false) {
    if (selectionDisabled || excluded.has(row.id)) return;
    if (radio) {
      selectedRowIds = checked ? [row.id] : [];
    } else {
      const start = scopedRows.findIndex((row) => row.id === rangeAnchor),
        end = scopedRows.findIndex((item) => item.id === row.id);
      const affected =
        range && rangeAnchor !== null && start >= 0 && end >= 0
          ? scopedRows
              .slice(Math.min(start, end), Math.max(start, end) + 1)
              .filter(
                (item) =>
                  !excluded.has(item.id) &&
                  (!hideMode || matchedIds.has(item.id)),
              )
          : [row];
      const next = new SvelteSet(selectedRowIds);
      for (const item of affected) {
        if (checked) next.add(item.id);
        else next.delete(item.id);
      }
      selectedRowIds = [...next];
    }
    rangeAnchor = row.id;
    emit("click:row--select", onclickrowselect, { row, selected: checked });
  }
  function toggleExpansion(row?: Row) {
    const next = new SvelteSet(expandedRowIds);
    const nextExpanded = row ? !expanded.has(row.id) : !allExpanded;
    if (row) {
      if (nextExpanded) next.add(row.id);
      else next.delete(row.id);
    } else {
      for (const id of expandableIds) {
        if (nextExpanded) next.add(id);
        else next.delete(id);
      }
    }
    expandedRowIds = [...next];
    if (row)
      emit("click:row--expand", onclickrowexpand, {
        row,
        expanded: nextExpanded,
      });
    else
      emit("click:header--expand", onclickheaderexpand, {
        expanded: nextExpanded,
      });
  }

  function selectionHeader(node: HTMLTableCellElement) {
    const click = (event: MouseEvent) => {
      const target = getTableEventTarget(event, node.closest("table"));
      if (
        !selectionCellClick ||
        radio ||
        !batchSelection ||
        selectionDisabled ||
        !selectableIds.length ||
        !target ||
        target.closest("input,label")
      )
        return;
      toggleAll();
      node.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus();
    };
    node.addEventListener("click", click);
    return { destroy: () => node.removeEventListener("click", click) };
  }
  function tableActions(node: HTMLTableElement) {
    const radioDeselect = (event: MouseEvent) => {
      if (!radio || !allowDeselect || selectionDisabled) return;
      const target = getTableEventTarget(event, node);
      if (!target?.closest("[data-row-selection]")) return;
      const rowElement = getTableEventRow(target, node);
      const row = rowElement
        ? scopedRows[Number(rowElement.dataset.rowIndex)]
        : undefined;
      if (row && selected.has(row.id) && !excluded.has(row.id)) {
        event.preventDefault();
        event.stopPropagation();
        toggleRow(row, false);
      }
    };
    const click = (event: MouseEvent) => {
      const target = getTableEventTarget(event, node);
      if (!target || target.closest("[data-table-row-actions]")) return;
      const rowElement = getTableEventRow(target, node);
      if (!rowElement) return;
      const row = scopedRows[Number(rowElement.dataset.rowIndex)];
      if (!row) return;
      if (target.closest("[data-row-selection]")) {
        if (selectionCellClick && !target.closest("input,label")) {
          toggleRow(
            row,
            radio
              ? !selected.has(row.id) || !allowDeselect
              : !selected.has(row.id),
            event.shiftKey,
          );
          rowElement.querySelector<HTMLInputElement>("input")?.focus();
        }
        return;
      }
      if (target.closest("[data-row-expansion]")) return;
      if (
        selectByCell &&
        selected.size &&
        !target.closest("button,a,input,label,select,textarea,summary")
      )
        toggleRow(row, !selected.has(row.id), event.shiftKey);
      const cellElement = target.closest<HTMLTableCellElement>(
        "td[data-cell-index]",
      );
      if (cellElement) {
        const header = visibleHeaders[Number(cellElement.dataset.cellIndex)];
        if (!header.empty) {
          const dataCell = paintedEntries.find(
            (entry) => entry.row.id === row.id,
          )?.cells[Number(cellElement.dataset.cellIndex)];
          if (!dataCell) return;
          emit("click", onclick, { row, cell: dataCell });
          emit("click:cell", onclickcell, {
            cell: dataCell,
            target: event.target,
            currentTarget: cellElement,
          });
        }
      }
      if (
        target.closest(
          "[data-menu-trigger],.cf-checkbox,.cf-radio-button,[role=menuitem],[role=menuitemradio],[role=menuitemcheckbox]",
        )
      )
        return;
      emit("click", onclick, { row });
      emit("click:row", onclickrow, {
        row,
        target: event.target,
        currentTarget: rowElement,
      });
    };
    const enter = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const rowElement =
        target.closest<HTMLTableRowElement>("tr[data-row-index]");
      if (
        rowElement &&
        !(
          event.relatedTarget instanceof Node &&
          rowElement.contains(event.relatedTarget)
        )
      )
        emit(
          "mouseenter:row",
          onmouseenterrow,
          scopedRows[Number(rowElement.dataset.rowIndex)],
        );
    };
    const leave = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const rowElement =
        target.closest<HTMLTableRowElement>("tr[data-row-index]");
      if (
        rowElement &&
        !(
          event.relatedTarget instanceof Node &&
          rowElement.contains(event.relatedTarget)
        )
      )
        emit(
          "mouseleave:row",
          onmouseleaverow,
          scopedRows[Number(rowElement.dataset.rowIndex)],
        );
    };
    node.addEventListener("click", radioDeselect, true);
    node.addEventListener("click", click);
    node.addEventListener("mouseover", enter);
    node.addEventListener("mouseout", leave);
    return {
      destroy() {
        node.removeEventListener("click", radioDeselect, true);
        node.removeEventListener("click", click);
        node.removeEventListener("mouseover", enter);
        node.removeEventListener("mouseout", leave);
      },
    };
  }
  function onScroll(event: Event) {
    const node = event.currentTarget as HTMLDivElement;
    scrollTop = node.scrollTop;
    if (!virtualConfig) return;
    const near =
      node.scrollHeight > node.clientHeight &&
      node.scrollTop + node.clientHeight >=
        node.scrollHeight - SCROLL_END_THRESHOLD;
    if (!near) nearEndCount = undefined;
    else if (nearEndCount !== scopedRows.length) {
      nearEndCount = scopedRows.length;
      emit("scrollend", onscrollend, {
        scrollTop: node.scrollTop,
        scrollHeight: node.scrollHeight,
        clientHeight: node.clientHeight,
      });
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...attributes}
  class={[
    "cf-data-table-container min-inline-0 pt-01",
    useStaticWidth && "inline-auto",
    className,
  ]}
  style={motionStyle}
>
  {#if title || description || titleChildren || descriptionChildren}<div
      class="bg-layer px-05 pt-05 pb-06"
    >
      {#if titleChildren}{@render titleChildren({
          props: { class: "type-heading-03" },
        })}{:else if title}<h4 id={`${id}-title`} class="type-heading-03">
          {title}
        </h4>{/if}
      {#if descriptionChildren}{@render descriptionChildren({
          props: {
            class:
              "type-body-compact-01 text-text-secondary md:max-inline-[50ch] lg:max-inline-[80ch]",
          },
        })}{:else if description}<p
          id={`${id}-description`}
          class="type-body-compact-01 text-text-secondary md:max-inline-[50ch] lg:max-inline-[80ch]"
        >
          {description}
        </p>{/if}
    </div>{/if}
  {@render children?.()}
  <div
    bind:this={scrollContainerRef}
    class={[
      scrollable && "overflow-x-auto",
      (stickyHeader || virtualConfig) && "overflow-y-auto",
    ]}
    style:max-height={containerHeight !== undefined
      ? `${containerHeight}px`
      : stickyHeader
        ? typeof stickyHeaderMaxHeight === "number"
          ? `${stickyHeaderMaxHeight}px`
          : (stickyHeaderMaxHeight ?? "var(--cds-data-table-sticky-max-height)")
        : undefined}
    onscroll={onScroll}
  >
    <table
      {...tableProps}
      style:--table-row-height={tableRowHeightStyles[size ?? "medium"]}
      class={[
        "cf-data-table border-collapse border-spacing-0 text-start",
        useStaticWidth ? "inline-auto" : "inline-full",
        fixedLayout && "table-fixed",
        tableProps?.class,
      ]}
      aria-labelledby={tableProps?.["aria-label"] ||
      tableProps?.["aria-labelledby"]
        ? tableProps["aria-labelledby"]
        : title && !titleChildren
          ? `${id}-title`
          : undefined}
      aria-describedby={tableProps?.["aria-describedby"] ??
        (description && !descriptionChildren ? `${id}-description` : undefined)}
      use:tableActions
    >
      {#if caption}<caption class="sr-only">{caption}</caption>{/if}
      {#if fixedLayout || visibleHeaders.some((header) => header.width || header.minWidth)}<colgroup
        >
          {#if expansion}<col class="inline-08" />{/if}{#if selection}<col
              class={expansion ? "inline-08" : "inline-09"}
            />{/if}
          {#each visibleHeaders as header (header.key)}<col
              style:width={header.width}
              style:min-width={header.minWidth}
            />{/each}
          {#if rowActions}<col />{/if}
        </colgroup>{/if}
      <thead
        class={[
          "type-heading-compact-01 bg-layer-accent text-text-primary",
          (stickyHeader || virtualConfig) && "sticky inset-bs-0 z-1",
        ]}
        ><tr class={sizes}>
          {#if expansion}<th
              scope="col"
              id={`${id}-expand`}
              class="relative inline-08 min-inline-08 p-0 align-middle"
              >{#if batchExpansion}<button
                  type="button"
                  class={expandButton}
                  aria-expanded={allExpanded}
                  aria-label={allExpanded
                    ? "Collapse all rows"
                    : "Expand all rows"}
                  aria-controls={expandableIds
                    .map((rowId) => `${id}-expanded-${rowId}`)
                    .join(" ")}
                  onclick={() => toggleExpansion()}
                  >{#if expandIcon}{@render expandIcon({
                      expanded: allExpanded,
                      row: undefined,
                      props: {
                        "aria-hidden": "true",
                        class: expandIconClass(allExpanded),
                      },
                    })}{:else}<ChevronRight
                      size={16}
                      class={expandIconClass(allExpanded)}
                      aria-hidden="true"
                    />{/if}</button
                >{:else}<span class="sr-only">Expand rows</span>{/if}</th
            >{/if}
          {#if selection}<th
              scope="col"
              class={[
                selectionCell,
                selectionCellClick &&
                  !selectionDisabled &&
                  selectableIds.length > 0 &&
                  "cursor-pointer [@media(any-hover:hover)]:hover:bg-layer-selected-hover",
              ]}
              use:selectionHeader
              >{#if batchSelection && !radio}<div class={controlSize}>
                  <Checkbox
                    id={selectAllId}
                    labelText={selectAllLabel}
                    hideLabel
                    noMargin
                    name={`${id}-select-all`}
                    value="all"
                    checked={allSelected}
                    {indeterminate}
                    disabled={selectionDisabled ||
                      (disableEmptySelection && !selectableIds.length)}
                    onchange={toggleAll}
                  />
                </div>{:else}<span class="sr-only">Select row</span>{/if}</th
            >{/if}
          {#each visibleHeaders as header (header.key)}<TableHeader
              id={`${id}-${header.key}`}
              actions={header.actions}
              sortable={!header.empty && isSortable(header)}
              active={sortKey === header.key}
              {sortDirection}
              translateWithId={nextSortDirection(header) === "none"
                ? clearSortLabel
                : tableHeaderTranslateWithId}
              columnAlign={header.columnAlign}
              onclick={(event) => sortHeader(header, event)}
              class={[
                expansion &&
                  selection &&
                  header === visibleHeaders[0] &&
                  "ps-03!",
                header.headerClass,
                header.empty && header.columnMenu && "inline-09 p-0",
              ]}
              style={[
                header.width && `width:${header.width}`,
                header.minWidth && `min-width:${header.minWidth}`,
              ]
                .filter(Boolean)
                .join(";")}
            >
              {#if !header.empty}{#if cellHeader}{@render cellHeader({
                    header,
                  })}{:else}{String(
                    header.value ?? header.label ?? "",
                  )}{/if}{/if}
            </TableHeader>{/each}
          {#if rowActions}<th scope="col" class="inline-px p-0"
              ><span class="sr-only">{rowActionsLabel}</span></th
            >{/if}
        </tr></thead
      >
      <tbody
        class="type-body-compact-01 bg-layer text-text-secondary"
        aria-live="polite"
      >
        {#if virtualActive && first > 0 && virtualConfig}<tr
            aria-hidden="true"
            style:height={`${first * virtualConfig.itemHeight}px`}
            ><td colspan={columns} class="border-0 p-0"></td></tr
          >{/if}
        {#each paintedEntries as entry, index (entry.row.id)}
          {@const row = entry.row}
          {@const rowIndex = first + index}
          {@const rowSelected = selected.has(row.id)}
          {@const rowExpanded = expanded.has(row.id) && !noExpand.has(row.id)}
          {@const visibleIndex = hideMode
            ? matchedRows.findIndex((item) => item.id === row.id)
            : rowIndex}
          {@const cellState = rowSelected
            ? [
                cellSelected,
                rowIndex === 0
                  ? "border-bs-border-subtle-selected"
                  : "border-bs-layer-selected",
                rowIndex === scopedRows.length - 1
                  ? "border-be-layer-selected"
                  : "border-be-layer-active",
              ]
            : highlighted.has(row.id)
              ? "border-bs-layer-hover border-be-layer-hover text-text-primary"
              : zebra
                ? [
                    visibleIndex % ZEBRA_PERIOD === ZEBRA_ODD
                      ? "border-bs-layer-accent border-be-layer-accent"
                      : "border-bs-layer border-be-layer",
                    "[@media(any-hover:hover)]:group-hover/row:border-bs-layer-hover [@media(any-hover:hover)]:group-hover/row:border-be-layer-hover",
                  ]
                : cellNormal}
          <tr
            data-row={row.id}
            data-row-id={row.id}
            data-row-index={rowIndex}
            data-parent-row={expansion ? true : undefined}
            data-table-expanded={(expansion && rowExpanded) || undefined}
            hidden={hideMode && !matchedIds.has(row.id)}
            aria-selected={selection ? rowSelected : undefined}
            class={[
              "group group/row",
              selectByCell &&
                selected.size > 0 &&
                !selectionDisabled &&
                !excluded.has(row.id) &&
                "cursor-pointer",
              sizes,
              expansion &&
                !rowSelected &&
                !highlighted.has(row.id) &&
                "[@media(any-hover:hover)]:[&:first-of-type:not(:hover)>td]:border-bs-border-subtle [@media(any-hover:none)]:[&:first-of-type>td]:border-bs-border-subtle",
              expansion &&
                (rowSelected
                  ? "[@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)]:bg-layer-selected-hover [@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)>td]:border-bs-layer-selected-hover [@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)>td]:border-be-layer-selected-hover"
                  : "[@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)]:bg-layer-hover [@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)>td]:border-bs-layer-hover [@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)>td]:border-be-layer-hover [@media(any-hover:hover)]:[&:has(+tr[data-child-row]:hover)>td]:text-text-primary"),
              rowSelected
                ? "bg-layer-selected [@media(any-hover:hover)]:hover:bg-layer-selected-hover"
                : highlighted.has(row.id)
                  ? "bg-layer-hover text-text-primary [@media(any-hover:hover)]:hover:bg-layer-hover"
                  : zebra && visibleIndex % ZEBRA_PERIOD === ZEBRA_ODD
                    ? "bg-layer-accent [@media(any-hover:hover)]:hover:bg-layer-hover"
                    : "[@media(any-hover:hover)]:hover:bg-layer-hover",
              typeof rowClass === "function"
                ? rowClass({
                    row,
                    rowIndex,
                    selected: rowSelected,
                    expanded: rowExpanded,
                  })
                : rowClass,
            ]}
          >
            {#if expansion}<td
                data-row-expansion
                class={[
                  cellBase,
                  cellState,
                  "relative inline-08 min-inline-08 p-0",
                ]}
                >{#if !noExpand.has(row.id)}<button
                    type="button"
                    class={expandButton}
                    aria-expanded={rowExpanded}
                    aria-controls={`${id}-expanded-${row.id}`}
                    aria-label={rowExpanded
                      ? "Collapse current row"
                      : "Expand current row"}
                    onclick={() => toggleExpansion(row)}
                    >{#if expandIcon}{@render expandIcon({
                        expanded: rowExpanded,
                        row,
                        props: {
                          "aria-hidden": "true",
                          class: expandIconClass(rowExpanded),
                        },
                      })}{:else}<ChevronRight
                        size={16}
                        class={expandIconClass(rowExpanded)}
                        aria-hidden="true"
                      />{/if}</button
                  >{/if}</td
              >{/if}
            {#if selection}<td
                data-row-selection
                class={[cellBase, cellState, selectionCell]}
                ><div class={controlSize}>
                  {#if radio && !excluded.has(row.id)}<RadioButton
                      id={`${id}-${row.id}`}
                      name={inputName}
                      value={String(row.id)}
                      checked={rowSelected}
                      disabled={selectionDisabled}
                      hideLabel
                      labelText={rowSelectionLabel(row)}
                      onchange={() => toggleRow(row, true)}
                    />
                  {:else if !excluded.has(row.id)}<Checkbox
                      id={`${id}-${row.id}`}
                      name={inputName}
                      value={row.id}
                      checked={rowSelected}
                      disabled={selectionDisabled}
                      hideLabel
                      noMargin
                      labelText={rowSelectionLabel(row)}
                      inputProps={{
                        onclick: (event) =>
                          toggleRow(
                            row,
                            event.currentTarget.checked,
                            event.shiftKey,
                          ),
                      }}
                    />{/if}
                </div></td
              >{/if}
            {#each visibleHeaders as header, cellIndex (header.key)}
              {@const dataCell = entry.cells[cellIndex]}
              <td
                data-cell-index={cellIndex}
                headers={`${id}-${header.key}`}
                class={[
                  cellBase,
                  cellState,
                  expansion &&
                    selection &&
                    cellIndex === 0 &&
                    !header.cellClass &&
                    "ps-03!",
                  tall && "align-top! py-05",
                  header.cellClass ??
                    (header.empty && header.columnMenu
                      ? "inline-09 p-0"
                      : "px-05"),
                  header.columnAlign === "end" ? "text-end" : "text-start",
                ]}
              >
                {#if cell}{@render cell({
                    row,
                    cell: dataCell,
                    rowIndex,
                    cellIndex,
                    rowSelected,
                    rowExpanded,
                  })}{:else}{String(
                    header.display
                      ? (header.display(dataCell.value, row) ?? "")
                      : (dataCell.value ?? ""),
                  )}{/if}
              </td>
            {/each}
            {#if rowActions}
              <td data-table-row-actions class={[cellBase, cellState, "p-0"]}>
                <div
                  inert={$batchActionsActive}
                  class="flex items-center justify-end"
                >
                  {@render rowActions({
                    row,
                    rowIndex,
                    rowSelected,
                    disabled: $batchActionsActive,
                  })}
                </div>
              </td>
            {/if}
          </tr>
          {#if expansion}<tr
              id={`${id}-expanded-${row.id}`}
              data-child-row
              aria-hidden={!rowExpanded || undefined}
              inert={!rowExpanded}
              hidden={(!rowExpanded &&
                (virtualActive || noExpand.has(row.id))) ||
                (hideMode && !matchedIds.has(row.id))}
              class={!rowExpanded ? "block-0" : undefined}
              >{#if rowExpanded}<td
                  colspan={columns}
                  class={[
                    "border-be border-be-border-subtle bg-layer pe-05 pt-05 pb-06 shadow-[0_1px_var(--cds-border-subtle)] [@media(any-hover:hover)]:[[data-table-expanded]:hover+tr>&]:bg-layer-hover [@media(any-hover:hover)]:hover:bg-layer-hover",
                    selection
                      ? "ps-(--cds-data-table-expanded-control-padding)"
                      : "ps-(--cds-data-table-expanded-padding)",
                  ]}
                  ><div>
                    {@render expandedRow?.({ row, rowSelected })}
                  </div></td
                >{:else}
                <!-- 접힌 내용은 만들지 않는다. 빈 셀이 부모 행 사이의 테두리 두께를 유지한다. -->
                <td colspan={columns} class="border-0 p-0 bg-layer-hover"></td>
              {/if}</tr
            >{/if}
        {/each}
        {#if virtualActive && last < scopedRows.length && virtualConfig}<tr
            aria-hidden="true"
            style:height={`${(scopedRows.length - last) * virtualConfig.itemHeight}px`}
            ><td colspan={columns} class="border-0 p-0"></td></tr
          >{/if}
      </tbody>
      {#if footerCell}<tfoot class="type-body-compact-01 bg-layer"
          ><tr class={sizes}
            >{#if expansion}<td aria-hidden="true"></td>{/if}{#if selection}<td
                aria-hidden="true"
              ></td>{/if}{#each visibleHeaders as header, index (header.key)}<td
                class={["px-05", header.columnAlign === "end" && "text-end"]}
                >{@render footerCell({ header, index })}</td
              >{/each}{#if rowActions}<td aria-hidden="true"></td>{/if}</tr
          ></tfoot
        >{/if}
    </table>
  </div>
</div>
