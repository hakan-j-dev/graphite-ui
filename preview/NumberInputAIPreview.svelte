<script lang="ts">
  import NumberInput from "graphite-ui/NumberInput.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  let mode = $state("ai"),
    size = $state<"sm" | "md" | "xl">("md"),
    value = $state<number | null>(7),
    fluid = $state(false),
    disabled = $state(false),
    readonly = $state(false),
    invalid = $state(false),
    warn = $state(false),
    hideSteppers = $state(false),
    decimal = $state(false),
    localized = $state(false),
    edited = $state(false),
    mounted = $state(true);
  let ref = $state<HTMLInputElement | null>(null),
    inputs = $state(0),
    changes = $state(0),
    reverts = $state(0),
    actions = $state(0),
    steppers = $state(0),
    log = $state<{ detail: number | null; bound: number | null }[]>([]);
  function restore() {
    value = 7;
    edited = false;
    reverts++;
  }
</script>

{#snippet ai()}<AILabel
    size="xl"
    autoAlign
    slugLabel="숫자 생성 근거"
    revertActive={mode === "revert" || edited}
    revertLabel="AI 숫자 복원"
    onrevertclick={restore}
    ><AILabelContent
      ><p>AI 숫자 근거</p>
      <input
        aria-label="AI 숫자 설명 메모"
        data-number-ai-panel-input
      /><AILabelActions
        ><button type="button" onclick={() => actions++}>숫자 제안 확인</button
        ></AILabelActions
      ></AILabelContent
    ></AILabel
  >{/snippet}
{#snippet older()}<AILabel
    size="lg"
    autoAlign
    aiText="이전 AI"
    slugLabel="이전 숫자 근거"
    revertActive={edited || mode === "slug-revert"}
    revertLabel="AI 숫자 복원"
    onrevertclick={restore}
    ><AILabelContent>이전 숫자 근거</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-input-generic>일반 장식</span>{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet field()}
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
  <NumberInput
    id="number-ai-first"
    name="number-first"
    labelText="AI 숫자"
    helperText={fluid ? "" : "숫자 도움말"}
    bind:value
    bind:ref
    {size}
    {fluid}
    {disabled}
    {readonly}
    {invalid}
    invalidText="오류"
    {warn}
    warnText="경고"
    {hideSteppers}
    allowDecimal={decimal}
    locale={localized ? "en-US" : undefined}
    allowEmpty
    min={0}
    max={10000}
    decorator={decoration}
    slug={previous}
    oninput={(event) => {
      inputs++;
      edited = true;
      log = [...log, { detail: event.detail, bound: value }];
    }}
    onchange={() => changes++}
    onstepperclick={() => steppers++}
  />
{/snippet}
<div class="flex min-inline-0 flex-col gap-07">
  <div data-form-spacing="standalone">
    <label
      >숫자 장식<select aria-label="숫자 장식" bind:value={mode}
        >{#each ["none", "ai", "slug", "slug-revert", "both", "generic", "generic-text", "slug-generic", "empty", "revert"] as option (option)}<option
            >{option}</option
          >{/each}</select
      ></label
    >
    <label
      >숫자 크기<select aria-label="숫자 크기" bind:value={size}
        ><option>sm</option><option>md</option><option>xl</option></select
      ></label
    >
    <div class="flex flex-wrap gap-05">
      {#each [{ key: "fluid", label: "Fluid" }, { key: "disabled", label: "비활성" }, { key: "readonly", label: "읽기 전용" }, { key: "invalid", label: "오류" }, { key: "warn", label: "경고" }, { key: "hideSteppers", label: "증감 숨김" }, { key: "decimal", label: "소수" }, { key: "localized", label: "로케일" }, { key: "edited", label: "수정 표시" }, { key: "mounted", label: "입력 표시" }] as option (option.key)}<label
          ><input
            type="checkbox"
            checked={{
              fluid,
              disabled,
              readonly,
              invalid,
              warn,
              hideSteppers,
              decimal,
              localized,
              edited,
              mounted,
            }[option.key]}
            onchange={(event) => {
              const checked = event.currentTarget.checked;
              if (option.key === "fluid") fluid = checked;
              if (option.key === "disabled") disabled = checked;
              if (option.key === "readonly") readonly = checked;
              if (option.key === "invalid") invalid = checked;
              if (option.key === "warn") warn = checked;
              if (option.key === "hideSteppers") hideSteppers = checked;
              if (option.key === "decimal") decimal = checked;
              if (option.key === "localized") localized = checked;
              if (option.key === "edited") edited = checked;
              if (option.key === "mounted") mounted = checked;
            }}
          />{option.label}</label
        >{/each}
    </div>
  </div>
  <form data-testid="number-ai-form" data-form-spacing="standalone">
    {#if mounted}{@render field()}{/if}<button type="reset"
      >숫자 폼 초기화</button
    >
  </form>
  <div class="flex flex-wrap gap-05">
    <button type="button" onclick={() => (value = 0)}>숫자 0 바인딩</button
    ><button type="button" onclick={() => (value = null)}
      >숫자 null 바인딩</button
    ><button type="button" onclick={() => (value = 1234.5)}
      >숫자 외부 바인딩</button
    >
  </div>
  <output data-testid="number-ai-state" class="type-code-01 wrap-anywhere"
    >{JSON.stringify({
      mode,
      size,
      value,
      inputs,
      changes,
      reverts,
      actions,
      steppers,
      ref: !!ref,
      log,
    })}</output
  >
</div>
