<script lang="ts">
  import RadioButton from "graphite-ui/RadioButton.svelte";
  import RadioButtonGroup from "graphite-ui/RadioButtonGroup.svelte";
  import RadioButtonSkeleton from "graphite-ui/RadioButtonSkeleton.svelte";
  const control =
    "type-body-compact-01 border border-border-strong bg-field text-text-primary px-03 py-02 focus:outline focus:outline-1 focus:outline-focus";
  let generation = $state(0);
  let mounted = $state(true);
  let selected = $state<string | number | undefined>();
  let disabled = $state(false);
  let readonly = $state(false);
  let required = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let helper = $state(true);
  let allowDeselect = $state(false);
  let hideLegend = $state(false);
  let hideLabels = $state(false);
  let disabledChoice = $state(false);
  let readonlyChoice = $state(false);
  let custom = $state(false);
  let longLabel = $state(false);
  let numeric = $state(false);
  let name = $state("radio-main");
  let id = $state("controlled-radio-group");
  let orientation = $state<"horizontal" | "vertical">("horizontal");
  let labelPosition = $state<"left" | "right">("right");
  let childPosition = $state<"left" | "right">("right");
  let cancelReset = $state(false);
  let firstRef = $state<HTMLInputElement | null>(null);
  let groupChanges = $state<(string | number | null)[]>([]);
  let events = $state<string[]>([]);
  let submission = $state<[string, FormDataEntryValue][]>([]);
  let implicitA = $state(true);
  let implicitB = $state(false);
  let renamed = $state(false);
  let implicitReadonly = $state(false);
  let independentA = $state(false);
  let independentB = $state(false);
  let initialized = $state<string | number | undefined>();
  let initialChecked = $state(false);
  let crossA = $state(true);
  let crossB = $state(false);
  let nativeA = $state(true);
  let nativeB = $state(false);
  const alpha = $derived(numeric ? 0 : "alpha");
  const beta = $derived(numeric ? 1 : "beta");
  const gamma = $derived(numeric ? 2 : "gamma");
  function reset() {
    generation++;
    mounted = true;
    selected = undefined;
    disabled = false;
    readonly = false;
    required = false;
    invalid = false;
    warn = false;
    helper = true;
    allowDeselect = false;
    hideLegend = false;
    hideLabels = false;
    disabledChoice = false;
    readonlyChoice = false;
    custom = false;
    longLabel = false;
    numeric = false;
    name = "radio-main";
    id = "controlled-radio-group";
    orientation = "horizontal";
    labelPosition = "right";
    childPosition = "right";
    cancelReset = false;
    groupChanges = [];
    events = [];
    submission = [];
    implicitA = true;
    implicitB = false;
    renamed = false;
    implicitReadonly = false;
    independentA = false;
    independentB = false;
    initialized = undefined;
    initialChecked = false;
    crossA = true;
    crossB = false;
    nativeA = true;
    nativeB = false;
  }
</script>

<div class="flex flex-col gap-09">
  <div class="flex flex-wrap gap-03">
    <button class={control} onclick={reset}>라디오 초기화</button>
    <button class={control} onclick={() => (mounted = !mounted)}
      >라디오 마운트 전환</button
    >
    <button class={control} onclick={() => firstRef?.focus()}
      >라디오 참조 포커스</button
    >
  </div>
  <output
    data-testid="radio-state"
    class="type-code-01 block-09 overflow-auto break-all"
    >{JSON.stringify({
      selected: selected ?? null,
      groupChanges,
      events,
      submission,
      implicitA,
      implicitB,
      independentA,
      independentB,
      initialized: initialized ?? null,
      crossA,
      crossB,
      nativeA,
      nativeB,
      refTag: firstRef?.tagName ?? null,
    })}</output
  >
  <section class="flex flex-col gap-05" aria-label="RadioButtonGroup 검증">
    <h2 class="type-heading-02">RadioButtonGroup</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={disabled} />라디오 그룹 비활성</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={readonly} />라디오 그룹 읽기 전용</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={required} />라디오 그룹 필수</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={invalid} />라디오 그룹 오류</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={warn} />라디오 그룹 경고</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={helper} />라디오 그룹 도움말</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={allowDeselect} />선택 해제 허용</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={hideLegend} />라디오 범례 숨기기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={hideLabels} />라디오 라벨 숨기기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={disabledChoice} />두 번째 라디오
        비활성</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={readonlyChoice} />두 번째 라디오
        읽기 전용</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={custom} />라디오 사용자 콘텐츠</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={longLabel} />긴 라디오 라벨</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={numeric} />숫자 라디오 값</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={cancelReset} />라디오 reset 취소</label
      >
      <label class="type-label-01"
        >배치 <select
          class={control}
          aria-label="라디오 배치"
          bind:value={orientation}
          ><option>horizontal</option><option>vertical</option></select
        ></label
      >
      <label class="type-label-01"
        >그룹 라벨 위치 <select
          class={control}
          aria-label="라디오 그룹 라벨 위치"
          bind:value={labelPosition}
          ><option>right</option><option>left</option></select
        ></label
      >
      <label class="type-label-01"
        >자식 라벨 위치 <select
          class={control}
          aria-label="라디오 자식 라벨 위치"
          bind:value={childPosition}
          ><option>right</option><option>left</option></select
        ></label
      >
      <label class="type-label-01"
        >그룹 name <input
          class={control}
          aria-label="라디오 그룹 name"
          bind:value={name}
        /></label
      >
      <label class="type-label-01"
        >그룹 id <input
          class={control}
          aria-label="라디오 그룹 id"
          bind:value={id}
        /></label
      >
      <button class={control} onclick={() => (selected = beta)}
        >라디오 외부 선택</button
      >
      <button class={control} onclick={() => (selected = undefined)}
        >라디오 외부 비우기</button
      >
    </div>
    {#if mounted}{#key generation}
        <form
          id="radio-main-form"
          data-form-spacing="compact"
          onreset={(event) => {
            if (cancelReset) event.preventDefault();
          }}
          onsubmit={(event) => {
            event.preventDefault();
            submission = [...new FormData(event.currentTarget)];
          }}
        >
          <button class={control} type="button">라디오 앞 조작</button>
          <RadioButtonGroup
            bind:selected
            {disabled}
            {readonly}
            {required}
            {invalid}
            {warn}
            {allowDeselect}
            {orientation}
            {labelPosition}
            {name}
            {id}
            {hideLegend}
            legendText="검증용 라디오 그룹"
            helperText={helper ? "라디오 도움말" : ""}
            invalidText="라디오 오류 메시지"
            warnText="라디오 경고 메시지"
            legendChildren={custom ? customLegend : undefined}
            onchange={(event) =>
              (groupChanges = [...groupChanges, event.detail ?? null])}
            data-testid="controlled-radio-group"
            class="radio-group-native"
            onclick={() => (events = [...events, "group-click"])}
          >
            <RadioButton
              bind:ref={firstRef}
              value={alpha}
              id="radio-alpha"
              name="child-radio-name"
              labelText={longLabel
                ? "긴 라디오 라벨이 여러 줄로 바뀌어도 원형 표시는 첫 줄 위쪽에 맞춰져야 합니다."
                : "라디오 첫째"}
              hideLabel={hideLabels}
              labelPosition={childPosition}
              labelChildren={custom ? customLabel : undefined}
              data-testid="controlled-radio-alpha"
              class="radio-native"
              onfocus={() => (events = [...events, "focus"])}
              onblur={() => (events = [...events, "blur"])}
              onchange={() => (events = [...events, "native-change"])}
            />
            <RadioButton
              value={beta}
              labelText="라디오 둘째"
              disabled={disabledChoice}
              readonly={readonlyChoice}
              hideLabel={hideLabels}
            />
            <RadioButton
              value={gamma}
              labelText="라디오 셋째"
              hideLabel={hideLabels}
            />
          </RadioButtonGroup>
          <div class="flex flex-wrap gap-03">
            <button class={control} type="submit">라디오 폼 제출</button><button
              class={control}
              type="reset">라디오 폼 reset</button
            ><button class={control} type="button">라디오 다음 조작</button>
          </div>
        </form>
      {/key}{/if}
  </section>
  <section class="flex flex-col gap-05" aria-label="독립 RadioButton 검증">
    <h2 class="type-heading-02">이름으로 묶는 독립 라디오</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={renamed} />두 번째 이름 분리</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={implicitReadonly} />독립 라디오
        읽기 전용</label
      >
      <button class={control} onclick={() => (implicitA = true)}
        >독립 첫째 외부 선택</button
      >
    </div>
    {#if mounted}{#key generation}
        <form id="radio-implicit-form" data-form-spacing="compact">
          <RadioButton
            name="implicit-radio"
            value="one"
            bind:checked={implicitA}
            readonly={implicitReadonly}
            labelText="독립 첫째"
          />
          <RadioButton
            name={renamed ? "separate-radio" : "implicit-radio"}
            value="two"
            bind:checked={implicitB}
            readonly={implicitReadonly}
            labelText="독립 둘째"
          />
          <button class={control} type="reset">독립 라디오 reset</button>
        </form>
        <div data-testid="nameless-radios">
          <RadioButton
            bind:checked={independentA}
            value="a"
            aria-label="이름 없는 첫째"
          />
          <RadioButton
            bind:checked={independentB}
            value="b"
            aria-label="이름 없는 둘째"
          />
        </div>
      {/key}{/if}
  </section>
  <section class="flex flex-col gap-05" aria-label="초기 자식 선택 검증">
    <h2 class="type-heading-02">자식 checked 초기값</h2>
    <button
      class={control}
      onclick={() => {
        initialized = undefined;
        initialChecked = true;
        generation++;
      }}>자식 checked로 다시 생성</button
    >
    {#if mounted}{#key generation}
        <RadioButtonGroup
          bind:selected={initialized}
          legendText="초기 선택 그룹"
          data-testid="initialized-radio-group"
        >
          <RadioButton value="first" labelText="초기 첫째" />
          <RadioButton
            value="second"
            checked={initialChecked}
            labelText="초기 둘째"
          />
        </RadioButtonGroup>
      {/key}{/if}
  </section>
  <section class="flex flex-col gap-05" aria-label="같은 이름의 폼 경계">
    <h2 class="type-heading-02">고정 원본의 폼 경계</h2>
    {#if mounted}{#key generation}
        <form data-form-spacing="compact">
          <RadioButton
            name="cross-form-radio"
            value="a"
            bind:checked={crossA}
            labelText="원본 계약 폼 A"
          /><label class="type-body-compact-01"
            ><input
              type="radio"
              name="native-cross-form"
              checked={nativeA}
              onchange={(event) => (nativeA = event.currentTarget.checked)}
            />네이티브 폼 A</label
          >
        </form>
        <form data-form-spacing="compact">
          <RadioButton
            name="cross-form-radio"
            value="b"
            bind:checked={crossB}
            labelText="원본 계약 폼 B"
          /><label class="type-body-compact-01"
            ><input
              type="radio"
              name="native-cross-form"
              checked={nativeB}
              onchange={(event) => (nativeB = event.currentTarget.checked)}
            />네이티브 폼 B</label
          >
        </form>
      {/key}{/if}
  </section>
  <section class="flex flex-col gap-05" aria-label="RadioButtonSkeleton 검증">
    <h2 class="type-heading-02">RadioButtonSkeleton</h2>
    <RadioButtonSkeleton
      data-testid="radio-skeleton"
      class="radio-skeleton-native"
      onclick={() => (events = [...events, "skeleton-click"])}
    />
    <RadioButtonGroup orientation="vertical" legendText="세로 Skeleton 그룹"
      ><RadioButtonSkeleton /><RadioButtonSkeleton /></RadioButtonGroup
    >
  </section>
</div>
{#snippet customLegend()}<strong data-testid="radio-custom-legend"
    >사용자 라디오 범례</strong
  >{/snippet}
{#snippet customLabel()}<strong data-testid="radio-custom-label"
    >사용자 라디오 라벨</strong
  >{/snippet}
