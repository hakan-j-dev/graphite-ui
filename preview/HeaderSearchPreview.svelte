<script lang="ts">
  import HeaderSearch from "graphite-ui/HeaderSearch.svelte";
  import SearchMenuGroup from "graphite-ui/SearchMenuGroup.svelte";
  import SearchMenuItem from "graphite-ui/SearchMenuItem.svelte";
  import FloatingPortal from "graphite-ui/FloatingPortal.svelte";
  import Star from "carbon-icons-svelte/lib/Star.svelte";
  import Launch from "carbon-icons-svelte/lib/Launch.svelte";
  import type { HeaderSearchResult } from "graphite-ui/header-search.js";
  let value = $state(""),
    active = $state(false),
    selectedResultIndex = $state(0),
    ref: HTMLInputElement | null = $state(null);
  let richValue = $state(""),
    richActive = $state(false),
    richRef: HTMLInputElement | null = $state(null);
  let events = $state<{ type: string; detail: unknown }[]>([]),
    nativeEvents = $state<string[]>([]);
  function record(type: string, detail: unknown = null) {
    events = [...events, { type, detail }];
  }
  let size = $state<"sm" | "lg" | "xl">("sm"),
    delay = $state(0),
    loading = $state(false),
    skeletonCount = $state(4),
    selectAll = $state(false),
    customResult = $state(false),
    customLoading = $state(false),
    shouldFilter = $state(true),
    groupFilter = $state<"inherit" | "true" | "false">("inherit"),
    itemFilter = $state<"inherit" | "true" | "false">("inherit"),
    divider = $state(true),
    persistent = $state(true),
    customMatch = $state(false),
    showItems = $state(true),
    showFooter = $state(true),
    disabledItem = $state(true),
    mounted = $state(true),
    useGroups = $state(true),
    customSlot = $state(false);
  let items = $state([
    { id: "rich-alpha", text: "Alpha & <one>", value: "alpha" },
    { id: "rich-beta", text: "Beta release", value: "beta" },
    { id: "rich-gamma", text: "Gamma item", value: "gamma" },
  ]);
  const results: HeaderSearchResult[] = [
    {
      id: "one",
      href: "#one",
      text: "Alpha result",
      description: "DESCRIPTION",
    },
    { id: 0, href: "#two", text: "Beta result" },
    { id: "three", href: "#three", text: "Gamma result" },
  ];
  let emptyResults = $state(false),
    formValue = $state("");
  const matchExact = (text: string, query: string) => ({
    matched: !query || text === query,
    indices: !query
      ? []
      : Array.from({ length: query.length }, (_, index) => index),
  });
  let dialog: HTMLDialogElement;
  let portalAnchor: HTMLButtonElement | null = $state(null),
    portalOpen = $state(false);
</script>

<section data-form-spacing="compact" class="min-inline-0">
  <h2 class="type-heading-02">HeaderSearch 전체 계약</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label
      >행 크기<select aria-label="행 크기" bind:value={size}
        ><option>sm</option><option>lg</option><option>xl</option></select
      ></label
    >
    <label
      >검색 지연<select aria-label="검색 지연" bind:value={delay}
        ><option value={0}>0</option><option value={100}>100</option></select
      ></label
    >
    <label><input type="checkbox" bind:checked={selectAll} />전체 선택</label>
    <label
      ><input type="checkbox" bind:checked={customResult} />일반 결과 snippet</label
    >
    <label
      ><input type="checkbox" bind:checked={emptyResults} />일반 결과 비움</label
    >
    <label><input type="checkbox" bind:checked={mounted} />검색 표시</label>
  </div>
  <div class="flex flex-wrap gap-03">
    <button onclick={() => (active = !active)}>일반 외부 열림</button><button
      onclick={() => {
        value = "외부 값";
        selectedResultIndex = 2;
      }}>일반 외부 값</button
    ><button
      onclick={() => {
        events = [];
        nativeEvents = [];
      }}>이벤트 비우기</button
    >
  </div>
  {#if mounted}<form
      data-testid="header-search-form"
      onsubmit={(event) => {
        event.preventDefault();
        record("native-submit");
      }}
      onreset={() => record("native-reset")}
    >
      <div data-testid="basic-frame" class="relative flex bg-background">
        <HeaderSearch
          bind:value
          bind:active
          bind:ref
          bind:selectedResultIndex
          results={emptyResults ? [] : results}
          labelText="일반 헤더 검색"
          name="query"
          placeholder="일반 검색어"
          data-testid="basic-input"
          title="네이티브 입력"
          class="preview-header-input"
          selectTextOnFocus={selectAll}
          debounce={delay}
          onselect={(event) => record("basic-select", event.detail)}
          onclear={() => record("basic-clear")}
          onactive={() => record("basic-active")}
          oninactive={() => record("basic-inactive")}
          onclose={(event) => record("basic-close", event.detail)}
          onsearch={(event) => record("basic-search", event.detail)}
          oninput={(event) =>
            (nativeEvents = [
              ...nativeEvents,
              `input:${event.currentTarget.value}`,
            ])}
          onchange={() => (nativeEvents = [...nativeEvents, "change"])}
          onfocus={() => (nativeEvents = [...nativeEvents, "focus"])}
          onblur={() => (nativeEvents = [...nativeEvents, "blur"])}
          onpaste={() => (nativeEvents = [...nativeEvents, "paste"])}
        >
          {#snippet children({
            result,
            index,
            selected,
          })}{#if customResult}<span
                data-result-index={index}
                data-result-selected={selected}
                >결과 {index}: {result.text}</span
              >{:else}{result.text}{#if result.description}<span
                  class="type-header-search-description lowercase text-text-secondary"
                  >– {result.description}</span
                >{/if}{/if}{/snippet}
        </HeaderSearch>
      </div>
      <button type="reset">네이티브 초기화</button><button
        type="button"
        onclick={() => {
          formValue = JSON.stringify([...new FormData(ref!.form!).entries()]);
        }}>폼 값 확인</button
      >
    </form>{/if}
  <h2 class="type-heading-02">rich menu</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label><input type="checkbox" bind:checked={shouldFilter} />전체 필터</label
    >
    <label><input type="checkbox" bind:checked={loading} />로딩</label>
    <label
      ><input type="checkbox" bind:checked={customLoading} />로딩 snippet</label
    >
    <label
      ><input type="checkbox" bind:checked={showItems} />검색 항목 표시</label
    >
    <label
      ><input type="checkbox" bind:checked={showFooter} />고정 항목 표시</label
    >
    <label
      ><input type="checkbox" bind:checked={persistent} />고정 항목 persistent</label
    >
    <label
      ><input type="checkbox" bind:checked={disabledItem} />Beta 비활성</label
    >
    <label
      ><input type="checkbox" bind:checked={customMatch} />일치 함수 교체</label
    >
    <label
      ><input type="checkbox" bind:checked={customSlot} />항목 snippet</label
    >
    <label><input type="checkbox" bind:checked={useGroups} />그룹 사용</label>
    <label><input type="checkbox" bind:checked={divider} />footer 구분선</label>
    <label
      >그룹 필터<select aria-label="그룹 필터" bind:value={groupFilter}
        ><option>inherit</option><option>true</option><option>false</option
        ></select
      ></label
    >
    <label
      >항목 필터<select aria-label="항목 필터" bind:value={itemFilter}
        ><option>inherit</option><option>true</option><option>false</option
        ></select
      ></label
    >
    <label
      >Skeleton 수<input
        aria-label="Skeleton 수"
        type="number"
        bind:value={skeletonCount}
      /></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <button onclick={() => (richActive = !richActive)}>rich 외부 열림</button
    ><button onclick={() => (richValue = "Alpha")}>rich 외부 값</button><button
      onclick={() =>
        (items = [
          ...items,
          {
            id: `added-${items.length}`,
            text: `추가 항목 ${items.length}`,
            value: `added-${items.length}`,
          },
        ])}>항목 추가</button
    ><button onclick={() => (items = items.slice(1))}>첫 항목 제거</button
    ><button onclick={() => (items = [...items].reverse())}>항목 재정렬</button>
  </div>
  {#snippet options()}{#if showItems}{#each items as item (item.id)}
        {#snippet itemContent({
          query,
          matched,
          indices,
          segments,
        }: import("graphite-ui/search-menu.js").SearchMenuItemSlotProps)}<span
            data-testid={`slot-${item.id}`}
            >{JSON.stringify({ query, matched, indices, segments })}</span
          >{/snippet}
        <SearchMenuItem
          id={item.id}
          text={item.text}
          value={item.value}
          disabled={item.id === "rich-beta" && disabledItem}
          icon={Star}
          iconRight={Launch}
          filter={itemFilter === "inherit" ? undefined : itemFilter === "true"}
          data-testid={item.id}
          children={customSlot ? itemContent : undefined}
          onclick={(event) => {
            event.preventDefault();
            record("item-click", item.value);
          }}
          onmousedown={(event) =>
            record("item-mousedown", event.defaultPrevented)}
          onselect={(event) =>
            record("item-select", {
              value: event.detail.value,
              item: event.detail.item,
              native: event.detail.event instanceof MouseEvent,
            })}
        />
      {/each}{/if}{/snippet}
  <div data-testid="rich-frame" class="relative flex bg-background">
    <HeaderSearch
      bind:value={richValue}
      bind:active={richActive}
      bind:ref={richRef}
      labelText="rich 헤더 검색"
      data-testid="rich-input"
      {size}
      {loading}
      {skeletonCount}
      {shouldFilter}
      match={customMatch ? matchExact : undefined}
      selectTextOnFocus={selectAll}
      debounce={delay}
      onselect={(event) => {
        const detail = event.detail;
        record(
          "rich-select",
          "item" in detail
            ? { value: detail.value, item: detail.item }
            : detail,
        );
      }}
      onclear={() => record("rich-clear")}
      onactive={() => record("rich-active")}
      oninactive={() => record("rich-inactive")}
      onclose={(event) => record("rich-close", event.detail)}
      onsearch={(event) => record("rich-search", event.detail)}
      onsubmit={(event) => record("rich-submit", event.detail)}
      loadingChildren={customLoading ? loadingSnippet : undefined}
    >
      {#snippet menu()}{#if useGroups}<SearchMenuGroup
            label="검색 결과"
            filter={groupFilter === "inherit"
              ? undefined
              : groupFilter === "true"}
            >{#snippet action()}<button onclick={() => record("group-action")}
                >그룹 행동</button
              >{/snippet}{@render options()}</SearchMenuGroup
          >{:else}{@render options()}{/if}
        {#if showFooter}<SearchMenuGroup label="다른 검색" {divider}
            ><SearchMenuItem
              id="persistent-action"
              text="전체에서 검색"
              {persistent}
              value="all"
            /></SearchMenuGroup
          >{/if}
      {/snippet}
      {#snippet noResults()}<span data-testid="no-results"
          >일치하는 검색 결과가 없습니다.</span
        >{/snippet}
    </HeaderSearch>
  </div>
  {#snippet loadingSnippet()}<p data-testid="custom-loading">
      맞춤 로딩
    </p>{/snippet}
  <div class="flex flex-wrap gap-03">
    <button onclick={() => dialog.showModal()}>상위 대화상자 열기</button
    ><button bind:this={portalAnchor} onclick={() => (portalOpen = !portalOpen)}
      >상위 포털 열기</button
    >
  </div>
  <dialog bind:this={dialog} class="bg-layer text-text-primary p-05">
    <HeaderSearch
      {results}
      labelText="대화상자 헤더 검색"
      data-testid="dialog-search"
    />
    <form method="dialog"><button>상위 대화상자 닫기</button></form>
  </dialog>
  <FloatingPortal
    anchor={portalAnchor}
    open={portalOpen}
    intrinsicWidth
    intrinsicAlign="start"
  >
    <div
      class="bg-layer text-text-primary p-05 inline-(--cds-header-search-max-width) max-inline-[calc(100vw-2*var(--cds-spacing-05))]"
    >
      <HeaderSearch
        {results}
        labelText="포털 안 헤더 검색"
        data-testid="portal-search"
      />
    </div>
  </FloatingPortal>
  <output
    data-testid="header-search-state"
    class="type-code-01 block wrap-anywhere"
    >{JSON.stringify({
      value,
      active,
      selectedResultIndex,
      ref: ref?.tagName,
      richValue,
      richActive,
      richRef: richRef?.tagName,
      formValue,
    })}</output
  >
  <pre
    data-testid="header-search-events"
    class="type-code-01 whitespace-pre-wrap wrap-anywhere">{JSON.stringify(
      events,
    )}</pre>
  <output
    data-testid="header-search-native"
    class="type-code-01 block wrap-anywhere"
    >{JSON.stringify(nativeEvents)}</output
  >
</section>
