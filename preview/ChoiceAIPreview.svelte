<script lang="ts">
  import ChoiceAIContractProbe from "./ChoiceAIContractProbe.svelte";
  let component = $state("checkbox");
  let mode = $state("ai");
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let noLabel = $state(false);
  let hideLabel = $state(false);
  let nested = $state(false);
  let mounted = $state(true);
  let orientation = $state("vertical");
  let labelPosition = $state("right");
  let probeKey = $state(0);
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">선택 컨트롤의 AI 설명</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label
      >선택 부품<select aria-label="선택 부품" bind:value={component}>
        <option value="checkbox">Checkbox</option><option value="checkbox-group"
          >CheckboxGroup</option
        ><option value="radio">RadioButton</option><option value="radio-group"
          >RadioButtonGroup</option
        >
      </select></label
    >
    <label
      >선택 AI 방식<select aria-label="선택 AI 방식" bind:value={mode}>
        {#each ["ai", "inline-ai", "slug", "both", "none", "generic", "generic-text", "slug-generic", "empty"] as value (value)}<option
            {value}>{value}</option
          >{/each}
      </select></label
    >
    <label
      >선택 배치<select aria-label="선택 배치" bind:value={orientation}
        ><option value="vertical">세로</option><option value="horizontal"
          >가로</option
        ></select
      ></label
    >
    <label
      >라디오 라벨 위치<select
        aria-label="라디오 라벨 위치"
        bind:value={labelPosition}
        ><option value="right">오른쪽</option><option value="left">왼쪽</option
        ></select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-05">
    <label><input type="checkbox" bind:checked={disabled} />선택 비활성</label>
    <label
      ><input type="checkbox" bind:checked={readonly} />선택 읽기 전용</label
    >
    <label><input type="checkbox" bind:checked={invalid} />선택 오류</label>
    <label><input type="checkbox" bind:checked={warn} />선택 경고</label>
    <label><input type="checkbox" bind:checked={noLabel} />선택 라벨 없음</label
    >
    <label
      ><input type="checkbox" bind:checked={hideLabel} />선택 라벨 숨김</label
    >
    <label><input type="checkbox" bind:checked={nested} />중첩 AI 표시</label>
    <label><input type="checkbox" bind:checked={mounted} />선택 표시</label>
  </div>
  <button onclick={() => probeKey++}>선택 초기화</button>
  <button data-testid="choice-ai-before">선택 전 포커스</button>
  <form
    onsubmit={(event) => event.preventDefault()}
    class="p-05 border border-border-subtle"
    data-testid="choice-ai-probe"
  >
    {#if mounted}
      {#key `${component}-${probeKey}`}<ChoiceAIContractProbe
          {component}
          {mode}
          {nested}
          onremove={() => (mounted = false)}
          choiceProps={{
            disabled,
            readonly,
            invalid,
            invalidText: "선택 오류",
            warn,
            warnText: "선택 경고",
            noLabel,
            hideLabel,
            orientation,
            labelPosition,
          }}
        />{/key}
    {/if}
  </form>
  <button data-testid="choice-ai-after">선택 후 포커스</button>
</section>
