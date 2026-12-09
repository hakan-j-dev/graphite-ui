<script lang="ts">
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import DropdownAIContractProbe from "./DropdownAIContractProbe.svelte";
  const items = [
    { id: "original", text: "AI 제안" },
    { id: "edited", text: "직접 선택" },
    { id: "disabled", text: "선택 불가", disabled: true },
    { id: "long", text: "긴 AI 담당자 이름과 상세 표시 ".repeat(12) },
  ];
  let selected = $state<string | undefined>("original");
  let comboSelected = $state<string | undefined>("original");
  let value = $state("AI 제안");
  let decorated = $state(true);
  let disabled = $state(false);
  let readonly = $state(false);
  let childDisabled = $state(false);
  let fluid = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let clearable = $state(true);
  let shown = $state(true);
  let mode = $state("ai");
  let component = $state<"dropdown" | "combo">("dropdown");
  let dropdownRef = $state<HTMLButtonElement | null>(null);
  let comboRef = $state<HTMLInputElement | null>(null);
  let actions = $state(0);
  let dropdownReverts = $state(0);
  let comboReverts = $state(0);
  let events = $state<string[]>([]);
  let serialized = $state<[string, FormDataEntryValue][]>([]);
  const dropdownEdited = $derived(selected !== "original");
  const comboEdited = $derived(
    comboSelected !== "original" || value !== "AI 제안",
  );
</script>

<h1 class="type-heading-04">Dropdown과 ComboBox의 AI 장식</h1>
<div class="flex flex-wrap" data-form-spacing="contained">
  {#each [{ name: "AI 장식 표시", get: () => decorated, set: (next: boolean) => (decorated = next) }, { name: "목록 비활성", get: () => disabled, set: (next: boolean) => (disabled = next) }, { name: "목록 읽기 전용", get: () => readonly, set: (next: boolean) => (readonly = next) }, { name: "AI disabled 전달", get: () => childDisabled, set: (next: boolean) => (childDisabled = next) }, { name: "Fluid 목록", get: () => fluid, set: (next: boolean) => (fluid = next) }, { name: "목록 오류", get: () => invalid, set: (next: boolean) => (invalid = next) }, { name: "목록 경고", get: () => warn, set: (next: boolean) => (warn = next) }, { name: "Dropdown 해제 제공", get: () => clearable, set: (next: boolean) => (clearable = next) }, { name: "목록 표시", get: () => shown, set: (next: boolean) => (shown = next) }] as option (option.name)}
    <label
      ><input
        type="checkbox"
        checked={option.get()}
        onchange={(event) => option.set(event.currentTarget.checked)}
      />{option.name}</label
    >
  {/each}
  <button
    type="button"
    onclick={() => {
      selected = "edited";
      comboSelected = "edited";
      value = "직접 선택";
    }}>외부 선택 지정</button
  >
  <button type="button" onclick={() => (selected = "long")}
    >긴 AI 선택 지정</button
  >
  <button
    type="button"
    onclick={() => {
      selected = "original";
      comboSelected = "original";
      value = "AI 제안";
    }}>AI 기준값 지정</button
  >
  <button type="button" onclick={() => (events = [])}>목록 이벤트 비우기</button
  >
  <button
    type="button"
    onclick={() => {
      const form = document.getElementById("dropdown-ai-form");
      if (form instanceof HTMLFormElement)
        serialized = [...new FormData(form).entries()];
    }}>AI 목록 폼 값</button
  >
</div>
<form
  id="dropdown-ai-form"
  onsubmit={(event) => event.preventDefault()}
  class="flex flex-col gap-07"
>
  {#if shown}
    <section aria-label="AI 단일 선택" class="min-inline-0">
      <Dropdown
        id="interactive-dropdown-ai"
        name="driver"
        labelText="AI 담당자 선택"
        label="선택"
        {items}
        bind:selectedId={selected}
        bind:ref={dropdownRef}
        {disabled}
        {readonly}
        {fluid}
        {invalid}
        invalidText="담당자 오류"
        {warn}
        warnText="담당자 경고"
        {clearable}
        decorator={decorated ? dropdownDecoration : undefined}
        onselect={() => events.push("dropdown:select")}
        onchange={() => events.push("dropdown:change")}
        onclear={() => events.push("dropdown:clear")}
        onclose={(event) =>
          events.push(`dropdown:close:${event.detail.trigger}`)}
      />
    </section>
    <section aria-label="AI 검색 선택" class="min-inline-0">
      <ComboBox
        id="interactive-combo-ai"
        name="driverSearch"
        labelText="AI 담당자 검색"
        {items}
        bind:selectedId={comboSelected}
        bind:value
        bind:ref={comboRef}
        {disabled}
        {readonly}
        {fluid}
        {invalid}
        invalidText="검색 오류"
        {warn}
        warnText="검색 경고"
        decorator={decorated ? comboDecoration : undefined}
        onselect={() => events.push("combo:select")}
        oninput={() => events.push("combo:input")}
        onchange={() => events.push("combo:change")}
        onclear={() => events.push("combo:clear")}
        onclose={(event) => events.push(`combo:close:${event.detail.trigger}`)}
      />
    </section>
  {/if}
</form>
<output data-testid="dropdown-ai-state" class="block wrap-anywhere"
  >{JSON.stringify({
    selected,
    comboSelected,
    value,
    dropdownEdited,
    comboEdited,
    dropdownReverts,
    comboReverts,
    actions,
    events,
    serialized,
    dropdownRef: !!dropdownRef,
    comboRef: !!comboRef,
  })}</output
>
<div class="flex flex-wrap" data-form-spacing="contained">
  <label
    >AI 목록 원본 <select aria-label="AI 목록 원본" bind:value={component}
      ><option value="dropdown">Dropdown</option><option value="combo"
        >ComboBox</option
      ></select
    ></label
  >
  <label
    >목록 장식 방식 <select aria-label="목록 장식 방식" bind:value={mode}
      >{#each ["ai", "slug", "both", "generic", "generic-text", "generic-button", "slug-generic", "empty", "wrapped", "inline-ai", "none"] as option (option)}<option
          value={option}>{option}</option
        >{/each}</select
    ></label
  >
</div>
<section data-testid="dropdown-ai-probe">
  <DropdownAIContractProbe {component} {mode} />
</section>

{#snippet dropdownDecoration()}
  <AILabel
    size="lg"
    slugLabel="담당자 제안 근거"
    revertActive={dropdownEdited}
    revertLabel="AI 담당자 복원"
    disabled={childDisabled}
    onrevertclick={() => {
      dropdownReverts++;
      selected = "original";
    }}
  >
    <AILabelContent
      ><p>담당자 제안 설명</p>
      <AILabelActions
        ><button type="button" onclick={() => actions++}
          >담당자 근거 확인</button
        ></AILabelActions
      ></AILabelContent
    >
  </AILabel>
{/snippet}
{#snippet comboDecoration()}
  <AILabel
    size="lg"
    slugLabel="검색 제안 근거"
    revertActive={comboEdited}
    revertLabel="AI 검색값 복원"
    disabled={childDisabled}
    onrevertclick={() => {
      comboReverts++;
      comboSelected = "original";
      value = "AI 제안";
    }}
  >
    <AILabelContent
      ><p>검색 제안 설명</p>
      <AILabelActions
        ><button type="button" onclick={() => actions++}>검색 근거 확인</button
        ></AILabelActions
      ></AILabelContent
    >
  </AILabel>
{/snippet}
