<script lang="ts">
  import Pagination from "graphite-ui/Pagination.svelte";
  import PaginationNav from "graphite-ui/PaginationNav.svelte";
  import PaginationSkeleton from "graphite-ui/PaginationSkeleton.svelte";
  import DataTable from "graphite-ui/DataTable.svelte";
  import type {
    PaginationChange,
    PaginationSize,
    PaginationNavSize,
  } from "graphite-ui/pagination.js";
  type Scenario = {
    kind?: "main" | "nav" | "skeleton";
    page?: number;
    pageSize?: number;
    totalItems?: number;
    total?: number;
    shown?: number;
    loop?: boolean;
    size?: PaginationSize;
    disabled?: boolean;
    pageWindow?: number;
    pageInputDisabled?: boolean;
    pageSizeInputDisabled?: boolean;
    simple?: boolean;
    pagesUnknown?: boolean;
    dynamicPageSizes?: boolean;
    pageSizes?: number[];
    forwardButtonDisabled?: boolean;
    backButtonDisabled?: boolean;
    customPageSelect?: boolean;
    composeTable?: boolean;
    longText?: boolean;
  };
  const encoded = new URLSearchParams(window.location.search).get(
    "paginationCase",
  );
  const initial: Scenario = encoded ? JSON.parse(encoded) : {};
  let kind = $state<NonNullable<Scenario["kind"]>>(initial.kind ?? "main");
  let page = $state(initial.page ?? 1),
    pageSize = $state(initial.pageSize ?? 10);
  let totalItems = $state(initial.totalItems ?? 102),
    total = $state(initial.total ?? 20);
  let shown = $state(initial.shown ?? 5),
    pageWindow = $state(initial.pageWindow ?? 1000);
  let size = $state<PaginationSize>(initial.size ?? "md"),
    navSize = $state<PaginationNavSize>(
      initial.size === "sm" || initial.size === "md" || initial.size === "lg"
        ? initial.size
        : "md",
    );
  let pageSizes = $state(initial.pageSizes ?? [10, 15, 20]);
  let loop = $state(initial.loop ?? false),
    disabled = $state(initial.disabled ?? false);
  let simple = $state(initial.simple ?? false),
    pagesUnknown = $state(initial.pagesUnknown ?? false);
  let pageInputDisabled = $state(initial.pageInputDisabled ?? false),
    pageSizeInputDisabled = $state(initial.pageSizeInputDisabled ?? false);
  let dynamicPageSizes = $state(initial.dynamicPageSizes ?? false),
    customPageSelect = $state(initial.customPageSelect ?? false);
  let composeTable = $state(initial.composeTable ?? false),
    mounted = $state(true),
    generation = $state(0);
  let overrideForward = $state(
    initial.forwardButtonDisabled === undefined
      ? "auto"
      : String(initial.forwardButtonDisabled),
  );
  let overrideBack = $state(
    initial.backButtonDisabled === undefined
      ? "auto"
      : String(initial.backButtonDisabled),
  );
  let tooltipPosition = $state<
    "top" | "right" | "bottom" | "left" | "inside" | "outside"
  >("bottom");
  const bool = (value: string) =>
    value === "auto" ? undefined : value === "true";
  let events = $state<
    Array<{
      type: string;
      detail: PaginationChange;
      page: number;
      pageSize: number;
    }>
  >([]);
  let nativeClicks = $state(0);
  let longText = $state(initial.longText ?? false);
  let mainTooltipPosition = $state<"top" | "right" | "bottom" | "left">("top");
  function record(event: CustomEvent<PaginationChange>) {
    events = [
      ...events,
      { type: event.type, detail: event.detail, page, pageSize },
    ];
  }
  const rows = Array.from({ length: 102 }, (_, index) => ({
    id: String(index + 1),
    name: "항목 " + (index + 1),
  }));
  const headers = [{ key: "name", value: "이름" }];
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">Pagination 전체 계약</h2>
  <div class="flex flex-wrap items-center" data-form-spacing="compact">
    <label
      >변형<select aria-label="페이지 변형" bind:value={kind}
        ><option value="main">Pagination</option><option value="nav"
          >PaginationNav</option
        ><option value="skeleton">Skeleton</option></select
      ></label
    >
    <label
      >현재 쪽<input
        aria-label="현재 쪽"
        type="number"
        bind:value={page}
      /></label
    >
    <label
      >현재 크기<input
        aria-label="현재 크기"
        type="number"
        bind:value={pageSize}
      /></label
    >
    <label
      >전체 항목<input
        aria-label="전체 항목"
        type="number"
        bind:value={totalItems}
      /></label
    >
    <label
      >전체 쪽<input
        aria-label="전체 쪽"
        type="number"
        bind:value={total}
      /></label
    >
    <label
      >표시 쪽 수<input
        aria-label="표시 쪽 수"
        type="number"
        bind:value={shown}
      /></label
    >
    <label
      >선택 창 크기<input
        aria-label="선택 창 크기"
        type="number"
        bind:value={pageWindow}
      /></label
    >
    <label
      >크기<select aria-label="페이지 크기" bind:value={size}
        >{#each ["xs", "sm", "md", "lg"] as value (value)}<option {value}
            >{value}</option
          >{/each}</select
      ></label
    >
    <label
      >Nav 크기<select aria-label="Nav 크기" bind:value={navSize}
        >{#each ["sm", "md", "lg"] as value (value)}<option {value}
            >{value}</option
          >{/each}</select
      ></label
    >
    <label
      >도구팁<select aria-label="Nav 도구팁" bind:value={tooltipPosition}
        >{#each ["top", "right", "bottom", "left", "inside", "outside"] as value (value)}<option
            {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label><input type="checkbox" bind:checked={disabled} />전체 비활성</label>
    <label><input type="checkbox" bind:checked={loop} />순환</label>
    <label><input type="checkbox" bind:checked={simple} />간단 표시</label>
    <label
      ><input type="checkbox" bind:checked={pagesUnknown} />전체 쪽 미확인</label
    >
    <label
      ><input type="checkbox" bind:checked={pageInputDisabled} />쪽 선택 숨김</label
    >
    <label
      ><input type="checkbox" bind:checked={pageSizeInputDisabled} />크기 선택
      숨김</label
    >
    <label
      ><input type="checkbox" bind:checked={dynamicPageSizes} />동적 크기 목록</label
    >
    <label
      ><input type="checkbox" bind:checked={customPageSelect} />사용자 쪽 선택</label
    >
    <label><input type="checkbox" bind:checked={longText} />긴 번역 문구</label>
    <label
      >Main 도구팁<select
        aria-label="Main 도구팁"
        bind:value={mainTooltipPosition}
        >{#each ["top", "right", "bottom", "left"] as value (value)}<option
            {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label
      ><input type="checkbox" bind:checked={composeTable} />공용 표 조합</label
    >
    <label
      >이전 수동 상태<select
        aria-label="이전 수동 상태"
        bind:value={overrideBack}
        ><option value="auto">자동</option><option value="true">비활성</option
        ><option value="false">활성</option></select
      ></label
    >
    <label
      >다음 수동 상태<select
        aria-label="다음 수동 상태"
        bind:value={overrideForward}
        ><option value="auto">자동</option><option value="true">비활성</option
        ><option value="false">활성</option></select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-05" data-control-layout="inline">
    <button
      type="button"
      onclick={() => {
        page = 3;
      }}>외부 쪽 변경</button
    >
    <button
      type="button"
      onclick={() => {
        page = 999;
      }}>범위 밖 쪽</button
    >
    <button
      type="button"
      onclick={() => {
        totalItems = 9;
      }}>전체 항목 줄이기</button
    >
    <button
      type="button"
      onclick={() => {
        total = 3;
      }}>전체 쪽 줄이기</button
    >
    <button
      type="button"
      onclick={() => {
        pageSizes = [5, 10, 20];
      }}>크기 배열 교체</button
    >
    <button
      type="button"
      onclick={() => {
        pageSizes = pageSizes.filter((value) => value !== pageSize);
        if (!pageSizes.length) pageSizes = [5];
      }}>선택 크기 제거</button
    >
    <button
      type="button"
      data-testid="pagination-unmount"
      onclick={() => {
        mounted = false;
      }}>부품 제거</button
    >
    <button
      type="button"
      onclick={() => {
        mounted = true;
        generation++;
      }}>부품 다시 생성</button
    >
    <button
      type="button"
      onclick={() => {
        events = [];
        nativeClicks = 0;
      }}>이벤트 지우기</button
    >
  </div>
  <output data-testid="pagination-state" class="block wrap-anywhere"
    >{JSON.stringify({
      kind,
      page,
      pageSize,
      totalItems,
      total,
      shown,
      pageSizes,
      events,
      nativeClicks,
    })}</output
  >
  <div
    data-testid="pagination-frame"
    class="min-inline-0 max-inline-full overflow-x-auto"
  >
    {#if mounted}{#key generation}
        {#if kind === "main"}
          {#if composeTable}<DataTable
              {headers}
              {rows}
              {page}
              {pageSize}
              data-testid="pagination-table"
            />{/if}
          <Pagination
            bind:page
            bind:pageSize
            {totalItems}
            {pageWindow}
            {disabled}
            {simple}
            {pagesUnknown}
            {pageInputDisabled}
            {pageSizeInputDisabled}
            {dynamicPageSizes}
            {pageSizes}
            {size}
            forwardTextTooltipPosition={mainTooltipPosition}
            backwardTextTooltipPosition={mainTooltipPosition}
            itemsPerPageText={longText
              ? "한 화면에서 확인할 수량을 선택하세요:"
              : undefined}
            itemRangeText={longText
              ? (min, max, total) =>
                  `전체 ${total}개 항목 가운데 ${min}번째부터 ${max}번째까지 표시하고 있습니다`
              : undefined}
            pageRangeText={longText
              ? (_current, total) => `전체 ${total}쪽 가운데 현재 선택한 쪽`
              : undefined}
            id="preview-pagination"
            data-testid="pagination-instance"
            data-native="pagination"
            title="페이지 조작"
            forwardButtonDisabled={bool(overrideForward)}
            backButtonDisabled={bool(overrideBack)}
            pageSelect={customPageSelect ? customControl : undefined}
            onchange={record}
            onupdate={record}
            onnextclick={record}
            onpreviousclick={record}
            onclick={() => nativeClicks++}
          />
        {:else if kind === "nav"}
          <PaginationNav
            bind:page
            {total}
            {shown}
            {loop}
            size={navSize}
            {tooltipPosition}
            data-testid="pagination-instance"
            data-native="pagination-nav"
            title="쪽 목록"
            onchange={record}
            onnextclick={record}
            onpreviousclick={record}
            onclick={() => nativeClicks++}
          />
        {:else}<PaginationSkeleton
            {size}
            data-testid="pagination-instance"
            data-native="pagination-skeleton"
            onclick={() => nativeClicks++}
          />{/if}
      {/key}{/if}
  </div>
  <button type="button" data-testid="pagination-after">페이지 다음 조작</button>
</section>

{#snippet customControl({
  currentPage,
  totalPages,
  currentPageSize,
  selectLabelText,
}: import("graphite-ui/pagination.js").PaginationPageSelect)}
  <label for="pagination-custom-page" class="sr-only">{selectLabelText}</label>
  <input
    id="pagination-custom-page"
    data-testid="pagination-custom-page"
    type="number"
    min="1"
    max={totalPages}
    value={currentPage}
    {disabled}
    aria-describedby="pagination-custom-size"
    onchange={(event) => {
      page = Number(event.currentTarget.value);
    }}
  />
  <span id="pagination-custom-size" class="sr-only"
    >한 쪽 {currentPageSize}개</span
  >
{/snippet}
