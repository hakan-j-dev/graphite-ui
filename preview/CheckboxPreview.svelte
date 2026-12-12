<script lang="ts">
  import Checkbox from "graphite-ui/Checkbox.svelte";
  import CheckboxGroup from "graphite-ui/CheckboxGroup.svelte";
  import CheckboxSkeleton from "graphite-ui/CheckboxSkeleton.svelte";
  const control =
    "type-body-compact-01 border border-border-strong bg-field text-text-primary px-03 py-02 focus:outline focus:outline-1 focus:outline-focus";
  let generation = $state(0);
  let mounted = $state(true);
  let checked = $state(false);
  let indeterminate = $state(false);
  let disabled = $state(false);
  let readonly = $state(false);
  let required = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let helper = $state(true);
  let hideLabel = $state(false);
  let decorative = $state(false);
  let noMargin = $state(false);
  let skeleton = $state(false);
  let custom = $state(false);
  let longLabel = $state(false);
  let title = $state("");
  let value = $state<string | number | null>("single");
  let groupSelected = $state<readonly (string | number)[]>([1]);
  let standalone = $state<readonly string[]>(["a"]);
  let groupReadonly = $state(false);
  let groupDisabled = $state(false);
  let groupRequired = $state(false);
  let groupInvalid = $state(false);
  let groupWarn = $state(false);
  let groupHidden = $state(false);
  let groupCustom = $state(false);
  let groupOrientation = $state<"horizontal" | "vertical">("vertical");
  let groupName = $state("group-choice");
  let groupId = $state("controlled-checkbox-group");
  let childValue = $state<string | number>(1);
  let childInvalid = $state(false);
  let childWarn = $state(false);
  let externalChecked = $state(false);
  let cancelReset = $state(false);
  let inputRef = $state<HTMLInputElement | null>(null);
  let events = $state<string[]>([]);
  let checks = $state<boolean[]>([]);
  let childChecks = $state<string[]>([]);
  let groupChanges = $state<readonly (readonly (string | number)[])[]>([]);
  let submission = $state<[string, FormDataEntryValue][]>([]);
  const immutable = ["fixed"] as const;
  function reset() {
    generation++;
    mounted = true;
    checked = false;
    indeterminate = false;
    disabled = false;
    readonly = false;
    required = false;
    invalid = false;
    warn = false;
    helper = true;
    hideLabel = false;
    decorative = false;
    noMargin = false;
    skeleton = false;
    custom = false;
    longLabel = false;
    title = "";
    value = "single";
    groupSelected = [1];
    standalone = ["a"];
    groupReadonly = false;
    groupDisabled = false;
    groupRequired = false;
    groupInvalid = false;
    groupWarn = false;
    groupHidden = false;
    groupCustom = false;
    groupOrientation = "vertical";
    groupName = "group-choice";
    groupId = "controlled-checkbox-group";
    childValue = 1;
    childInvalid = false;
    childWarn = false;
    externalChecked = false;
    cancelReset = false;
    events = [];
    checks = [];
    childChecks = [];
    groupChanges = [];
    submission = [];
  }
</script>

<div class="flex flex-col gap-09">
  <div class="flex flex-wrap gap-03">
    <button class={control} onclick={reset}>체크박스 초기화</button>
    <button class={control} onclick={() => (mounted = !mounted)}
      >체크박스 마운트 전환</button
    >
    <button class={control} onclick={() => inputRef?.focus()}
      >체크박스 참조 포커스</button
    >
  </div>
  <section aria-label="독립 Checkbox 검증" class="flex flex-col gap-05">
    <h2 class="type-heading-02">독립 Checkbox</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked />외부 checked</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={indeterminate} />부분 선택</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={disabled} />Checkbox 비활성</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={readonly} />Checkbox 읽기 전용</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={required} />Checkbox 필수</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={invalid} />Checkbox 오류</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={warn} />Checkbox 경고</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={helper} />Checkbox 도움말</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={hideLabel} />라벨 숨기기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={decorative} />장식 입력</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={noMargin} />외부 여백 제거</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={skeleton} />Checkbox skeleton prop</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={custom} />Checkbox 사용자 콘텐츠</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={longLabel} />긴 Checkbox 라벨</label
      >
      <label class="type-label-01"
        >명시적 제목 <input
          class={control}
          aria-label="Checkbox 제목"
          bind:value={title}
        /></label
      >
      <label class="type-label-01"
        >제출값 <select class={control} aria-label="Checkbox 값" bind:value
          ><option value="single">문자</option><option value={0}>숫자 0</option
          ><option value="">빈 문자열</option><option value={null}>null</option
          ></select
        ></label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={cancelReset} />폼 reset 취소</label
      >
    </div>
    {#if mounted}{#key generation}
        <form
          id="checkbox-form"
          data-form-spacing="compact"
          onreset={(event) => {
            if (cancelReset) event.preventDefault();
          }}
          onsubmit={(event) => {
            event.preventDefault();
            submission = [...new FormData(event.currentTarget)];
          }}
        >
          <Checkbox
            bind:checked
            bind:indeterminate
            bind:ref={inputRef}
            {disabled}
            {readonly}
            {required}
            {invalid}
            {warn}
            {hideLabel}
            {decorative}
            {noMargin}
            {skeleton}
            {value}
            id="checkbox-single"
            name="single-choice"
            labelText={longLabel
              ? "긴 체크박스 라벨의 줄바꿈과 체크 표시의 위쪽 정렬을 확인하기 위해 여러 단어를 이어서 표시합니다."
              : "검증용 체크박스"}
            helperText={helper ? "독립 도움말" : ""}
            invalidText="독립 오류"
            warnText="독립 경고"
            title={title || undefined}
            labelChildren={custom ? customLabel : undefined}
            decorator={custom ? decorator : undefined}
            class="checkbox-native-class"
            data-testid="controlled-checkbox"
            inputProps={{
              "data-testid": "controlled-checkbox-input",
              "aria-describedby": "checkbox-extra-description",
              oninput: () => (events = [...events, "input-prop"]),
              onclick: () => (events = [...events, "input-click"]),
            }}
            oncheck={(event) => (checks = [...checks, event.detail])}
            onchange={() => (events = [...events, "change"])}
            onclick={() => (events = [...events, "click"])}
            onfocus={() => (events = [...events, "focus"])}
            onblur={() => (events = [...events, "blur"])}
            onmouseenter={() => (events = [...events, "mouseenter"])}
            onmouseleave={() => (events = [...events, "mouseleave"])}
          />
          <p
            id="checkbox-extra-description"
            class="type-helper-text-01 text-text-helper"
          >
            호출자가 제공한 설명
          </p>
          <div class="flex flex-wrap gap-03">
            <button class={control} type="submit">Checkbox 폼 제출</button
            ><button class={control} type="reset">Checkbox 폼 reset</button>
          </div>
        </form>
        <Checkbox
          bind:checked={externalChecked}
          form="checkbox-form"
          name="outside-choice"
          value="outside"
          labelText="외부 폼 체크박스"
        />
      {/key}{/if}
  </section>
  <section aria-label="CheckboxGroup 검증" class="flex flex-col gap-05">
    <h2 class="type-heading-02">CheckboxGroup과 배열 선택</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupReadonly} />그룹 읽기 전용</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupDisabled} />그룹 비활성</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupRequired} />그룹 필수</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupInvalid} />그룹 오류</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupWarn} />그룹 경고</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupHidden} />범례 숨기기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={groupCustom} />그룹 사용자 콘텐츠</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={childInvalid} />자식 오류</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={childWarn} />자식 경고</label
      >
      <label class="type-label-01"
        >그룹 배치 <select
          class={control}
          aria-label="CheckboxGroup 배치"
          bind:value={groupOrientation}
          ><option>vertical</option><option>horizontal</option></select
        ></label
      >
      <label class="type-label-01"
        >그룹 이름 <input
          class={control}
          aria-label="CheckboxGroup name"
          bind:value={groupName}
        /></label
      >
      <label class="type-label-01"
        >그룹 ID <input
          class={control}
          aria-label="CheckboxGroup id"
          bind:value={groupId}
        /></label
      >
      <button class={control} onclick={() => (groupSelected = [2, "1"])}
        >그룹 외부 값</button
      >
      <button class={control} onclick={() => (groupSelected = [])}
        >그룹 외부 비우기</button
      >
      <button
        class={control}
        onclick={() => (childValue = childValue === 1 ? "1" : 1)}
        >자식 값 타입 변경</button
      >
    </div>
    {#if mounted}{#key generation}
        <form
          id="checkbox-group-form"
          data-form-spacing="compact"
          onreset={(event) => {
            if (cancelReset) event.preventDefault();
          }}
          onsubmit={(event) => {
            event.preventDefault();
            submission = [...new FormData(event.currentTarget)];
          }}
        >
          <CheckboxGroup
            bind:selected={groupSelected}
            name={groupName}
            id={groupId}
            readonly={groupReadonly}
            disabled={groupDisabled}
            required={groupRequired}
            invalid={groupInvalid}
            warn={groupWarn}
            orientation={groupOrientation}
            hideLegend={groupHidden}
            legendText="검증용 체크박스 그룹"
            helperText="그룹 도움말"
            invalidText="그룹 오류 메시지"
            warnText="그룹 경고 메시지"
            legendChildren={groupCustom ? customLegend : undefined}
            decorator={groupCustom ? decorator : undefined}
            onchange={(event) =>
              (groupChanges = [...groupChanges, [...event.detail]])}
            data-testid="controlled-checkbox-group"
          >
            <Checkbox
              value={childValue}
              labelText="숫자 항목"
              name="child-name"
              id="checkbox-number"
              helperText="자식 도움말"
              invalid={childInvalid}
              invalidText="자식 오류 메시지"
              warn={childWarn}
              warnText="자식 경고 메시지"
              oncheck={(event) =>
                (childChecks = [...childChecks, `number:${event.detail}`])}
            />
            <Checkbox
              value={2}
              labelText="두 번째 항목"
              oncheck={(event) =>
                (childChecks = [...childChecks, `two:${event.detail}`])}
            />
            <Checkbox value="1" labelText="문자 항목" />
            <Checkbox value="disabled" disabled labelText="비활성 항목" />
            <Checkbox value="readonly" readonly labelText="읽기 전용 항목" />
          </CheckboxGroup>
          <div class="flex flex-wrap gap-03">
            <button class={control} type="submit">그룹 폼 제출</button><button
              class={control}
              type="reset">그룹 폼 reset</button
            >
          </div>
        </form>
        <div data-testid="standalone-checkbox-array">
          <Checkbox bind:group={standalone} value="a" labelText="배열 A" />
          <Checkbox bind:group={standalone} value="b" labelText="배열 B" />
          <Checkbox
            bind:group={standalone}
            value="a"
            labelText="배열 A 중복값"
          />
        </div>
        <CheckboxGroup selected={immutable} legendText="읽기 전용 배열 타입"
          ><Checkbox value="fixed" labelText="고정 배열 항목" /></CheckboxGroup
        >
      {/key}{/if}
  </section>
  <section aria-label="CheckboxSkeleton 검증" class="flex flex-col gap-05">
    <h2 class="type-heading-02">독립 Skeleton</h2>
    <CheckboxSkeleton
      data-testid="checkbox-skeleton"
      class="checkbox-skeleton-native"
      onclick={() => (events = [...events, "skeleton-click"])}
    />
  </section>
  <!-- 상태 로그는 blur 때 높이가 변한다. 조작 중인 체크박스가 밀리지 않도록 뒤에 둔다. -->
  <output data-testid="checkbox-state" class="type-code-01 break-all"
    >{JSON.stringify({
      checked,
      indeterminate,
      groupSelected,
      standalone,
      externalChecked,
      events,
      checks,
      childChecks,
      groupChanges,
      submission,
      refTag: inputRef?.tagName ?? null,
    })}</output
  >
</div>
{#snippet customLabel()}<strong data-testid="checkbox-custom-label"
    >사용자 체크박스 라벨</strong
  >{/snippet}
{#snippet customLegend()}<strong data-testid="checkbox-custom-legend"
    >사용자 그룹 범례</strong
  >{/snippet}
{#snippet decorator()}<button
    type="button"
    class={control}
    data-testid="checkbox-decorator">장식 조작</button
  >{/snippet}
