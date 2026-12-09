<script lang="ts">
  import { untrack, type Component } from "svelte";
  import MultiSelect from "graphite-ui/MultiSelect.svelte";
  import type {
    MultiSelectProps,
    MultiSelectItem,
    MultiSelectEntry,
    MultiSelectClearOptions,
  } from "graphite-ui/multi-select.js";
  import Modal from "graphite-ui/Modal.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import MultiSelectSkeleton from "graphite-ui/MultiSelectSkeleton.svelte";
  import FluidMultiSelectSkeleton from "graphite-ui/FluidMultiSelectSkeleton.svelte";
  let {
    Control = MultiSelect,
    original = false,
    initialFilterable = false,
  }: {
    Control?: Component<
      MultiSelectProps<MultiSelectItem<string>>,
      { clear: (options?: MultiSelectClearOptions) => Promise<void> },
      | "selectedIds"
      | "value"
      | "open"
      | "inputRef"
      | "multiSelectRef"
      | "fieldRef"
      | "selectionRef"
      | "highlightedId"
      | "sortedItems"
      | "listRef"
    >;
    original?: boolean;
    initialFilterable?: boolean;
  } = $props();
  const base: MultiSelectItem<string>[] = [
    { id: "all", text: "모두 선택", isSelectAll: true },
    { id: "alpha", text: "Alpha" },
    { id: "beta", text: "Beta disabled", disabled: true },
    { id: "apricot", text: "Apricot" },
    { id: "delta", text: "Delta" },
    {
      id: "gamma",
      text: "Gamma 아주 긴 옵션 이름과 자세한 배송 담당 설명을 함께 표시합니다",
    },
  ];
  let selectedIds = $state<readonly string[]>([]),
    value = $state(""),
    open = $state(false),
    highlightedId = $state<string | null>(null);
  let inputRef = $state<HTMLInputElement | null>(null),
    fieldRef = $state<HTMLButtonElement | HTMLDivElement | null>(null),
    multiSelectRef = $state<HTMLDivElement | null>(null),
    selectionRef = $state<HTMLDivElement | null>(null),
    listRef = $state<HTMLDivElement | null>(null);
  let sortedItems = $state<
    readonly MultiSelectEntry<MultiSelectItem<string>>[]
  >([]);
  let subject = $state<{
    clear: (options?: MultiSelectClearOptions) => Promise<void>;
  }>();
  let filterable = $state(untrack(() => initialFilterable)),
    disabled = $state(false),
    readonly = $state(false),
    fluid = $state(false),
    condensed = $state(false),
    wrapOptions = $state(false),
    grouped = $state(false),
    custom = $state(false),
    mounted = $state(true),
    portalMenu = $state(false),
    openOnClear = $state(false),
    selectTextOnFocus = $state(false),
    noSort = $state(false),
    invalid = $state(false),
    warn = $state(false),
    hideLabel = $state(false),
    light = $state(false),
    inline = $state(false),
    replaceItems = $state(false);
  let size = $state<"xs" | "sm" | "lg" | "xl" | undefined>(),
    direction = $state<"bottom" | "top">("bottom"),
    feedback = $state<"top" | "fixed" | "top-after-reopen">("top-after-reopen"),
    cap = $state(0);
  let events = $state<
      {
        type: string;
        detail: unknown;
        selectedIds: readonly string[];
        value: string;
        open: boolean;
      }[]
    >([]),
    formData = $state("");
  const items = $derived(
    (replaceItems ? base.filter((item) => item.id !== "alpha") : base).map(
      (item, index) =>
        grouped
          ? { ...item, group: index < 3 ? "첫 묶음" : "둘째 묶음" }
          : item,
    ),
  );
  function note(type: string, detail?: unknown) {
    events = [
      ...events,
      { type, detail, selectedIds: [...selectedIds], value, open },
    ];
  }
  function native(type: string, event: Event) {
    note(type, {
      type: event.type,
      target: (event.target as HTMLElement).id,
      prevented: event.defaultPrevented,
    });
  }
  function submit(event: SubmitEvent) {
    event.preventDefault();
    formData = JSON.stringify([
      ...new FormData(event.currentTarget as HTMLFormElement),
    ]);
  }
  const virtualItems = Array.from({ length: 320 }, (_, index) => ({
    id: `row-${index}`,
    text: `항목 ${String(index).padStart(3, "0")} ${index % 4 === 0 ? "긴 옵션과 추가 설명으로 줄바꿈을 검증합니다 ".repeat(5) : "일반"}`,
    group: `묶음 ${Math.floor(index / 40)}`,
  }));
  let virtualOpen = $state(false),
    virtualSelected = $state<readonly string[]>(["row-280"]),
    virtualHighlight = $state<string | null>(null),
    virtualList = $state<HTMLDivElement | null>(null),
    virtualWrap = $state(false),
    scrollEnds = $state(0);
  let dialog = $state<HTMLDialogElement | null>(null),
    dialogFilter = $state(true),
    dialogOpen = $state(false),
    dialogSelected = $state<readonly string[]>([]),
    dialogField = $state<HTMLButtonElement | HTMLDivElement | null>(null),
    dialogInput = $state<HTMLInputElement | null>(null),
    dialogList = $state<HTMLDivElement | null>(null);
  let modalOpen = $state(false),
    modalSelected = $state<readonly string[]>([]),
    modalList = $state<HTMLDivElement | null>(null);
</script>

<section
  data-form-spacing="standalone"
  class="min-inline-0"
  data-multi-select-harness={original ? "original" : "current"}
>
  <h2 class="type-heading-03">MultiSelect 전체 공개 계약</h2>
  <div class="flex flex-wrap gap-03" data-control-context="inline">
    <button id="multi-external-open" onclick={() => (open = true)}
      >외부 열기</button
    ><button id="multi-external-close" onclick={() => (open = false)}
      >외부 닫기</button
    >
    <button
      id="multi-external-select"
      onclick={() => (selectedIds = ["alpha", "gamma"])}>외부 선택</button
    ><button
      id="multi-external-unknown"
      onclick={() => (selectedIds = ["missing", "beta", "all", "alpha"])}
      >외부 혼합 ID</button
    >
    <button id="multi-external-value" onclick={() => (value = "ap")}
      >외부 검색</button
    ><button id="multi-clear" onclick={() => subject?.clear()}
      >메서드 해제</button
    >
    <button
      id="multi-clear-no-focus"
      onclick={() => subject?.clear({ focus: false })}>포커스 보존 해제</button
    ><button
      id="multi-clear-open"
      onclick={() => subject?.clear({ open: true })}>해제 후 열기</button
    >
    <button id="multi-mount" onclick={() => (mounted = !mounted)}
      >장착 전환</button
    ><button id="multi-events-reset" onclick={() => (events = [])}
      >이벤트 비우기</button
    >
    <button id="multi-focus-ref" onclick={() => fieldRef?.focus()}
      >필드 ref 포커스</button
    >
    <button id="multi-modal-show" onclick={() => (modalOpen = true)}
      >Modal 문맥 열기</button
    >
    <button id="multi-dialog-show" onclick={() => dialog?.showModal()}
      >대화상자 열기</button
    >
  </div>
  <div
    class="flex-row flex-wrap"
    data-form-spacing="compact"
    data-control-context="inline"
  >
    <label
      ><input
        id="multi-filterable"
        type="checkbox"
        bind:checked={filterable}
      />filterable</label
    ><label
      ><input
        id="multi-disabled"
        type="checkbox"
        bind:checked={disabled}
      />disabled</label
    ><label
      ><input
        id="multi-readonly"
        type="checkbox"
        bind:checked={readonly}
      />readonly</label
    >
    <label
      ><input
        id="multi-fluid"
        type="checkbox"
        bind:checked={fluid}
      />Fluid</label
    ><label
      ><input
        id="multi-condensed"
        type="checkbox"
        bind:checked={condensed}
      />condensed</label
    ><label
      ><input
        id="multi-wrap"
        type="checkbox"
        bind:checked={wrapOptions}
      />줄바꿈</label
    >
    <label
      ><input
        id="multi-groups"
        type="checkbox"
        bind:checked={grouped}
      />그룹</label
    ><label
      ><input id="multi-custom" type="checkbox" bind:checked={custom} />이름
      있는 콘텐츠</label
    ><label
      ><input
        id="multi-portal"
        type="checkbox"
        bind:checked={portalMenu}
      />포털</label
    >
    <label
      ><input
        id="multi-open-on-clear"
        type="checkbox"
        bind:checked={openOnClear}
      />해제 후 열기 기본값</label
    ><label
      ><input
        id="multi-select-text"
        type="checkbox"
        bind:checked={selectTextOnFocus}
      />포커스 텍스트 선택</label
    >
    <label
      ><input id="multi-no-sort" type="checkbox" bind:checked={noSort} />입력
      순서</label
    ><label
      ><input
        id="multi-invalid"
        type="checkbox"
        bind:checked={invalid}
      />오류</label
    ><label
      ><input id="multi-warn" type="checkbox" bind:checked={warn} />경고</label
    >
    <label
      ><input
        id="multi-hide-label"
        type="checkbox"
        bind:checked={hideLabel}
      />레이블 숨김</label
    ><label
      ><input
        id="multi-light"
        type="checkbox"
        bind:checked={light}
      />light</label
    ><label
      ><input
        id="multi-inline"
        type="checkbox"
        bind:checked={inline}
      />inline</label
    ><label
      ><input
        id="multi-replace-items"
        type="checkbox"
        bind:checked={replaceItems}
      />Alpha 제거</label
    >
    <label
      >크기<select id="multi-size" bind:value={size}
        ><option value={undefined}>기본</option><option value="xs">xs</option
        ><option value="sm">sm</option><option value="lg">lg</option><option
          value="xl">xl</option
        ></select
      ></label
    >
    <label
      >방향<select id="multi-menu-direction" bind:value={direction}
        ><option value="bottom">아래</option><option value="top">위</option
        ></select
      ></label
    >
    <label
      >선택 정렬<select id="multi-feedback" bind:value={feedback}
        ><option value="top-after-reopen">다시 열 때 위</option><option
          value="top">즉시 위</option
        ><option value="fixed">고정</option></select
      ></label
    >
    <label
      >선택 상한<input id="multi-cap" type="number" bind:value={cap} /></label
    >
  </div>
  <form
    id="multi-form"
    onsubmit={submit}
    data-form-spacing="contained"
    class="min-inline-0"
  >
    <div
      data-testid="multi-frame"
      class="max-inline-[calc(2*var(--cds-spacing-13))] min-inline-0"
    >
      {#if mounted}<Control
          bind:this={subject}
          id="multi-main"
          data-native="multi"
          class="custom-multi"
          {items}
          bind:selectedIds
          bind:value
          bind:open
          bind:inputRef
          bind:fieldRef
          bind:multiSelectRef
          bind:selectionRef
          bind:listRef
          bind:highlightedId
          bind:sortedItems
          {filterable}
          {disabled}
          {readonly}
          {fluid}
          {condensed}
          {wrapOptions}
          {portalMenu}
          {openOnClear}
          {selectTextOnFocus}
          {invalid}
          {warn}
          {hideLabel}
          {light}
          {size}
          {direction}
          type={inline ? "inline" : "default"}
          selectionFeedback={feedback}
          maxSelectedItems={cap}
          sortItem={noSort ? false : undefined}
          name="choices"
          itemToInput={(item) => ({
            value: `value:${item.id}`,
            title: `제목 ${item.text}`,
            labelText: item.text,
          })}
          useTitleInItem
          labelText="대상 선택"
          label="선택하세요"
          placeholder="필터 입력"
          invalidText="선택 오류"
          warnText="선택 경고"
          helperText="여러 대상을 선택합니다"
          translateWithId={(id) =>
            id === "open" ? "선택 목록 열기" : "선택 목록 닫기"}
          translateWithIdSelection={(id) =>
            id === "clearAll" ? "전체 선택 지우기" : "선택 지우기"}
          labelChildren={custom ? customLabel : undefined}
          group={custom ? customGroup : undefined}
          children={custom ? customOption : undefined}
          onclick={(event) => native("native-click", event)}
          onselect={(event) => note("select", event.detail)}
          onclear={(event) => note("clear", { type: event.detail.type })}
          onclose={(event) => note("close", event.detail)}
          onblur={(event) =>
            note("blur", { custom: event instanceof CustomEvent })}
          onfocus={(event) => native("focus", event)}
          oninput={(event) => native("input", event)}
          onkeydown={(event) => native("keydown", event)}
          onkeyup={(event) => native("keyup", event)}
          onpaste={(event) => native("paste", event)}
          onscroll={(event) => native("scroll", event)}
          onscrollend={(event) => note("scrollend", event.detail)}
        />{/if}
    </div>
    <button id="multi-submit" type="submit">폼 제출</button>
  </form>
  <button id="multi-after" type="button">선택 다음 조작</button>
  <output data-testid="multi-state" class="block wrap-anywhere"
    >{JSON.stringify({
      selectedIds,
      value,
      open,
      highlightedId,
      sorted: sortedItems.map((item) => ({
        id: item.id,
        checked: item.checked,
        group: item.group,
      })),
      events,
      formData,
      refs: {
        input: inputRef?.id ?? null,
        field: fieldRef?.tagName ?? null,
        root: !!multiSelectRef?.isConnected,
        selection: selectionRef?.tagName ?? null,
        list: listRef?.getAttribute("role") ?? null,
      },
    })}</output
  >
  <section data-form-spacing="contained" class="min-inline-0">
    <h3 class="type-heading-02">그룹 가상 목록</h3>
    <label
      ><input
        id="multi-virtual-wrap"
        type="checkbox"
        bind:checked={virtualWrap}
      />가상 줄바꿈</label
    >
    <div class="max-inline-[calc(2*var(--cds-spacing-13))] min-inline-0">
      <Control
        id="multi-virtual"
        selectionFeedback="fixed"
        items={virtualItems}
        bind:open={virtualOpen}
        bind:selectedIds={virtualSelected}
        bind:highlightedId={virtualHighlight}
        bind:listRef={virtualList}
        labelText="많은 대상"
        label="대상 선택"
        sortItem={false}
        virtualize={{
          containerHeight: 240,
          overscan: 2,
          threshold: 20,
          maxItems: 30,
        }}
        wrapOptions={virtualWrap}
        onscrollend={() => scrollEnds++}
      />
    </div>
    <button
      id="multi-virtual-last"
      onclick={() => (virtualHighlight = "row-319")}>마지막 ID 강조</button
    ><button id="multi-virtual-shrink" onclick={() => (virtualSelected = [])}
      >가상 선택 해제</button
    >
    <output data-testid="multi-virtual-state"
      >{JSON.stringify({
        open: virtualOpen,
        selected: virtualSelected,
        highlighted: virtualHighlight,
        scrollEnds,
        list: !!virtualList?.isConnected,
      })}</output
    >
  </section>
  <section data-form-spacing="contained">
    <h3 class="type-heading-02">FluidForm 문맥</h3>
    <FluidForm
      ><Control
        id="multi-fluid-context"
        items={base}
        labelText="문맥 상속"
        label="선택"
      /></FluidForm
    >
  </section>
  {#if !original}<section data-form-spacing="contained">
      <h3 class="type-heading-02">Skeleton</h3>
      <MultiSelectSkeleton /><MultiSelectSkeleton
        data-testid="multi-skeleton-second"
      /><FluidMultiSelectSkeleton />
    </section>{/if}
  <Modal bind:open={modalOpen} modalHeading="기본 포털 문맥" passiveModal>
    <div data-form-spacing="contained">
      <Control
        id="multi-modal"
        items={base}
        bind:selectedIds={modalSelected}
        bind:listRef={modalList}
        labelText="Modal 대상"
        label="대상 선택"
      />
      <output data-testid="multi-modal-state"
        >{JSON.stringify({
          open: modalOpen,
          selected: modalSelected,
          portaled: !!modalList?.closest("[data-floating-portal]"),
        })}</output
      >
      <button id="multi-modal-remove" onclick={() => (modalOpen = false)}
        >Modal 닫기</button
      >
    </div>
  </Modal>
  <dialog
    bind:this={dialog}
    class="bg-layer text-text-primary p-05 max-inline-[calc(2*var(--cds-spacing-13))] inline-full"
  >
    <div data-form-spacing="contained">
      <h3 class="type-heading-02">포털과 원본 ref 결함 비교</h3>
      <button id="multi-dialog-remove" onclick={() => dialog?.close()}
        >대화상자 닫기</button
      >
      <label
        ><input
          id="multi-dialog-filterable"
          type="checkbox"
          bind:checked={dialogFilter}
        />대화상자 필터</label
      >
      <Control
        id="multi-dialog"
        items={base}
        filterable={dialogFilter}
        bind:open={dialogOpen}
        bind:selectedIds={dialogSelected}
        bind:fieldRef={dialogField}
        bind:inputRef={dialogInput}
        bind:listRef={dialogList}
        portalMenu
        labelText="대화상자 대상"
        label="대상 선택"
        placeholder="검색"
      />
      <output data-testid="multi-dialog-state"
        >{JSON.stringify({
          open: dialogOpen,
          selected: dialogSelected,
          field: dialogField?.tagName ?? null,
          input: dialogInput?.id ?? null,
          list: !!dialogList?.isConnected,
          inside: !!dialogList?.closest("dialog"),
        })}</output
      >
    </div>
  </dialog>
</section>
{#snippet customLabel()}<strong data-multi-label>사용자 레이블</strong
  >{/snippet}
{#snippet customGroup({
  group,
  items,
}: {
  group: string;
  items: readonly MultiSelectEntry<MultiSelectItem<string>>[];
})}<strong data-multi-group>{group}: {items.length}</strong>{/snippet}
{#snippet customOption({
  item,
  index,
  selected,
  highlighted,
}: {
  item: MultiSelectItem<string>;
  index: number;
  selected: boolean;
  highlighted: boolean;
})}<span data-multi-option
    >{item.text}: {index}/{String(selected)}/{String(highlighted)}</span
  >{#if item.id === "alpha"}<button
      type="button"
      data-testid="multi-remove-open"
      onclick={(event) => {
        event.stopPropagation();
        mounted = false;
      }}>열린 목록 제거</button
    >{/if}
{/snippet}
