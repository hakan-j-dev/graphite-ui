<script lang="ts">
  import FormAIComposition, {
    formAISample,
    type FormAIField,
    type FormAIChoice,
    type FormAIValues,
    type FormAIEdited,
  } from "./FormAIComposition.svelte";
  import type { FormActionEntry } from "graphite-ui/Form.svelte";
  let fluid = $state(false),
    scope = $state<"none" | "all" | "one">("all"),
    individual = $state<FormAIField>("text"),
    disabled = $state(false),
    readonly = $state(false),
    mounted = $state(true);
  let values = $state<FormAIValues>({ ...formAISample }),
    edited = $state<FormAIEdited>({
      text: false,
      area: false,
      number: false,
      date: false,
      dropdown: false,
      combo: false,
      multi: false,
      filterable: false,
      select: false,
    }),
    form = $state<HTMLFormElement | null>(null);
  let invalidFields = $state<FormAIField[]>([]),
    submits = $state(0),
    resets = $state(0),
    explains = $state(0),
    inputs = $state(0),
    changes = $state(0),
    reverts = $state<FormAIField[]>([]),
    payload = $state<Record<string, FormDataEntryValue[]>>({}),
    selections = $state<{ field: FormAIChoice; detail: unknown }[]>([]),
    events = $state<string[]>([]),
    inputLog = $state<{ field: FormAIField | "manual"; value: unknown }[]>([]);
  const validation = (node: HTMLFormElement) => {
    const invalid = (event: Event) => {
      const target = event.target as HTMLInputElement;
      const field = target.name as FormAIField;
      if (
        [
          "text",
          "area",
          "number",
          "date",
          "dropdown",
          "combo",
          "multi",
          "filterable",
          "select",
        ].includes(field) &&
        !invalidFields.includes(field)
      )
        invalidFields = [...invalidFields, field];
      events = [...events, `invalid:${target.id}`];
    };
    node.addEventListener("invalid", invalid, true);
    return {
      destroy() {
        node.removeEventListener("invalid", invalid, true);
      },
    };
  };
  const actions: FormActionEntry[] = [validation];
  function edit(field: FormAIField | "manual", value: unknown) {
    inputs++;
    if (field !== "manual" && field !== "filterable")
      edited = { ...edited, [field]: true };
    invalidFields = invalidFields.filter((item) => item !== field);
    inputLog = [...inputLog, { field, value }];
  }
  function selection(
    field: FormAIChoice,
    detail: { selectedId?: string; selectedIds?: readonly string[] },
  ) {
    const changed =
      field === "multi" || field === "filterable"
        ? JSON.stringify(detail.selectedIds) !==
          JSON.stringify(formAISample[field])
        : detail.selectedId !==
          (field === "combo" ? formAISample.comboId : formAISample.dropdown);
    edited = { ...edited, [field]: changed };
    invalidFields = invalidFields.filter((item) => item !== field);
    selections = [...selections, { field, detail }];
  }
  function revert(field: FormAIField) {
    if (field === "text") values.text = formAISample.text;
    if (field === "area") values.area = formAISample.area;
    if (field === "number") values.number = formAISample.number;
    if (field === "date") values.date = formAISample.date;
    if (field === "dropdown") values.dropdown = formAISample.dropdown;
    if (field === "combo") {
      values.comboId = formAISample.comboId;
      values.combo = formAISample.combo;
    }
    if (field === "multi") values.multi = [...formAISample.multi];
    if (field === "filterable")
      values.filterable = [...formAISample.filterable];
    if (field === "select") values.select = formAISample.select;
    edited = { ...edited, [field]: false };
    reverts = [...reverts, field];
  }
</script>

<section aria-label="Form AI 조합" class="flex min-inline-0 flex-col gap-07">
  <h2 class="type-heading-02">호출자가 조합하는 폼 AI</h2>
  <div data-form-spacing="compact">
    <label><input type="checkbox" bind:checked={fluid} />Fluid 폼</label>
    <fieldset class="border-0 m-0 p-0">
      <legend>AI 적용 범위</legend>
      <div class="flex flex-wrap gap-05">
        <label
          ><input
            type="radio"
            name="form-ai-scope"
            value="none"
            bind:group={scope}
          />없음</label
        ><label
          ><input
            type="radio"
            name="form-ai-scope"
            value="all"
            bind:group={scope}
          />지원 입력 전체</label
        ><label
          ><input
            type="radio"
            name="form-ai-scope"
            value="one"
            bind:group={scope}
          />개별 입력</label
        >
      </div>
    </fieldset>
    <label
      >개별 AI 입력<select aria-label="개별 AI 입력" bind:value={individual}
        ><option value="text">텍스트 값</option><option value="area"
          >여러 줄 값</option
        ><option value="number">숫자 값</option><option value="date"
          >날짜 값</option
        ><option value="dropdown">드롭다운 값</option><option value="combo"
          >콤보박스 값</option
        ><option value="multi">다중 선택 값</option><option value="filterable"
          >검색 다중 선택 값</option
        ><option value="select">셀렉트 값</option></select
      ></label
    >
    <div class="flex flex-wrap gap-05">
      <label><input type="checkbox" bind:checked={disabled} />그룹 비활성</label
      ><label
        ><input type="checkbox" bind:checked={readonly} />지원 입력 읽기 전용</label
      ><label><input type="checkbox" bind:checked={mounted} />폼 표시</label>
    </div>
  </div>
  {#if mounted}<FormAIComposition
      {fluid}
      {scope}
      {individual}
      {disabled}
      {readonly}
      {invalidFields}
      {edited}
      {actions}
      bind:values
      bind:ref={form}
      onedit={edit}
      onselection={selection}
      onchange={() => changes++}
      onrevert={revert}
      onexplain={() => explains++}
      onsubmit={(event) => {
        event.preventDefault();
        submits++;
        const data = new FormData(event.currentTarget);
        payload = Object.fromEntries(
          [...new Set(data.keys())].map((name) => [name, data.getAll(name)]),
        );
        events = [...events, "submit"];
      }}
      onreset={() => {
        resets++;
        events = [...events, "reset"];
      }}
    />{/if}
  <div class="flex flex-wrap gap-05">
    <button
      type="button"
      onclick={() => {
        values.text = "외부 텍스트";
        values.area = "외부 여러 줄";
        values.number = 0;
        values.date = "2026-10-22";
        values.dropdown = "edited";
        values.comboId = "edited";
        values.combo = "직접 선택";
        values.multi = ["edited", "extra"];
        values.filterable = ["edited", "extra"];
        values.select = "edited";
      }}>외부 값 대입</button
    ><button type="button" onclick={() => (values.number = null)}
      >숫자 null 대입</button
    >
  </div>
  <output data-testid="form-ai-state" class="type-code-01 wrap-anywhere"
    >{JSON.stringify({
      fluid,
      scope,
      individual,
      disabled,
      readonly,
      values,
      edited,
      invalidFields,
      submits,
      resets,
      explains,
      inputs,
      changes,
      reverts,
      payload,
      events,
      inputLog,
      selections,
      ref: !!form,
    })}</output
  >
</section>
