<script lang="ts">
  import ComboBox, { type ComboBoxItem } from "graphite-ui/ComboBox.svelte";
  import ComboBoxSkeleton from "graphite-ui/ComboBoxSkeleton.svelte";
  import FluidComboBoxSkeleton from "graphite-ui/FluidComboBoxSkeleton.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import User from "carbon-icons-svelte/lib/User.svelte";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  let selectedId = $state<string | undefined>();
  let value = $state("");
  let open = $state(false);
  let ref = $state<HTMLInputElement | null>(null);
  let listRef = $state<HTMLDivElement | null>(null);
  let subject = $state<{
    clear: (options?: { focus?: boolean; open?: boolean }) => Promise<void>;
  }>();
  let disabled = $state(false);
  let readonly = $state(false);
  let fluid = $state(false);
  let condensed = $state(false);
  let size = $state<"xs" | "sm" | "lg" | "xl" | undefined>();
  let direction = $state<"top" | "bottom">("bottom");
  let typeahead = $state(false);
  let firstMatch = $state(false);
  let filter = $state<"none" | "contains" | "prefix">("none");
  let filterMode = $state<"hide" | "remove">("remove");
  let clearFilterOnOpen = $state(false);
  let selectTextOnFocus = $state(false);
  let openOnClear = $state(false);
  let allowCustomValue = $state(false);
  let showInvalid = $state(false);
  let showWarn = $state(false);
  let labelHidden = $state(false);
  let customSnippets = $state(false);
  let alternateForm = $state(false);
  let preventReset = $state(false);
  let formData = $state("");
  let mounted = $state(true);
  let events = $state<
    {
      type: string;
      value: string;
      selectedId: string | undefined;
      detail?: unknown;
      prevented?: boolean;
    }[]
  >([]);
  const items: ComboBoxItem<string>[] = [
    { id: "alpha", text: "Alpha", icon: User },
    { id: "beta", text: "Beta disabled", disabled: true },
    { id: "apricot", text: "Apricot" },
    { id: "gamma", text: "감마 긴 옵션 이름과 기사 표시" },
    { id: "delta", text: "Delta" },
  ];
  const contains = (item: ComboBoxItem<string>, input: string) =>
    item.text.toLowerCase().includes(input.toLowerCase());
  const prefix = (item: ComboBoxItem<string>, input: string) =>
    item.text.toLowerCase().startsWith(input.toLowerCase());
  function note(type: string, detail?: unknown, event?: Event) {
    events = [
      ...events,
      { type, value, selectedId, detail, prevented: event?.defaultPrevented },
    ];
  }
  function submit(event: SubmitEvent) {
    event.preventDefault();
    formData = JSON.stringify([
      ...new FormData(event.currentTarget as HTMLFormElement),
    ]);
  }
  let virtualItems = $state(
    Array.from({ length: 1000 }, (_, index) => ({
      id: `item-${index}`,
      text: `항목 ${index} ${index % 3 === 0 ? "여러 줄의 긴 배송 담당자 표시와 자세한 설명을 붙인 항목".repeat(3) : "일반 옵션"}`,
    })),
  );
  let virtualSelectedId = $state<string | undefined>("item-900");
  let virtualValue = $state("");
  let virtualOpen = $state(false);
  let virtualWrap = $state(false);
  let virtualMode = $state<"auto" | "off" | "configured" | "zero">(
    "configured",
  );
  let scrollEnds = $state(0);
  let modalOpen = $state(false);
  let modalSelected = $state<string | undefined>();
  let modalValue = $state("");
</script>

<main class="p-05 flex flex-col min-inline-0" data-form-spacing="standalone">
  <h1 class="type-heading-04">ComboBox 전체 공개 계약</h1>
  <p>검증용 항목과 폼을 사용하며 업무 API를 호출하지 않습니다.</p>
  <div class="flex flex-wrap gap-03" data-control-context="inline">
    <button id="combo-open" onclick={() => (open = true)}>외부 열기</button>
    <button id="combo-close" onclick={() => (open = false)}>외부 닫기</button>
    <button id="combo-alpha" onclick={() => (selectedId = "alpha")}
      >외부 Alpha</button
    >
    <button id="combo-disabled-id" onclick={() => (selectedId = "beta")}
      >외부 비활성 ID</button
    >
    <button id="combo-unknown-id" onclick={() => (selectedId = "unknown")}
      >외부 알 수 없는 ID</button
    >
    <button id="combo-unselect" onclick={() => (selectedId = undefined)}
      >외부 선택 해제</button
    >
    <button id="combo-set-value" onclick={() => (value = "Delta")}
      >외부 텍스트</button
    >
    <button id="combo-clear" onclick={() => subject?.clear()}
      >메서드 해제</button
    >
    <button
      id="combo-clear-no-focus"
      onclick={() => subject?.clear({ focus: false })}>포커스 보존 해제</button
    >
    <button id="combo-clear-open" onclick={() => subject?.clear({ open: true })}
      >해제 후 열기</button
    >
    <button id="combo-toggle-mount" onclick={() => (mounted = !mounted)}
      >장착 전환</button
    >
    <button id="combo-reset-events" onclick={() => (events = [])}
      >이벤트 비우기</button
    >
  </div>
  <div class="flex flex-wrap" data-form-spacing="contained">
    <label
      ><input
        id="combo-disabled"
        type="checkbox"
        bind:checked={disabled}
      />disabled</label
    >
    <label
      ><input
        id="combo-readonly"
        type="checkbox"
        bind:checked={readonly}
      />readonly</label
    >
    <label
      ><input
        id="combo-fluid"
        type="checkbox"
        bind:checked={fluid}
      />Fluid</label
    >
    <label
      ><input
        id="combo-condensed"
        type="checkbox"
        bind:checked={condensed}
      />condensed</label
    >
    <label
      ><input
        id="combo-typeahead"
        type="checkbox"
        bind:checked={typeahead}
      />typeahead</label
    >
    <label
      ><input
        id="combo-first-match"
        type="checkbox"
        bind:checked={firstMatch}
      />first-match</label
    >
    <label
      ><input
        id="combo-clear-filter"
        type="checkbox"
        bind:checked={clearFilterOnOpen}
      />clearFilterOnOpen</label
    >
    <label
      ><input
        id="combo-select-text"
        type="checkbox"
        bind:checked={selectTextOnFocus}
      />selectTextOnFocus</label
    >
    <label
      ><input
        id="combo-open-clear"
        type="checkbox"
        bind:checked={openOnClear}
      />openOnClear</label
    >
    <label
      ><input
        id="combo-custom-value"
        type="checkbox"
        bind:checked={allowCustomValue}
      />allowCustomValue</label
    >
    <label
      ><input
        id="combo-invalid"
        type="checkbox"
        bind:checked={showInvalid}
      />invalid</label
    >
    <label
      ><input
        id="combo-warn"
        type="checkbox"
        bind:checked={showWarn}
      />warn</label
    >
    <label
      ><input
        id="combo-hidden-label"
        type="checkbox"
        bind:checked={labelHidden}
      />레이블 숨김</label
    >
    <label
      ><input
        id="combo-snippets"
        type="checkbox"
        bind:checked={customSnippets}
      />모든 스니펫</label
    >
    <label
      ><input
        id="combo-alternate-form"
        type="checkbox"
        bind:checked={alternateForm}
      />다른 owning form</label
    >
    <label
      ><input
        id="combo-prevent-reset"
        type="checkbox"
        bind:checked={preventReset}
      />reset 취소</label
    >
    <label
      >크기<select id="combo-size" bind:value={size}
        ><option value={undefined}>기본</option><option value="xs">xs</option
        ><option value="sm">sm</option><option value="lg">lg</option><option
          value="xl">xl</option
        ></select
      ></label
    >
    <label
      >필터<select id="combo-filter" bind:value={filter}
        ><option value="none">기본</option><option value="contains"
          >contains</option
        ><option value="prefix">prefix</option></select
      ></label
    >
    <label
      >수명<select id="combo-filter-mode" bind:value={filterMode}
        ><option value="remove">remove</option><option value="hide">hide</option
        ></select
      ></label
    >
    <label
      >방향<select id="combo-direction" bind:value={direction}
        ><option value="bottom">bottom</option><option value="top">top</option
        ></select
      ></label
    >
  </div>
  <form
    id="combo-form"
    class="cf-form"
    data-form-spacing="standalone"
    onsubmit={submit}
    onreset={(event) => {
      if (preventReset) event.preventDefault();
    }}
  >
    {#if mounted}<ComboBox
        bind:this={subject}
        {items}
        bind:selectedId
        bind:value
        bind:open
        bind:ref
        bind:listRef
        id="combo-subject"
        name="selectionText"
        form={alternateForm ? "combo-alt-form" : "combo-form"}
        labelText="전체 API 선택"
        placeholder="선택하거나 입력"
        helperText="도움말은 일반 크기에 표시합니다."
        invalid={showInvalid}
        invalidText="긴 오류 설명을 실제 높이로 표시합니다."
        warn={showWarn}
        warnText="경고 설명을 실제 높이로 표시합니다."
        {size}
        {direction}
        {disabled}
        {readonly}
        {fluid}
        {condensed}
        hideLabel={labelHidden}
        {typeahead}
        autoHighlight={firstMatch ? "first-match" : "none"}
        shouldFilterItem={filter === "contains"
          ? contains
          : filter === "prefix"
            ? prefix
            : undefined}
        {filterMode}
        {clearFilterOnOpen}
        {selectTextOnFocus}
        {openOnClear}
        {allowCustomValue}
        translateWithId={(id) =>
          id === "open" ? "검증 메뉴 열기" : "검증 메뉴 닫기"}
        translateWithIdSelection={() => "검증 선택 해제"}
        selectionClearedText="검증 선택이 해제되었습니다."
        filterResultsText={(count) => `검증 결과 ${count}개`}
        children={customSnippets ? itemContent : undefined}
        icon={customSnippets ? itemIcon : undefined}
        iconRight={customSnippets ? itemIconRight : undefined}
        labelChildren={customSnippets ? fieldLabel : undefined}
        data-native="combo-input"
        title="네이티브 input 속성"
        onselect={(event) => note("select", event.detail)}
        onclose={(event) => note("close", event.detail)}
        onclear={(event) => note("clear", event.detail.type)}
        oninput={(event) => note("input", event.currentTarget.value, event)}
        onkeydown={(event) => note("keydown", event.key, event)}
        onkeyup={(event) => note("keyup", event.key, event)}
        onfocus={(event) => note("focus", undefined, event)}
        onblur={(event) => note("blur", undefined, event)}
        onpaste={(event) => note("paste", undefined, event)}
        onscroll={() => note("scroll")}
        onscrollend={(event) => note("scrollend", event.detail)}
      />{/if}
    <button id="combo-submit" type="submit">폼 제출</button>
    <button id="combo-native-reset" type="reset">원래 폼 reset</button>
  </form>
  <form
    id="combo-alt-form"
    onsubmit={submit}
    onreset={(event) => {
      if (preventReset) event.preventDefault();
    }}
  >
    <button id="combo-alt-reset" type="reset">대체 폼 reset</button><button
      id="combo-alt-submit"
      type="submit">대체 폼 제출</button
    >
  </form>
  <output id="combo-state" class="block wrap-anywhere"
    >{JSON.stringify({
      selectedId,
      value,
      open,
      ref: ref?.tagName,
      listRef: listRef?.tagName,
      disabled,
      readonly,
      form: ref?.form?.id,
    })}</output
  >
  <output id="combo-form-data" class="block wrap-anywhere">{formData}</output>
  <pre
    id="combo-events"
    class="whitespace-pre-wrap wrap-anywhere">{JSON.stringify(events)}</pre>
  <section class="flex flex-col min-inline-0" data-form-spacing="contained">
    <h2 class="type-heading-03">고정·실측 가상 목록</h2>
    <div class="flex flex-wrap gap-03" data-control-context="inline">
      <button id="combo-virtual-reduce" onclick={() => virtualItems.splice(12)}
        >같은 배열 축소</button
      >
      <button
        id="combo-virtual-push"
        onclick={() =>
          virtualItems.push({
            id: `item-${virtualItems.length}`,
            text: `추가 ${virtualItems.length}`,
          })}>같은 배열 추가</button
      >
      <button id="combo-virtual-reorder" onclick={() => virtualItems.reverse()}
        >키 순서 뒤집기</button
      >
      <button
        id="combo-virtual-reset"
        onclick={() => {
          virtualItems = Array.from({ length: 1000 }, (_, index) => ({
            id: `item-${index}`,
            text: `항목 ${index} ${"매우 긴 설명과 배송 담당자의 상세 표시 ".repeat((index % 3) + 1)}`,
          }));
          virtualSelectedId = "item-900";
        }}>천 개 복구</button
      >
      <label
        ><input
          id="combo-virtual-wrap"
          type="checkbox"
          bind:checked={virtualWrap}
        />wrapOptions</label
      >
      <select
        id="combo-virtual-mode"
        bind:value={virtualMode}
        aria-label="가상화 설정"
        ><option value="configured">설정</option><option value="auto"
          >자동</option
        ><option value="off">끔</option><option value="zero">0 높이</option
        ></select
      >
    </div>
    <ComboBox
      items={virtualItems}
      bind:selectedId={virtualSelectedId}
      bind:value={virtualValue}
      bind:open={virtualOpen}
      id="combo-virtual"
      labelText="가상 목록 선택"
      wrapOptions={virtualWrap}
      virtualize={virtualMode === "off"
        ? false
        : virtualMode === "auto"
          ? undefined
          : {
              itemHeight: virtualMode === "zero" ? 0 : 40,
              containerHeight: 180,
              overscan: 2,
              threshold: 10,
              maxItems: 18,
            }}
      onscrollend={() => scrollEnds++}
    />
    <output id="combo-virtual-state" class="block wrap-anywhere"
      >{JSON.stringify({
        virtualSelectedId,
        virtualValue,
        virtualOpen,
        count: virtualItems.length,
        scrollEnds,
      })}</output
    >
  </section>
  <section class="flex flex-col" data-form-spacing="contained">
    <h2 class="type-heading-03">모달 포털과 skeleton</h2>
    <button id="combo-modal-open" onclick={() => (modalOpen = true)}
      >모달 열기</button
    >
    <ComboBoxSkeleton
      id="combo-skeleton"
      data-native="skeleton"
      onclick={() => note("skeleton-click")}
    />
    <FluidComboBoxSkeleton
      id="combo-fluid-skeleton"
      data-native="fluid-skeleton"
      onclick={() => note("fluid-skeleton-click")}
    />
  </section>
</main>
<Modal
  bind:open={modalOpen}
  modalHeading="ComboBox 모달 검증"
  modalLabel="독립 원본 조합"
  primaryButtonText="확인"
  secondaryButtonText="취소"
>
  <ComboBox
    {items}
    bind:selectedId={modalSelected}
    bind:value={modalValue}
    id="combo-modal"
    labelText="모달 안 선택"
  />
  <p>공용 모달 문맥의 목록은 원본처럼 body 포털에 표시합니다.</p>
</Modal>
{#snippet itemContent({
  item,
  index,
  selected,
  highlighted,
}: {
  item: ComboBoxItem<string>;
  index: number;
  selected: boolean;
  highlighted: boolean;
})}<span
    data-combo-slot
    data-index={index}
    data-selected={selected}
    data-highlighted={highlighted}>{item.text}</span
  >{/snippet}
{#snippet itemIcon({
  highlighted,
}: {
  item: ComboBoxItem<string>;
  index: number;
  selected: boolean;
  highlighted: boolean;
})}<User
    size={16}
    aria-label={highlighted ? "강조 아이콘" : "항목 아이콘"}
  />{/snippet}
{#snippet itemIconRight({
  selected,
}: {
  item: ComboBoxItem<string>;
  index: number;
  selected: boolean;
  highlighted: boolean;
})}<Checkmark
    size={16}
    aria-label={selected ? "선택됨" : "오른쪽 스니펫"}
  />{/snippet}
{#snippet fieldLabel()}<span data-combo-label-slot>사용자 레이블 스니펫</span
  >{/snippet}
