<script lang="ts">
  import type { SelectProps } from "graphite-ui/Select.svelte";
  import SelectAIContractProbe from "./SelectAIContractProbe.svelte";
  let mode = $state("ai");
  let size = $state<"default" | "xs" | "sm" | "xl">("default");
  let status = $state("default");
  let fluid = $state(false);
  let inline = $state(false);
  let disabled = $state(false);
  let readonly = $state(false);
  let noLabel = $state(false);
  let aiDisabled = $state(false);
  let reflectEdited = $state(false);
  let selected = $state<string | number | undefined>("original");
  let mounted = $state(true);
  let owner = $state("first");
  let fieldName = $state("choice");
  let actions = $state(0);
  let reverts = $state(0);
  let nativeEvents = $state<string[]>([]);
  let submitted = $state<Record<string, FormDataEntryValue>>({});
  const modified = $derived(selected !== "original");
  const controlProps = $derived<SelectProps>({
    size: size === "default" ? undefined : size,
    disabled,
    readonly,
    fluid,
    inline,
    noLabel,
    ...(noLabel ? { "aria-label": "AI 선택" } : {}),
    invalid: status === "invalid",
    invalidText:
      "긴 오류 문구도 선택 값과 AI 설명을 유지하며 전체 높이로 표시합니다.",
    warn: status === "warn",
    warnText: "선택을 다시 확인하세요.",
    name: fieldName,
    form: owner === "first" ? "select-ai-form-first" : "select-ai-form-second",
    oninput: () => nativeEvents.push("input"),
    onchange: () => nativeEvents.push("change"),
    onupdate: () => nativeEvents.push("update"),
  });
  const fixtureState = $derived({
    mode,
    size,
    status,
    selected,
    mounted,
    owner,
    fieldName,
    actions,
    reverts,
    nativeEvents,
    submitted,
  });
  function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    submitted = Object.fromEntries(new FormData(event.currentTarget));
  }
</script>

<div data-form-spacing="contained" class="min-inline-0">
  <h2 class="type-heading-03">Select AI 표시와 되돌리기</h2>
  <div data-form-spacing="compact">
    <label class="grid gap-02"
      >장식
      <select bind:value={mode}>
        {#each ["none", "ai", "slug", "both", "generic", "generic-text", "slug-generic", "empty", "revert", "inline-ai"] as item (item)}
          <option value={item}>{item}</option>
        {/each}
      </select>
    </label>
    <label class="grid gap-02"
      >크기
      <select bind:value={size}>
        {#each ["default", "xs", "sm", "xl"] as item (item)}<option value={item}
            >{item}</option
          >{/each}
      </select>
    </label>
    <label class="grid gap-02"
      >상태
      <select bind:value={status}
        ><option value="default">기본</option><option value="invalid"
          >오류</option
        ><option value="warn">경고</option></select
      >
    </label>
    <label class="grid gap-02"
      >폼 소유자
      <select bind:value={owner}
        ><option value="first">첫 폼</option><option value="second"
          >둘째 폼</option
        ></select
      >
    </label>
    <label class="grid gap-02">필드 이름<input bind:value={fieldName} /></label>
    <label><input type="checkbox" bind:checked={fluid} />Fluid</label>
    <label><input type="checkbox" bind:checked={inline} />Inline</label>
    <label><input type="checkbox" bind:checked={disabled} />입력 비활성</label>
    <label><input type="checkbox" bind:checked={readonly} />읽기 전용</label>
    <label><input type="checkbox" bind:checked={noLabel} />레이블 없음</label>
    <label
      ><input type="checkbox" bind:checked={aiDisabled} />AI 별도 비활성</label
    >
    <label
      ><input type="checkbox" bind:checked={reflectEdited} />수정한 값의
      되돌리기 표시</label
    >
  </div>
  <button
    type="button"
    onclick={() => (selected = selected === "original" ? "edited" : "original")}
    >외부 선택 변경</button
  >
  <button type="button" onclick={() => (nativeEvents = [])}
    >이벤트 지우기</button
  >
  <button type="button" onclick={() => (mounted = !mounted)}>마운트 전환</button
  >
  <button type="button" data-testid="select-ai-before">선택 앞</button>
  <div class="type-body-01 min-inline-0" data-testid="select-ai-frame">
    {#if mounted}
      <SelectAIContractProbe
        {mode}
        {controlProps}
        bind:selected
        aiProps={{
          disabled: aiDisabled,
          revertActive: mode === "revert" || (reflectEdited && modified),
        }}
        onrevert={() => {
          selected = "original";
          reverts++;
        }}
        onaction={() => actions++}
        onremove={() => (mounted = false)}
      />
    {/if}
  </div>
  <button type="button" data-testid="select-ai-after">선택 뒤</button>
  <form
    id="select-ai-form-first"
    onsubmit={submit}
    class="flex flex-wrap gap-03"
  >
    <button type="submit">첫 폼 제출</button><button type="reset"
      >첫 폼 초기화</button
    >
  </form>
  <form
    id="select-ai-form-second"
    onsubmit={submit}
    class="flex flex-wrap gap-03"
  >
    <button type="submit">둘째 폼 제출</button><button type="reset"
      >둘째 폼 초기화</button
    >
  </form>
  <output class="block type-code-01 wrap-anywhere" data-testid="select-ai-state"
    >{JSON.stringify(fixtureState)}</output
  >
</div>
