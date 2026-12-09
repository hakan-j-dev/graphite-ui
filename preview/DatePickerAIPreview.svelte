<script lang="ts">
  import DatePicker from "graphite-ui/DatePicker.svelte";
  import DatePickerInput from "graphite-ui/DatePickerInput.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import type { DatePickerType } from "graphite-ui/date-picker.js";
  import type { Instance } from "flatpickr/dist/types/instance";
  let type = $state<DatePickerType>("single"),
    mode = $state("ai"),
    fluid = $state(false),
    disabled = $state(false),
    readonly = $state(false),
    invalid = $state(false),
    warn = $state(false),
    alternate = $state(false),
    clearable = $state(false),
    mounted = $state(true),
    edited = $state(false);
  let value = $state("10/29/2026"),
    from = $state("10/20/2026"),
    to = $state("10/29/2026"),
    open = $state(false),
    calendar = $state<Instance | null>(null),
    inputRef = $state<HTMLInputElement | null>(null),
    inputs = $state(0),
    changes = $state(0),
    reverts = $state(0),
    actions = $state(0);
  let original = $state.raw<Instance | null>(null),
    originalKeys = $state<string[]>([]),
    originalConstructor = $state<Instance["constructor"]>();
  function ready(_dates: Date[], _value: string, instance: Instance) {
    original = instance;
    originalKeys = Reflect.ownKeys(instance).map(String).sort();
    originalConstructor = instance.constructor;
  }
  function restore() {
    value = "10/29/2026";
    from = "10/20/2026";
    to = "10/29/2026";
    edited = false;
    reverts++;
  }
</script>

{#snippet ai()}<AILabel
    size="xl"
    autoAlign
    slugLabel="날짜 생성 근거"
    revertActive={mode === "revert" || edited}
    revertLabel="AI 날짜 복원"
    onrevertclick={restore}
    ><AILabelContent
      ><p>AI 날짜 근거</p>
      <input
        aria-label="AI 설명 메모"
        data-date-ai-panel-input
      /><AILabelActions
        ><button type="button" onclick={() => actions++}>날짜 제안 확인</button
        ></AILabelActions
      ></AILabelContent
    ></AILabel
  >{/snippet}
{#snippet older()}<AILabel
    size="lg"
    autoAlign
    aiText="이전 AI"
    slugLabel="이전 날짜 근거"
    revertActive={mode === "slug-revert"}
    ><AILabelContent>이전 날짜 근거</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-input-generic>일반 장식</span>{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet fields()}
  {@const decoration =
    mode === "none"
      ? undefined
      : mode === "generic"
        ? generic
        : mode === "generic-text"
          ? genericText
          : mode === "empty"
            ? empty
            : ai}
  {@const previous =
    mode === "slug-generic"
      ? generic
      : mode === "slug" || mode === "both" || mode === "slug-revert"
        ? older
        : undefined}
  <DatePicker
    data-testid="date-ai-picker"
    datePickerType={type}
    {fluid}
    {clearable}
    dateFormat="m/d/Y"
    displayFormat={alternate ? "F j, Y" : undefined}
    bind:value
    bind:valueFrom={from}
    bind:valueTo={to}
    bind:calendar
    bind:open
    flatpickrProps={{ static: true, onReady: ready }}
    initialMonth="10/01/2026"
    onchange={() => changes++}
  >
    <DatePickerInput
      id="date-ai-first"
      name="date-first"
      labelText="AI 날짜"
      helperText="날짜 도움말"
      placeholder="mm/dd/yyyy"
      pattern="[0-9]+(?:/[0-9]+)*"
      bind:ref={inputRef}
      {disabled}
      {readonly}
      {invalid}
      invalidText="오류"
      {warn}
      warnText="경고"
      decorator={decoration}
      slug={previous}
      oninput={() => {
        inputs++;
        edited = true;
      }}
    />
    {#if type === "range"}<DatePickerInput
        id="date-ai-second"
        name="date-second"
        labelText="AI 종료 날짜"
        helperText="날짜 도움말"
        placeholder="mm/dd/yyyy"
        pattern="[0-9]+(?:/[0-9]+)*"
        {disabled}
        {readonly}
        {invalid}
        invalidText="오류"
        {warn}
        warnText="경고"
        decorator={decoration}
        slug={previous}
      />{/if}
  </DatePicker>
{/snippet}
<div class="flex min-inline-0 flex-col gap-07">
  <div data-form-spacing="standalone">
    <label
      >날짜 종류<select aria-label="날짜 종류" bind:value={type}
        ><option>simple</option><option>single</option><option>range</option
        ><option>month</option><option>year</option><option>week</option><option
          >multiple</option
        ></select
      ></label
    >
    <label
      >날짜 장식<select aria-label="날짜 장식" bind:value={mode}
        >{#each ["none", "ai", "slug", "slug-revert", "both", "generic", "generic-text", "slug-generic", "empty", "revert"] as option (option)}<option
            >{option}</option
          >{/each}</select
      ></label
    >
    <div class="flex flex-wrap gap-05">
      {#each [{ key: "fluid", label: "Fluid" }, { key: "disabled", label: "비활성" }, { key: "readonly", label: "읽기 전용" }, { key: "invalid", label: "오류" }, { key: "warn", label: "경고" }, { key: "alternate", label: "표시 형식" }, { key: "clearable", label: "지우기" }, { key: "mounted", label: "입력 표시" }, { key: "edited", label: "수정 표시" }] as option (option.key)}<label
          ><input
            type="checkbox"
            checked={{
              fluid,
              disabled,
              readonly,
              invalid,
              warn,
              alternate,
              clearable,
              mounted,
              edited,
            }[option.key]}
            onchange={(event) => {
              const checked = event.currentTarget.checked;
              if (option.key === "fluid") fluid = checked;
              if (option.key === "disabled") disabled = checked;
              if (option.key === "readonly") readonly = checked;
              if (option.key === "invalid") invalid = checked;
              if (option.key === "warn") warn = checked;
              if (option.key === "alternate") alternate = checked;
              if (option.key === "clearable") clearable = checked;
              if (option.key === "mounted") mounted = checked;
              if (option.key === "edited") edited = checked;
            }}
          />{option.label}</label
        >{/each}
    </div>
  </div>
  <form data-testid="date-ai-form" data-form-spacing="standalone">
    {#if mounted}{@render fields()}{/if}<button type="reset"
      >날짜 폼 초기화</button
    >
  </form>
  <div class="flex flex-wrap gap-05">
    <button
      type="button"
      onclick={() => {
        value = "10/22/2026";
        from = "10/12/2026";
        to = "10/16/2026";
      }}>날짜 외부 바인딩</button
    ><button type="button" onclick={() => (open = !open)}>날짜 달력 전환</button
    >
  </div>
  <output data-testid="date-ai-state" class="type-code-01 wrap-anywhere"
    >{JSON.stringify({
      type,
      mode,
      value,
      from,
      to,
      open,
      inputs,
      changes,
      reverts,
      actions,
      ref: !!inputRef,
      ready: !!calendar,
      sameInstance: original === calendar,
      sameKeys:
        !!calendar &&
        JSON.stringify(Reflect.ownKeys(calendar).map(String).sort()) ===
          JSON.stringify(originalKeys),
      sameConstructor: calendar?.constructor === originalConstructor,
    })}</output
  >
</div>
