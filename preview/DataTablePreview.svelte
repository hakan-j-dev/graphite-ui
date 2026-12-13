<script lang="ts">
  import OverflowMenu from "graphite-ui/OverflowMenu.svelte";
  import OverflowMenuItem from "graphite-ui/OverflowMenuItem.svelte";
  import DataTableContextActions from "./DataTableContextActions.svelte";
  import DataTable from "graphite-ui/DataTable.svelte";
  import Toolbar from "graphite-ui/Toolbar.svelte";
  import ToolbarColumnVisibility from "graphite-ui/ToolbarColumnVisibility.svelte";
  import ToolbarDensity from "graphite-ui/ToolbarDensity.svelte";
  import ToolbarMenu from "graphite-ui/ToolbarMenu.svelte";
  import ToolbarMenuItem from "graphite-ui/ToolbarMenuItem.svelte";
  import ToolbarContent from "graphite-ui/ToolbarContent.svelte";
  import ToolbarSearch from "graphite-ui/ToolbarSearch.svelte";
  import ToolbarBatchActions from "graphite-ui/ToolbarBatchActions.svelte";
  import DataTableSkeleton from "graphite-ui/DataTableSkeleton.svelte";
  import TableContainer from "graphite-ui/TableContainer.svelte";
  import Table from "graphite-ui/Table.svelte";
  import TableHead from "graphite-ui/TableHead.svelte";
  import TableBody from "graphite-ui/TableBody.svelte";
  import TableFoot from "graphite-ui/TableFoot.svelte";
  import TableHeader from "graphite-ui/TableHeader.svelte";
  import TableRow from "graphite-ui/TableRow.svelte";
  import TableCell from "graphite-ui/TableCell.svelte";
  import type { DataTableHeader } from "graphite-ui/data-table.js";
  import type { DataTableDirection } from "graphite-ui/data-table.js";
  import type { DataTableSize } from "graphite-ui/data-table.js";
  type Row = {
    id: string;
    name: string;
    contact: { company: string };
    count: number;
  };
  let rewriteExpansion = $state(false);
  let booleanSelected = $state<readonly boolean[]>([]);
  let contextCellEvents = $state(0);
  let contextRowEvents = $state(0);
  let contextHeaderEvents = $state(0);
  let contextEvents = $state<string[]>([]);
  let contextCellMeta = $state("");
  const booleanRows = [{ id: true, text: "원래 입력" }];
  let rows = $state<Row[]>([
    { id: "a", name: "다람", contact: { company: "바른" }, count: 10 },
    { id: "b", name: "나무", contact: { company: "도시락" }, count: 2 },
    { id: "c", name: "가을", contact: { company: "바른" }, count: 3 },
    { id: "d", name: "잠금", contact: { company: "다른" }, count: 0 },
  ]);
  let headers = $state<DataTableHeader<Row>[]>([
    { key: "name", value: "이름", width: "40%" },
    { key: "contact.company", value: "회사" },
    { key: "count", value: "수량", columnAlign: "end" },
  ]);
  let selected = $state<readonly string[]>([]);
  let expanded = $state<readonly string[]>([]);
  let radioSelected = $state<readonly string[]>([]);
  let sortKey = $state<string | null>(null);
  let sortDirection = $state<DataTableDirection>("none");
  let filter = $state<string | number | null>("");
  let events = $state<string[]>([]);
  let cancelSort = $state(false);
  let filterMode = $state<"remove" | "hide">("remove");
  let paged = $state(false);
  let page = $state(1);
  let density = $state<DataTableSize>();
  let settings = $state("");
  let menuActions = $state(0);
  let refreshable = $state<{
    refreshRow: (id: string) => void;
    refreshCells: () => void;
  }>();
  const rawRows = $state.raw([{ id: "raw", count: 1 }]);
  let virtual = $state(false);
  let sticky = $state(true);
  let scrollEvents = $state(0);
  const virtualRows = Array.from({ length: 500 }, (_, index) => ({
    id: `v${index}`,
    name: `항목 ${index}`,
    count: index,
  }));
  const sizes: DataTableSize[] = [
    "compact",
    "short",
    "md",
    "medium",
    "lg",
    "tall",
  ];
  const control =
    "border border-border-strong bg-layer px-05 py-03 text-text-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-focus";
</script>

<div data-form-spacing="contained" class="min-inline-0">
  <div class="flex flex-wrap items-center gap-03">
    <button
      class={control}
      onclick={() => {
        selected = [];
        expanded = [];
        sortKey = null;
        sortDirection = "none";
        filter = "";
        events = [];
      }}>표 초기화</button
    >
    <button
      class={control}
      onclick={() => {
        headers = headers.map((header) =>
          header.key === "contact.company"
            ? { ...header, columnHidden: !header.columnHidden }
            : header,
        );
      }}>회사 열 표시 전환</button
    >
    <button
      class={control}
      onclick={() => (filterMode = filterMode === "hide" ? "remove" : "hide")}
      >필터 방식 {filterMode}</button
    >
    <button
      class={control}
      onclick={() => {
        paged = !paged;
        page = 1;
      }}>쪽 나누기 {String(paged)}</button
    >
    <button class={control} onclick={() => (page = page === 1 ? 2 : 1)}
      >다음 쪽 {page}</button
    >
    <div data-form-spacing="compact">
      <label><input type="checkbox" bind:checked={cancelSort} />정렬 취소</label
      >
      <label
        ><input type="checkbox" bind:checked={rewriteExpansion} />확장 콜백에서
        바꾸기</label
      >
    </div>
  </div>
  <div data-testid="data-table-main" class="min-inline-0 overflow-x-auto">
    <DataTable
      {headers}
      {rows}
      title="표 원본 계약"
      description="정렬·선택·확장·검색"
      size={density}
      sortable
      batchSelection
      batchExpansion
      bind:selectedRowIds={selected}
      bind:expandedRowIds={expanded}
      bind:sortKey
      bind:sortDirection
      nonSelectableRowIds={["d"]}
      nonExpandableRowIds={["d"]}
      highlightedRowIds={["b"]}
      zebra
      fixedLayout
      {filterMode}
      pageSize={paged ? 2 : 0}
      {page}
      onsort={(event) => {
        events = [
          ...events,
          `sort:${event.detail.key}:${event.detail.direction}:${event.type}`,
        ];
        if (cancelSort) event.preventDefault();
      }}
      onclickrowselect={(event) =>
        (events = [
          ...events,
          `select:${event.detail.row.id}:${event.detail.selected}`,
        ])}
      onclickrowexpand={(event) => {
        events = [
          ...events,
          `expand:${event.detail.row.id}:${event.detail.expanded}:${JSON.stringify(expanded)}`,
        ];
        if (rewriteExpansion) expanded = ["b"];
      }}
      onclickheaderexpand={(event) => {
        events = [
          ...events,
          `expand-header:${event.detail.expanded}:${JSON.stringify(expanded)}`,
        ];
        if (rewriteExpansion) expanded = [];
      }}
    >
      <Toolbar
        ><ToolbarBatchActions
          formatTotalSelected={(count) => `${count}개 선택됨`}
        /><ToolbarContent>
          <ToolbarDensity bind:size={density} />
          <ToolbarColumnVisibility
            bind:headers
            onchange={(event) =>
              (settings = JSON.stringify(event.detail.settings))}
          />
          <ToolbarMenu iconDescription="표 작업" aria-label="표 작업"
            ><ToolbarMenuItem
              text="작업 실행"
              onclick={() => (menuActions += 1)}
            /></ToolbarMenu
          >
          <ToolbarSearch
            bind:value={filter}
            persistent
            shouldFilterRows
            labelText="표 검색"
            hideLabel
            placeholder="표 검색"
          /></ToolbarContent
        ></Toolbar
      >
      {#snippet expandedRow({ row })}<a href={`#${row.id}`}
          >{row.name} 확장 내용</a
        >{/snippet}
      {#snippet footerCell({ index })}{#if index === 0}합계{/if}{/snippet}
    </DataTable>
  </div>
  <output data-testid="data-table-settings">{settings}</output>
  <output data-testid="data-table-menu-actions">{menuActions}</output>
  <output data-testid="data-table-selection">{JSON.stringify(selected)}</output>
  <output data-testid="data-table-expanded">{JSON.stringify(expanded)}</output>
  <output data-testid="data-table-events">{events.join(" | ")}</output>
  <section data-testid="data-table-radio">
    <DataTable
      headers={[{ key: "name", value: "단일 선택" }]}
      {rows}
      radio
      allowDeselect
      bind:selectedRowIds={radioSelected}
      tableProps={{ "aria-label": "라디오 표" }}
      >{#snippet cell({ cell, rowIndex, cellIndex, rowSelected })}<span
          data-slot-row={rowIndex}
          data-slot-cell={cellIndex}
          data-slot-selected={rowSelected}>{String(cell.value ?? "")}</span
        >{/snippet}</DataTable
    >
  </section>
  <output data-testid="data-table-radio-selection"
    >{JSON.stringify(radioSelected)}</output
  >

  <div class="flex flex-wrap gap-03">
    <button class={control} onclick={() => (virtual = !virtual)}
      >가상화 {String(virtual)}</button
    ><button class={control} onclick={() => (sticky = !sticky)}
      >고정 머리글 {String(sticky)}</button
    >
  </div>
  <section data-testid="data-table-virtual">
    <DataTable
      headers={[
        { key: "name", value: "큰 표" },
        { key: "count", value: "번호" },
      ]}
      rows={virtualRows}
      virtualize={virtual
        ? { threshold: 20, containerHeight: 240, itemHeight: 48 }
        : false}
      stickyHeader={sticky}
      stickyHeaderMaxHeight={240}
      onscrollend={() => (scrollEvents += 1)}
      tableProps={{ "aria-label": "가상 표" }}
    />
  </section>
  <output data-testid="data-table-scroll-events">{scrollEvents}</output>
  {#each sizes as size (size)}<section data-testid={`data-table-size-${size}`}>
      <DataTable
        {size}
        headers={[{ key: "name", value: size }]}
        rows={[rows[0]]}
        tableProps={{ "aria-label": `${size} 표` }}
      />
    </section>{/each}
  <section data-testid="data-table-standalone">
    <TableContainer title="조합 표" description="하위 부품 연결"
      ><Table stickyHeader
        ><TableHead
          ><TableRow><TableHeader>제목</TableHeader></TableRow></TableHead
        ><TableBody><TableRow><TableCell>본문</TableCell></TableRow></TableBody
        ><TableFoot><TableRow><TableCell>끝</TableCell></TableRow></TableFoot
        ></Table
      ></TableContainer
    >
  </section>
  <DataTableSkeleton rows={2} columns={3} />
</div>

<section data-testid="data-table-refresh" data-form-spacing="compact">
  <button
    class={control}
    onclick={() => {
      rawRows[0].count += 1;
      refreshable?.refreshRow("raw");
    }}>행 다시 계산</button
  >
  <button
    class={control}
    onclick={() => {
      rawRows[0].count += 1;
      refreshable?.refreshCells();
    }}>셀 다시 계산</button
  >
  <DataTable
    headers={[{ key: "count", value: "수량" }]}
    rows={rawRows}
    bind:this={refreshable}
    tableProps={{ "aria-label": "직접 갱신 표" }}
  />
</section>

<section data-testid="data-table-context" data-form-spacing="contained">
  <DataTable
    rows={booleanRows}
    headers={[
      { key: "empty", empty: true, columnMenu: true },
      {
        key: "text",
        value: "입력 셀",
        empty: false,
        columnMenu: true,
        columnAlign: "end",
      },
    ]}
    batchSelection
    bind:selectedRowIds={booleanSelected}
    tableProps={{ "aria-label": "문맥과 셀 계약 표" }}
    onclickcell={(event) => {
      contextCellEvents += 1;
      contextEvents = [...contextEvents, "cell"];
      contextCellMeta = JSON.stringify({
        empty: event.detail.cell.empty,
        columnMenu: event.detail.cell.columnMenu,
        columnAlign: event.detail.cell.columnAlign,
      });
    }}
    onclickrow={() => {
      contextRowEvents += 1;
      contextEvents = [...contextEvents, "row"];
    }}
    onclickheader={() => (contextHeaderEvents += 1)}
  >
    <DataTableContextActions />
    {#snippet cell({ row, cell })}{#if cell.key === "text"}<label
          for={`context-input-${String(row.id)}`}>문맥 입력 레이블</label
        ><input
          id={`context-input-${String(row.id)}`}
          aria-label={`문맥 입력 ${String(row.id)}`}
          value={String(cell.value ?? "")}
          class="bg-field text-text-primary border border-border-strong px-03 py-02"
        /><span
          data-slot-metadata={JSON.stringify({
            empty: cell.empty,
            columnMenu: cell.columnMenu,
            columnAlign: cell.columnAlign,
          })}
        ></span>{:else}<OverflowMenu aria-label="행 메뉴"
          ><OverflowMenuItem text="행 작업" /></OverflowMenu
        >{/if}{/snippet}
  </DataTable>
  <output data-testid="data-table-context-selected"
    >{JSON.stringify(booleanSelected)}</output
  >
  <output data-testid="data-table-context-events"
    >{JSON.stringify({
      cell: contextCellEvents,
      row: contextRowEvents,
      header: contextHeaderEvents,
      events: contextEvents,
    })}</output
  >
  <output data-testid="data-table-context-meta">{contextCellMeta}</output>
</section>
