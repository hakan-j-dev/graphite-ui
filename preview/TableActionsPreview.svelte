<script lang="ts">
  import {
    DataTable,
    Toolbar,
    ToolbarSearch,
    ToolbarContent,
    ToolbarBatchActions,
    Button,
    OverflowMenu,
    OverflowMenuItem,
    Pagination,
  } from "graphite-ui";
  import Filter from "carbon-icons-svelte/lib/Filter.svelte";
  import FilterEdit from "carbon-icons-svelte/lib/FilterEdit.svelte";
  import Edit from "carbon-icons-svelte/lib/Edit.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import Settings from "carbon-icons-svelte/lib/Settings.svelte";
  const customSortLabel = new URLSearchParams(window.location.search).has(
    "custom-sort",
  );
  const rows = [
    { id: "a", name: "다람", group: "서부", count: 10 },
    { id: "b", name: "나무", group: "동부", count: 2 },
    { id: "c", name: "가람", group: "동부", count: 5 },
    { id: "d", name: "라온", group: "서부", count: 12 },
  ];
  let group = $state("");
  let query = $state<string | number | null>("");
  let page = $state(1);
  let pageSize = $state(2);
  let result = $state("");
  let selected = $state<readonly string[]>([]);
  const filtered = $derived(
    rows.filter(
      (row) =>
        (!group || row.group === group) &&
        row.name.includes(String(query ?? "").trim()),
    ),
  );
  function setGroup(next: string) {
    group = next;
    page = 1;
    selected = [];
  }
</script>

{#snippet groupFilter()}
  <OverflowMenu
    size="sm"
    icon={group ? FilterEdit : Filter}
    aria-label={group ? "그룹 필터, " + group : "그룹 필터"}
    portalMenu
    flipped
  >
    {#each ["", "동부", "서부"] as option (option)}
      <OverflowMenuItem
        text={option || "필터 해제"}
        onclick={() => setGroup(option)}
      />
    {/each}
  </OverflowMenu>
{/snippet}

<DataTable
  title="목록"
  description="그룹별 수량"
  rows={filtered}
  headers={[
    { key: "name", value: "이름" },
    { key: "group", value: "그룹", actions: groupFilter },
    { key: "count", value: "수량", sortAlways: true },
  ]}
  batchSelection
  batchExpansion
  bind:selectedRowIds={selected}
  {page}
  {pageSize}
  sortable
  tableHeaderTranslateWithId={customSortLabel
    ? (id) => (id === "columnSortAscending" ? "오름차순 정렬" : "내림차순 정렬")
    : undefined}
  tableHeaderClearSortLabel={customSortLabel ? "정렬 해제" : undefined}
  rowActionsLabel="행 작업"
  rowSelectionLabel={(row) => row.name + " 선택"}
  onclickrow={({ detail }) => (result = detail.row.name + " 행")}
>
  <Toolbar>
    <ToolbarBatchActions formatTotalSelected={(count) => count + "개 선택"}>
      {#snippet cancel()}취소{/snippet}
      <Button
        layout="inline"
        onclick={() => (result = selected.length + "개 내보내기")}
        >내보내기</Button
      >
    </ToolbarBatchActions>
    <ToolbarContent>
      <ToolbarSearch
        labelText="이름 검색"
        placeholder="이름 검색"
        hideLabel
        bind:value={query}
        oninput={() => (page = 1)}
        onclear={() => (page = 1)}
      />
      <OverflowMenu
        icon={Settings}
        aria-label="표 설정"
        flipped
        portalMenu
        size="xl"
      >
        <OverflowMenuItem text="그룹 필터 해제" onclick={() => setGroup("")} />
      </OverflowMenu>
      <Button layout="inline" icon={Add} onclick={() => (result = "추가")}
        >추가</Button
      >
    </ToolbarContent>
  </Toolbar>
  {#snippet rowActions({ row, disabled })}
    <Button
      layout="inline"
      kind="ghost"
      size="small"
      icon={Edit}
      iconDescription={row.name + " 편집"}
      {disabled}
      onclick={() => (result = row.name + " 편집")}
    />
    <OverflowMenu
      size="sm"
      aria-label={row.name + " 더보기"}
      flipped
      portalMenu
      {disabled}
    >
      <OverflowMenuItem
        text="내보내기"
        onclick={() => (result = row.name + " 내보내기")}
      />
    </OverflowMenu>
  {/snippet}
  {#snippet expandedRow({ row })}{row.name} 상세{/snippet}
</DataTable>
{#if !filtered.length}<p role="status">검색 결과가 없습니다.</p>{/if}
<Pagination
  bind:page
  bind:pageSize
  pageSizes={[2, 4]}
  totalItems={filtered.length}
  forwardText="다음 페이지"
  backwardText="이전 페이지"
/>
<output data-testid="action-result">{result}</output>
