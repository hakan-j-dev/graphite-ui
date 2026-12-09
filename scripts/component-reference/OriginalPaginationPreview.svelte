<script lang="ts">
  import Pagination from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Pagination/Pagination.svelte";
  import PaginationNav from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/PaginationNav/PaginationNav.svelte";
  import PaginationSkeleton from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Pagination/PaginationSkeleton.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  const encoded = new URLSearchParams(window.location.search).get(
    "paginationCase",
  );
  const initial: Record<string, unknown> = encoded ? JSON.parse(encoded) : {};
  const kind = initial.kind ?? "main";
  const custom = initial.customPageSelect === true;
  const controlProps = Object.fromEntries(
    Object.entries(initial).filter(
      ([key]) =>
        !["kind", "customPageSelect", "composeTable"].includes(key) &&
        !(kind === "nav" && key === "size"),
    ),
  );
  let page = $state(Number(initial.page ?? 1)),
    pageSize = $state(Number(initial.pageSize ?? 10));
  let totalItems = $state(Number(initial.totalItems ?? 102)),
    total = $state(Number(initial.total ?? 20));
  let pageSizes = $state<number[]>(
    Array.isArray(initial.pageSizes) ? initial.pageSizes : [10, 15, 20],
  );
  const shown = Number(initial.shown ?? 5);
  let events = $state<
    Array<{ type: string; detail: unknown; page: number; pageSize: number }>
  >([]);
  function record(event: CustomEvent) {
    events = [
      ...events,
      { type: event.type, detail: event.detail, page, pageSize },
    ];
  }
</script>

<!-- 고정 Svelte의 viewport 전환과 실제 조작을 앱 CSS와 구분해 대조한다. -->
<section class="type-sans" data-form-spacing="compact">
  <h2 class="type-heading-02">고정 Svelte Pagination 비교</h2>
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
      onclick={() => {
        events = [];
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
    })}</output
  >
  <div
    data-testid="pagination-frame"
    class="min-inline-0 max-inline-full overflow-x-auto"
  >
    {#if kind === "main"}
      {#if custom}<Pagination
          {...controlProps}
          bind:page
          bind:pageSize
          {totalItems}
          {pageSizes}
          id="preview-pagination"
          data-testid="pagination-instance"
          on:change={record}
          on:update={record}
          on:click:button--next={record}
          on:click:button--previous={record}
        >
          <svelte:fragment
            slot="pageSelect"
            let:currentPage
            let:totalPages
            let:currentPageSize
            let:selectLabelText
          >
            <label for="pagination-custom-page">{selectLabelText}</label><input
              id="pagination-custom-page"
              type="number"
              value={currentPage}
              min="1"
              max={totalPages}
              onchange={(event) => {
                page = Number(event.currentTarget.value);
              }}
            /><span>한 쪽 {currentPageSize}개</span>
          </svelte:fragment>
        </Pagination>
      {:else}<Pagination
          {...controlProps}
          bind:page
          bind:pageSize
          {totalItems}
          {pageSizes}
          id="preview-pagination"
          data-testid="pagination-instance"
          on:change={record}
          on:update={record}
          on:click:button--next={record}
          on:click:button--previous={record}
        />{/if}
    {:else if kind === "nav"}<PaginationNav
        {...controlProps}
        bind:page
        {total}
        {shown}
        data-testid="pagination-instance"
        on:change={record}
        on:click:button--next={record}
        on:click:button--previous={record}
      />
    {:else}<PaginationSkeleton
        {...controlProps}
        data-testid="pagination-instance"
      />{/if}
  </div>
  <button type="button" data-testid="pagination-after">페이지 다음 조작</button>
</section>
