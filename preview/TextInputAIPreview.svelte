<script lang="ts">
  import TextInput from "graphite-ui/TextInput.svelte";
  import TextArea from "graphite-ui/TextArea.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import Toggletip from "graphite-ui/Toggletip.svelte";
  import TextInputAIContractProbe from "./TextInputAIContractProbe.svelte";
  import type {
    TextInputSize,
    TextInputValue,
  } from "graphite-ui/text-input.js";

  const AI_INPUT = "AI 제안 이름";
  const AI_AREA = "AI 제안 설명\n둘째 줄";
  let value = $state<TextInputValue>(AI_INPUT);
  let area = $state<string | null>(AI_AREA);
  let inputRef = $state<HTMLInputElement | null>(null);
  let areaRef = $state<HTMLTextAreaElement | null>(null);
  let showFields = $state(true);
  let showDecoration = $state(true);
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let fluid = $state(false);
  let inline = $state(false);
  let childDisabled = $state(false);
  let overrideRevert = $state(false);
  let size = $state<TextInputSize | "default">("default");
  let owner = $state("input-ai-form-a");
  let inputName = $state("ai-title");
  let probeMode = $state("ai");
  let probeComponent = $state<"input" | "area">("input");
  let nested = $state(false);
  let inputEvents = $state(0);
  let areaEvents = $state(0);
  let inputChanges = $state(0);
  let areaChanges = $state(0);
  let inputReverts = $state(0);
  let areaReverts = $state(0);
  let overrides = $state(0);
  let actions = $state(0);
  let resetsA = $state(0);
  let resetsB = $state(0);
  let serialized = $state<string[][]>([]);
  let inputLog = $state<{ detail: TextInputValue; bound: TextInputValue }[]>(
    [],
  );
  const inputEdited = $derived(value !== AI_INPUT);
  const areaEdited = $derived(area !== AI_AREA);
  const controls = [
    { label: "xs", value: "xs" },
    { label: "sm", value: "sm" },
    { label: "기본", value: "default" },
    { label: "xl", value: "xl" },
  ];
</script>

<div class="flex flex-col gap-09">
  <section data-form-spacing="compact">
    <h2 class="type-heading-02">입력 AI 장식과 호출자의 되돌리기</h2>
    <p>
      이 예시가 AI 기준값과 수정 여부를 소유한다. 입력 본체는 전달받은 값과
      장식을 표시한다.
    </p>
    <div class="flex-wrap" data-form-spacing="compact">
      <label><input type="checkbox" bind:checked={disabled} />입력 비활성</label
      >
      <label
        ><input type="checkbox" bind:checked={readonly} />입력 읽기 전용</label
      >
      <label><input type="checkbox" bind:checked={invalid} />입력 오류</label>
      <label><input type="checkbox" bind:checked={warn} />입력 경고</label>
      <label><input type="checkbox" bind:checked={fluid} />입력 Fluid</label>
      <label><input type="checkbox" bind:checked={inline} />한 줄 Inline</label>
      <label
        ><input type="checkbox" bind:checked={childDisabled} />AI disabled 전달</label
      >
      <label
        ><input type="checkbox" bind:checked={overrideRevert} />되돌리기 onclick
        재지정</label
      >
      <label
        ><input type="checkbox" bind:checked={showDecoration} />AI 장식 표시</label
      >
      <label><input type="checkbox" bind:checked={showFields} />입력 표시</label
      >
      <label
        >입력 크기<select aria-label="AI 입력 크기" bind:value={size}>
          {#each controls as item (item.value)}<option value={item.value}
              >{item.label}</option
            >{/each}
        </select></label
      >
      <label
        >소유 폼<select aria-label="AI 소유 폼" bind:value={owner}>
          <option value="input-ai-form-a">A</option><option
            value="input-ai-form-b">B</option
          >
        </select></label
      >
      <label
        >입력 이름<select aria-label="AI 입력 이름" bind:value={inputName}>
          <option value="ai-title">ai-title</option><option
            value="renamed-title">renamed-title</option
          >
        </select></label
      >
    </div>
    <div class="flex flex-wrap gap-05">
      <button
        type="button"
        onclick={() => {
          value = AI_INPUT;
          area = AI_AREA;
        }}>AI 기준값 지정</button
      >
      <button
        type="button"
        onclick={() => {
          value = "외부 값";
          area = "외부 설명";
        }}>외부 값 지정</button
      >
      <button type="button" onclick={() => inputRef?.focus()}
        >AI 입력 참조 포커스</button
      >
      <button
        type="button"
        onclick={() => {
          const form = document.getElementById(owner);
          if (form instanceof HTMLFormElement)
            serialized = [...new FormData(form)].map(([key, value]) => [
              key,
              String(value),
            ]);
        }}>AI 폼 값 확인</button
      >
      <form id="input-ai-form-a" onreset={() => resetsA++}>
        <button type="reset">A 폼 초기화</button>
      </form>
      <form id="input-ai-form-b" onreset={() => resetsB++}>
        <button type="reset">B 폼 초기화</button>
      </form>
    </div>
    {#if showFields}
      <div class="grid gap-07 md:grid-cols-2">
        <section aria-label="한 줄 AI 입력" data-form-spacing="compact">
          <TextInput
            id="ai-controlled-input"
            labelText="AI 제목"
            helperText="한 줄 입력 도움말"
            form={owner}
            name={inputName}
            bind:value
            bind:ref={inputRef}
            size={size === "default" ? undefined : size}
            {disabled}
            {readonly}
            {invalid}
            {warn}
            {fluid}
            {inline}
            invalidText="AI 입력 오류"
            warnText="AI 입력 경고"
            decorator={showDecoration ? inputDecoration : undefined}
            oninput={(event) => {
              inputEvents++;
              inputLog = [...inputLog, { detail: event.detail, bound: value }];
            }}
            onchange={() => inputChanges++}
          />
        </section>
        <section aria-label="여러 줄 AI 입력" data-form-spacing="compact">
          <TextArea
            id="ai-controlled-area"
            labelText="AI 설명"
            helperText="여러 줄 입력 도움말"
            form={owner}
            name="ai-description"
            bind:value={area}
            bind:ref={areaRef}
            {disabled}
            {readonly}
            {invalid}
            {warn}
            {fluid}
            maxCount={80}
            invalidText="AI 설명 오류"
            warnText="AI 설명 경고"
            decorator={showDecoration ? areaDecoration : undefined}
            oninput={() => areaEvents++}
            onchange={() => areaChanges++}
          />
        </section>
      </div>
    {/if}
    <output data-testid="input-ai-state" class="wrap-anywhere"
      >{JSON.stringify({
        value,
        area,
        inputEdited,
        areaEdited,
        inputEvents,
        areaEvents,
        inputChanges,
        areaChanges,
        inputReverts,
        areaReverts,
        overrides,
        actions,
        resetsA,
        resetsB,
        serialized,
        inputLog,
        inputRef: !!inputRef,
        areaRef: !!areaRef,
      })}</output
    >
  </section>

  <section data-form-spacing="compact" aria-label="Fluid 도움말 조합">
    <h2 class="type-heading-02">레이블 밖의 Fluid Toggletip</h2>
    <div data-form-spacing="compact">
      <div class="relative" data-testid="fluid-input-help">
        <span
          class="absolute z-2 inset-bs-(--cds-fluid-text-input-label-offset) inset-s-[calc(var(--cds-size-lg)+var(--cds-spacing-03))]"
        >
          <Toggletip
            direction="top"
            align="start"
            iconDescription="한 줄 추가 안내"><p>추가 입력 안내</p></Toggletip
          >
        </span>
        <TextInput
          id="fluid-help-input"
          labelText="Label"
          helperText="기본 도움말은 Fluid에서 숨긴다."
          fluid
        />
      </div>
      <div class="relative" data-testid="fluid-area-help">
        <span
          class="absolute z-2 inset-bs-04 inset-s-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-04)+var(--cds-spacing-02)+var(--cds-spacing-03))]"
        >
          <Toggletip
            direction="top"
            align="start"
            iconDescription="여러 줄 추가 안내"
            ><p>여러 줄 추가 안내</p></Toggletip
          >
        </span>
        <TextArea
          id="fluid-help-area"
          labelText="Text Area label"
          helperText="기본 도움말은 Fluid에서 숨긴다."
          fluid
        />
      </div>
    </div>
  </section>

  <section data-form-spacing="compact" aria-label="AI 최초 계약">
    <h2 class="type-heading-02">원본 장식 선택과 snippet 문맥</h2>
    <label
      >원본 입력<select aria-label="AI 원본 입력" bind:value={probeComponent}>
        <option value="input">TextInput</option><option value="area"
          >TextArea</option
        >
      </select></label
    >
    <label
      >장식 방식<select aria-label="AI 장식 방식" bind:value={probeMode}>
        {#each ["none", "ai", "slug", "both", "generic", "generic-text", "slug-generic", "empty", "revert", "inline-ai", "wrapped"] as mode (mode)}<option
            >{mode}</option
          >{/each}
      </select></label
    >
    <label><input type="checkbox" bind:checked={nested} />설명 속 중첩 AI</label
    >
    <div data-testid="input-ai-probe">
      <TextInputAIContractProbe
        component={probeComponent}
        mode={probeMode}
        {nested}
      />
    </div>
  </section>
</div>

{#snippet inputDecoration()}
  <AILabel
    size="xl"
    slugLabel="제목 생성 근거"
    revertActive={inputEdited}
    revertLabel="AI 제목 복원"
    disabled={childDisabled}
    onclick={overrideRevert ? () => overrides++ : undefined}
    onrevertclick={() => {
      inputReverts++;
      value = AI_INPUT;
    }}
    ><AILabelContent
      ><p>AI 제목 생성 근거</p>
      <AILabelActions
        ><button type="button" onclick={() => actions++}>제목 제안 확인</button
        ></AILabelActions
      >
    </AILabelContent></AILabel
  >
{/snippet}
{#snippet areaDecoration()}
  <AILabel
    size="lg"
    slugLabel="설명 생성 근거"
    revertActive={areaEdited}
    revertLabel="AI 설명 복원"
    disabled={childDisabled}
    onrevertclick={() => {
      areaReverts++;
      area = AI_AREA;
    }}
    ><AILabelContent
      ><p>AI 설명 생성 근거</p>
      <AILabelActions
        ><button type="button" onclick={() => actions++}>설명 제안 확인</button
        ></AILabelActions
      >
    </AILabelContent></AILabel
  >
{/snippet}
