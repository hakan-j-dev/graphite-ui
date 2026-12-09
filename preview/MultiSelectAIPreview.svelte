<script lang="ts">
  import MultiSelectAIContractProbe from "./MultiSelectAIContractProbe.svelte";
  let mode = $state("ai"),
    component = $state<"multi" | "filterable">("multi"),
    size = $state("default"),
    status = $state("default");
  let fluid = $state(false),
    inline = $state(false),
    disabled = $state(false),
    readonly = $state(false),
    aiDisabled = $state(false),
    mounted = $state(true),
    reflectEdited = $state(false);
  let selectedIds = $state<readonly string[] | null>(["original"]),
    value = $state(""),
    events = $state<string[]>([]),
    actions = $state(0),
    reverts = $state(0),
    formData = $state("");
  const controlProps = $derived({
    size: size === "default" ? undefined : size,
    fluid,
    type: inline ? "inline" : "default",
    disabled,
    readonly,
    invalid: status === "invalid",
    invalidText: "긴 선택 오류 문구를 확인합니다",
    warn: status === "warn",
    warnText: "선택을 다시 확인하세요",
    name: "ai-choices",
    onselect: () => events.push("select"),
    onclear: () => events.push("clear"),
    oninput: () => events.push("input"),
  });
  const modified = $derived(selectedIds?.join(",") !== "original");
  function submit(event: SubmitEvent) {
    event.preventDefault();
    formData = JSON.stringify([
      ...new FormData(event.currentTarget as HTMLFormElement),
    ]);
  }
</script>

<section data-form-spacing="contained" class="min-inline-0">
  <h2 class="type-heading-03">MultiSelect AI 설명과 호출자 소유 복원</h2>
  <div
    data-control-context="inline"
    data-form-spacing="compact"
    class="flex-row flex-wrap"
  >
    <label
      >선택 종류<select id="multi-ai-component" bind:value={component}
        ><option value="multi">일반</option><option value="filterable"
          >검색</option
        ></select
      ></label
    >
    <label
      >장식<select id="multi-ai-mode" bind:value={mode}
        >{#each ["none", "ai", "slug", "both", "generic", "generic-text", "generic-button", "slug-generic", "empty", "revert", "inline-ai", "wrapped"] as item (item)}<option
            value={item}>{item}</option
          >{/each}</select
      ></label
    >
    <label
      >크기<select id="multi-ai-size" bind:value={size}
        >{#each ["default", "xs", "sm", "xl"] as item (item)}<option
            value={item}>{item}</option
          >{/each}</select
      ></label
    >
    <label
      >상태<select id="multi-ai-status" bind:value={status}
        ><option value="default">기본</option><option value="invalid"
          >오류</option
        ><option value="warn">경고</option></select
      ></label
    >
    <label
      ><input
        id="multi-ai-fluid"
        type="checkbox"
        bind:checked={fluid}
      />Fluid</label
    ><label
      ><input
        id="multi-ai-inline"
        type="checkbox"
        bind:checked={inline}
      />inline</label
    >
    <label
      ><input
        id="multi-ai-disabled"
        type="checkbox"
        bind:checked={disabled}
      />입력 비활성</label
    ><label
      ><input
        id="multi-ai-readonly"
        type="checkbox"
        bind:checked={readonly}
      />읽기 전용</label
    ><label
      ><input
        id="multi-ai-ai-disabled"
        type="checkbox"
        bind:checked={aiDisabled}
      />AI 비활성</label
    >
    <label
      ><input
        id="multi-ai-reflect"
        type="checkbox"
        bind:checked={reflectEdited}
      />수정한 값 복원 표시</label
    >
    <button
      id="multi-ai-external"
      onclick={() => (selectedIds = modified ? ["original"] : ["edited"])}
      >외부 선택 변경</button
    >
    <button
      id="multi-ai-external-query"
      type="button"
      onclick={() => (value = "직접")}>외부 검색어</button
    >
    <button id="multi-ai-events-reset" onclick={() => (events = [])}
      >이벤트 지우기</button
    ><button id="multi-ai-mount" onclick={() => (mounted = !mounted)}
      >장착 전환</button
    >
  </div>
  <button type="button" data-testid="multi-ai-before">선택 앞</button>
  <form
    id="multi-ai-form"
    onsubmit={submit}
    data-form-spacing="contained"
    class="min-inline-0"
  >
    <div
      data-testid="multi-ai-frame"
      class="max-inline-[calc(2*var(--cds-spacing-13))] min-inline-0"
    >
      {#if mounted}<MultiSelectAIContractProbe
          {component}
          {mode}
          {controlProps}
          bind:selectedIds
          bind:value
          aiProps={{
            disabled: aiDisabled,
            revertActive: mode === "revert" || (reflectEdited && modified),
          }}
          onrevert={() => {
            selectedIds = ["original"];
            reverts++;
          }}
          onaction={() => actions++}
          onremove={() => (mounted = false)}
        />{/if}
    </div>
    <button id="multi-ai-submit" type="submit">폼 제출</button>
  </form>
  <button type="button" data-testid="multi-ai-after">선택 뒤</button>
  <output data-testid="multi-ai-state" class="block wrap-anywhere"
    >{JSON.stringify({
      selectedIds,
      value,
      events,
      actions,
      reverts,
      mounted,
      formData,
    })}</output
  >
</section>
