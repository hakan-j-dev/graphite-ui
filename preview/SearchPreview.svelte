<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import ContainedList from "graphite-ui/ContainedList.svelte";
  import Search from "graphite-ui/Search.svelte";
  import SearchSkeleton from "graphite-ui/SearchSkeleton.svelte";
  import FluidSearchSkeleton from "graphite-ui/FluidSearchSkeleton.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import type { SearchSize } from "graphite-ui/search.js";
  import type { SearchValue } from "graphite-ui/search.js";
  let value = $state<SearchValue>("초기 검색");
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let fluid = $state(false);
  let light = $state(false);
  let loading = $state(false);
  let selectTextOnFocus = $state(false);
  let customLabel = $state(false);
  let skeleton = $state(false);
  let cancelReset = $state(false);
  let size = $state<SearchSize | undefined>();
  let debounce = $state(0);
  let expanded = $state(false);
  let expandableValue = $state<SearchValue>("");
  let ref = $state<HTMLInputElement | null>(null);
  let search = $state<Search>();
  let events = $state<
    { type: string; detail?: SearchValue; native?: boolean }[]
  >([]);
  let formValues = $state("");
  const options: {
    name: string;
    checked: () => boolean;
    toggle: () => void;
  }[] = [
    {
      name: "비활성",
      checked: () => disabled,
      toggle: () => (disabled = !disabled),
    },
    {
      name: "읽기 전용",
      checked: () => readonly,
      toggle: () => (readonly = !readonly),
    },
    {
      name: "오류",
      checked: () => invalid,
      toggle: () => (invalid = !invalid),
    },
    { name: "경고", checked: () => warn, toggle: () => (warn = !warn) },
    { name: "Fluid", checked: () => fluid, toggle: () => (fluid = !fluid) },
    { name: "밝은 층", checked: () => light, toggle: () => (light = !light) },
    {
      name: "로딩",
      checked: () => loading,
      toggle: () => (loading = !loading),
    },
    {
      name: "전체 선택",
      checked: () => selectTextOnFocus,
      toggle: () => (selectTextOnFocus = !selectTextOnFocus),
    },
    {
      name: "레이블 snippet",
      checked: () => customLabel,
      toggle: () => (customLabel = !customLabel),
    },
    {
      name: "Skeleton",
      checked: () => skeleton,
      toggle: () => (skeleton = !skeleton),
    },
    {
      name: "초기화 취소",
      checked: () => cancelReset,
      toggle: () => (cancelReset = !cancelReset),
    },
  ];
</script>

<section data-form-spacing="compact" class="min-inline-0">
  <h2 class="type-heading-02">검색 전체 계약</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    {#each options as option (option.name)}<label
        class="flex items-center gap-02"
        ><input
          type="checkbox"
          checked={option.checked()}
          onchange={option.toggle}
        />{option.name}</label
      >{/each}
    <label
      >검색 크기<select aria-label="검색 크기" bind:value={size}
        ><option value={undefined}>기본</option><option value="xs">xs</option
        ><option value="sm">sm</option><option value="lg">lg</option><option
          value="xl">xl</option
        ></select
      ></label
    >
    <label
      >검색 지연<select aria-label="검색 지연" bind:value={debounce}
        ><option value={0}>없음</option><option value={100}>100ms</option
        ></select
      ></label
    >
  </div>
  <form
    data-form-spacing="compact"
    onsubmit={(event) => {
      event.preventDefault();
      formValues = JSON.stringify([...new FormData(event.currentTarget)]);
    }}
    onreset={(event) => {
      if (cancelReset) event.preventDefault();
    }}
  >
    <div data-testid="search-root" class="min-inline-0">
      <Search
        bind:this={search}
        bind:value
        bind:ref
        id="search-main"
        name="query"
        labelText="전체 검색"
        helperText="검색할 이름을 입력하세요"
        {size}
        {disabled}
        {readonly}
        {invalid}
        {warn}
        {fluid}
        {light}
        {loading}
        {selectTextOnFocus}
        {debounce}
        {skeleton}
        invalidText="검색어가 너무 깁니다. 긴 설명도 필드 너비 안에서 줄바꿈합니다."
        warnText="검색 범위가 넓습니다"
        placeholder="검색어 입력"
        title="네이티브 검색 속성"
        class="preview-search-input"
        searchClass="preview-search-wrapper"
        data-testid="search-input"
        oninput={(event) => {
          events = [
            ...events,
            { type: "input", native: event instanceof InputEvent },
          ];
        }}
        onchange={(event) => {
          events = [
            ...events,
            { type: "change", native: event instanceof Event },
          ];
        }}
        onsearch={(event) => {
          events = [...events, { type: event.type, detail: event.detail }];
        }}
        onclear={(event) => {
          events = [...events, { type: event.type, detail: event.detail }];
        }}
      >
        {#snippet labelChildren()}{#if customLabel}<strong
              >사용자 검색 레이블</strong
            >{:else}전체 검색{/if}{/snippet}
      </Search>
    </div>
    <div class="flex flex-wrap gap-03">
      <Button layout="inline" type="reset" kind="secondary">폼 초기화</Button>
      <Button layout="inline" type="submit">폼 값 확인</Button>
      <Button layout="inline" onclick={() => (value = "외부 검색어")}
        >외부 값 변경</Button
      >
      <Button
        layout="inline"
        onclick={() => {
          ref?.setSelectionRange(2, 2);
          search?.focusWithoutSelect();
        }}>선택 없이 포커스</Button
      >
      <Button layout="inline" onclick={() => ref?.focus()}>입력 포커스</Button>
      <Button layout="inline" onclick={() => (events = [])}
        >이벤트 비우기</Button
      >
    </div>
  </form>
  <pre
    data-testid="search-events"
    class="whitespace-pre-wrap break-all">{JSON.stringify(events)}</pre>
  <pre
    data-testid="search-state"
    class="whitespace-pre-wrap break-all">{JSON.stringify({
      value,
      expanded,
      expandableValue,
      formValues,
    })}</pre>
  <h3 class="type-heading-01">펼침 검색</h3>
  <Search
    labelText="펼침 검색"
    expandable
    bind:expanded
    bind:value={expandableValue}
    data-testid="expandable-input"
    onexpand={(event) => (events = [...events, { type: event.type }])}
    oncollapse={(event) => (events = [...events, { type: event.type }])}
  />
  <h3 class="type-heading-01">Fluid 문맥</h3>
  <FluidForm data-form-spacing="compact"
    ><Search
      labelText="문맥 검색"
      data-testid="fluid-context-input"
    /></FluidForm
  >

  <h3 class="type-heading-01">포함 목록 조합</h3>
  <ContainedList labelText="검색 목록"
    ><li>
      <Search
        labelText="목록 검색"
        value="목록 검색어"
        data-testid="contained-search"
      />
    </li></ContainedList
  >
  <h3 class="type-heading-01">Skeleton</h3>
  <div data-form-spacing="compact">
    {#each ["xs", "sm", "lg", "xl"] as skeletonSize (skeletonSize)}<SearchSkeleton
        size={skeletonSize as SearchSize}
        hideLabel
        data-testid={`skeleton-${skeletonSize}`}
      />{/each}<FluidSearchSkeleton data-testid="fluid-search-skeleton" />
  </div>
</section>
